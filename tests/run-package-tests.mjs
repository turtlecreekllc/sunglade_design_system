import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { createRequire } from 'node:module'
import { cp, lstat, mkdir, mkdtemp, readFile, readdir, rm, symlink, unlink, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const args = Object.fromEntries(process.argv.slice(2).reduce((pairs, arg, index, all) => arg.startsWith('--') ? [...pairs, [arg.slice(2), all[index + 1]]] : pairs, []))
for (const name of ['tools-dir', 'next-tools-dir']) if (!args[name] || args[name].startsWith('--')) throw new Error(`Required: --${name} <node_modules directory>`)
const repository = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const toolsDir = path.resolve(args['tools-dir'])
const nextToolsDir = path.resolve(args['next-tools-dir'])
const output = path.resolve(args.output ?? path.join(repository, '.tmp-package-tests'))
const requireTools = createRequire(path.join(toolsDir, '__test_tools__.cjs'))
const { chromium, expect } = requireTools('@playwright/test')
const AxeBuilder = requireTools('@axe-core/playwright').default
const fixture = await mkdtemp(path.join(os.tmpdir(), 'sunglade-package-next-'))
await mkdir(output, { recursive: true })
const results = []
let server
let browser
const versions = { node: process.version }
for (const [key, directory, name] of [['next', nextToolsDir, 'next'], ['react', nextToolsDir, 'react'], ['reactDom', nextToolsDir, 'react-dom'], ['typescript', nextToolsDir, 'typescript'], ['playwright', toolsDir, '@playwright/test'], ['axe', toolsDir, '@axe-core/playwright']]) {
  versions[key] = JSON.parse(await readFile(path.join(directory, name, 'package.json'), 'utf8')).version
}
const manifestBefore = await readFile(path.join(repository, 'package.json'))
const lockBefore = await readFile(path.join(repository, 'demo/package-lock.json'))
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const sourceFiles = []
async function recordSources(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) await recordSources(full)
    else sourceFiles.push({ path: path.relative(repository, full).replaceAll('\\', '/'), sha256: hash(await readFile(full)) })
  }
}
await recordSources(path.join(repository, 'src'))

async function command(commandArgs, logName) {
  return await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, commandArgs, { cwd: fixture, env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' }, windowsHide: true })
    let log = ''
    child.stdout.on('data', data => { log += data })
    child.stderr.on('data', data => { log += data })
    child.on('error', reject)
    child.on('exit', async code => {
      await writeFile(path.join(output, logName), log)
      console.log(`${logName}: exit ${code}`)
      if (code) reject(new Error(`${logName}: exit ${code}\n${log}`))
      else resolve(log)
    })
  })
}

async function check(name, action) {
  try { await action(); results.push({ name, passed: true }); console.log(`PASS ${name}`) }
  catch (error) { results.push({ name, passed: false, error: String(error.stack ?? error) }); console.error(`FAIL ${name}\n${error.stack ?? error}`) }
}

async function freePort() {
  const socket = createServer()
  await new Promise(resolve => socket.listen(0, '127.0.0.1', resolve))
  const port = socket.address().port
  await new Promise(resolve => socket.close(resolve))
  return port
}

try {
  await cp(path.join(repository, 'tests/fixtures/next'), fixture, { recursive: true })
  const modules = path.join(fixture, 'node_modules')
  await mkdir(modules)
  // Each dependency is linked individually. Never add files to the supplied
  // node_modules tree, and never run npm against the repository manifests.
  for (const entry of await readdir(nextToolsDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === '.bin' || entry.name === '@sunglade') continue
    await symlink(path.join(nextToolsDir, entry.name), path.join(modules, entry.name), process.platform === 'win32' ? 'junction' : 'dir')
  }
  const packageDir = path.join(modules, '@sunglade/design-system')
  await mkdir(packageDir, { recursive: true })
  await writeFile(path.join(packageDir, 'package.json'), manifestBefore)
  await cp(path.join(repository, 'src'), path.join(packageDir, 'src'), { recursive: true })
  await writeFile(path.join(fixture, 'package.json'), JSON.stringify({ name: 'sunglade-isolated-next-test', private: true, dependencies: { next: versions.next, react: versions.react, 'react-dom': versions.reactDom, '@sunglade/design-system': 'file:node_modules/@sunglade/design-system' } }, null, 2))
  await writeFile(path.join(fixture, 'next.config.mjs'), "export default { transpilePackages: ['@sunglade/design-system'] }\n")
  await writeFile(path.join(fixture, 'tsconfig.json'), JSON.stringify({ compilerOptions: { target: 'ES2020', lib: ['dom', 'dom.iterable', 'esnext'], allowJs: true, skipLibCheck: true, strict: true, noEmit: true, esModuleInterop: true, module: 'esnext', moduleResolution: 'bundler', resolveJsonModule: true, isolatedModules: true, jsx: 'react-jsx', incremental: true, plugins: [{ name: 'next' }] }, include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'], exclude: ['node_modules'] }, null, 2))
  const nextCli = path.join(nextToolsDir, 'next/dist/bin/next')
  await command([nextCli, 'build', '--webpack'], 'next-build.log')
  const port = await freePort()
  const baseURL = `http://127.0.0.1:${port}`
  let serverLog = ''
  server = spawn(process.execPath, [nextCli, 'start', '--hostname', '127.0.0.1', '--port', String(port)], { cwd: fixture, env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' }, windowsHide: true })
  server.stdout.on('data', value => { serverLog += value })
  server.stderr.on('data', value => { serverLog += value })
  let ready = false
  for (let attempt = 0; attempt < 300; attempt++) {
    try { const response = await fetch(baseURL); if (response.ok) { ready = true; break } } catch {}
    if (server.exitCode !== null) break
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  assert.ok(ready, `Next production server did not become ready.\n${serverLog}`)
  await check('Next server response contains public package output before hydration', async () => {
    const response = await fetch(baseURL)
    assert.equal(response.status, 200)
    const html = await response.text()
    for (const copy of ['Server-rendered package exports', 'Core content is rendered before hydration.', 'Server output', 'Package integration fixture.']) assert.ok(html.includes(copy), `Missing SSR content: ${copy}`)
  })
  browser = await chromium.launch({ channel: args.browser ?? 'msedge' })
  versions.browser = browser.version()
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
  const page = await context.newPage()
  const pageErrors = []
  page.on('pageerror', error => pageErrors.push(error.message))
  page.on('console', message => { if (message.type() === 'error' && /hydrat|did not match|server rendered/i.test(message.text())) pageErrors.push(message.text()) })
  await page.goto(baseURL)
  await page.getByRole('button', { name: 'Count action', exact: true }).waitFor()
  await check('Hydrated native buttons and explicit submission semantics', async () => {
    const button = page.getByRole('button', { name: 'Count action', exact: true })
    await expect(button).toHaveAttribute('type', 'button')
    await button.click()
    await expect(page.getByLabel('Action count')).toHaveText('1')
    await expect(page.getByLabel('App link', { exact: true })).not.toHaveAttribute('aria-invalid', 'true')
    await expect(page.getByRole('button', { name: 'Disabled action', exact: true })).toBeDisabled()
    await page.getByRole('button', { name: 'Save sample', exact: true }).click()
    const loading = page.getByRole('button', { name: 'Saving sample…', exact: true })
    await expect(loading).toBeDisabled()
    await expect(loading).toHaveAttribute('aria-busy', 'true')
    await expect(page.getByLabel('Action count')).toHaveText('2')
  })
  await check('Disabled and loading links have no active destination', async () => {
    for (const text of ['Disabled link', 'Waiting for sample link']) {
      const link = page.getByText(text, { exact: true })
      await expect(link).not.toHaveAttribute('href')
      await expect(link).toHaveAttribute('aria-disabled', 'true')
      await link.evaluate(element => element.click())
      assert.equal(new URL(page.url()).hash, '')
    }
    await expect(page.getByLabel('Action count')).toHaveText('2')
  })
  await check('Fields keep names and descriptions through validation and edits', async () => {
    const field = page.getByRole('textbox', { name: 'App link', exact: true })
    await page.getByRole('button', { name: 'Validate fields' }).click()
    await expect(field).toHaveAttribute('aria-invalid', 'true')
    await expect(field).toHaveAccessibleDescription('Use your test app. Use a full https link.')
    await field.fill('https://example.test')
    await page.getByRole('textbox', { name: 'Review note', exact: true }).fill('A keyboard-editable note')
    await page.getByRole('combobox', { name: 'Environment', exact: true }).selectOption('report')
    await page.getByRole('button', { name: 'Validate fields' }).click()
    await expect(field).not.toHaveAttribute('aria-invalid', 'true')
    await expect(field).toHaveAccessibleDescription('Use your test app.')
    await expect(page.getByRole('textbox', { name: 'Review note', exact: true })).toHaveValue('A keyboard-editable note')
    await expect(page.getByRole('combobox', { name: 'Environment', exact: true })).toHaveValue('report')
    const ids = await page.locator('input,select,textarea').evaluateAll(elements => elements.map(element => element.id))
    assert.equal(new Set(ids).size, ids.length, 'Generated field IDs must be unique')
  })
  await check('Controlled choice supports Space and disabled state', async () => {
    const choice = page.getByRole('checkbox', { name: /Include the sample check/ })
    await choice.focus()
    await page.keyboard.press('Space')
    await expect(choice).toBeChecked()
    await expect(page.getByLabel('Selected state')).toHaveText('Included')
    await page.keyboard.press('Space')
    await expect(choice).not.toBeChecked()
    await expect(page.getByRole('checkbox', { name: /Unavailable sample check/ })).toBeDisabled()
  })
  await check('Disclosure opens using keyboard', async () => {
    await page.getByText('Extra evidence', { exact: true }).focus()
    await page.keyboard.press('Enter')
    await expect(page.getByText('Only disclosed evidence.', { exact: true })).toBeVisible()
  })
  await check('Dialog contains focus, skips hidden controls, closes and restores focus', async () => {
    const trigger = page.getByRole('button', { name: 'Open review dialog', exact: true })
    await trigger.click()
    const dialog = page.getByRole('dialog', { name: 'Review sample change' })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('button', { name: 'Cancel review', exact: true })).toBeFocused()
    assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden')
    for (const key of ['Tab', 'Shift+Tab']) for (let index = 0; index < 9; index++) {
      await page.keyboard.press(key)
      assert.ok(await dialog.evaluate(element => element.contains(document.activeElement)))
      assert.notEqual(await page.evaluate(() => document.activeElement?.textContent), 'Hidden action')
    }
    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()
    await expect(trigger).toBeFocused()
    assert.notEqual(await page.evaluate(() => document.body.style.overflow), 'hidden')
    await trigger.click()
    await dialog.getByRole('button', { name: 'Confirm review', exact: true }).click()
    await expect(page.getByLabel('Confirmed reviews')).toHaveText('1')
    await expect(trigger).toBeFocused()
  })
  await check('Progress uses actual finite values and clamps range', async () => {
    const progress = page.getByRole('progressbar', { name: 'Sample progress', exact: true })
    await expect(progress).toHaveAttribute('value', '1')
    await expect(progress).toHaveAttribute('max', '4')
    await page.getByRole('button', { name: 'Advance progress', exact: true }).click()
    await expect(progress).toHaveAttribute('value', '2')
    await expect(page.getByRole('progressbar', { name: 'Unknown progress', exact: true })).toHaveCount(0)
    await expect(page.getByRole('progressbar', { name: 'Invalid progress', exact: true })).toHaveCount(0)
    await expect(page.getByRole('progressbar', { name: 'Negative progress', exact: true })).toHaveAttribute('value', '0')
    await expect(page.getByRole('progressbar', { name: 'Over-complete progress', exact: true })).toHaveAttribute('value', '4')
  })
  await check('Dialog link confirmation closes and preserves native navigation', async () => {
    const trigger = page.getByRole('button', { name: 'Open link confirmation', exact: true })
    await trigger.click()
    const dialog = page.getByRole('dialog', { name: 'Confirm sample navigation' })
    await dialog.getByRole('link', { name: 'Visit sample destination', exact: true }).click()
    await expect(dialog).not.toBeVisible()
    assert.equal(new URL(page.url()).hash, '#link-done')
    await expect(trigger).toBeFocused()
    await page.evaluate(() => history.replaceState(null, '', location.pathname))
  })
  await check('All canonical brand images resolve through Next asset handling', async () => {
    const images = page.locator('img')
    assert.ok(await images.count() >= 3)
    for (const image of await images.all()) {
      await expect(image).toHaveJSProperty('complete', true)
      assert.ok(await image.evaluate(element => element.naturalWidth > 0), `Broken image: ${await image.getAttribute('src')}`)
      assert.notEqual(await image.getAttribute('src'), '[object Object]')
    }
  })
  await check('Desktop and narrow reflow, mobile navigation, reduced motion and axe', async () => {
    for (const width of [1280, 390, 320]) {
      await page.setViewportSize({ width, height: 900 })
      await page.evaluate(() => window.scrollTo(0, 0))
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `Horizontal overflow at ${width}`)
      if (width === 390) {
        const menu = page.getByRole('button', { name: 'Open menu', exact: true })
        await menu.click()
        const navigation = page.getByRole('navigation', { name: 'Mobile navigation' })
        await expect(navigation.getByRole('link', { name: 'Package controls' })).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(menu).toBeFocused()
        await expect(navigation).not.toBeVisible()
      }
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      await writeFile(path.join(output, `axe-${width}.json`), JSON.stringify(axe.violations, null, 2))
      assert.deepEqual(axe.violations.map(item => ({ id: item.id, nodes: item.nodes.length })), [])
      await page.screenshot({ path: path.join(output, `next-controls-${width}.png`), fullPage: true })
    }
    const motion = await page.evaluate(() => ({ animation: getComputedStyle(document.querySelector('.app-spinner')).animationName, scroll: getComputedStyle(document.documentElement).scrollBehavior }))
    assert.equal(motion.animation, 'none')
    assert.equal(motion.scroll, 'auto')
  })
  await check('Open dialog passes accessibility scan', async () => {
    await page.getByRole('button', { name: 'Open review dialog', exact: true }).click()
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    await writeFile(path.join(output, 'axe-dialog.json'), JSON.stringify(axe.violations, null, 2))
    assert.deepEqual(axe.violations.map(item => ({ id: item.id, nodes: item.nodes.length })), [])
    await page.screenshot({ path: path.join(output, 'next-dialog-320.png'), fullPage: true })
    await page.keyboard.press('Escape')
  })
  await check('No hydration or browser exceptions', async () => assert.deepEqual(pageErrors, []))
  await context.close()
  await writeFile(path.join(output, 'next-server.log'), serverLog)
} catch (error) {
  results.push({ name: 'Runner or production build', passed: false, error: String(error.stack ?? error) })
  console.error(error.stack ?? error)
} finally {
  await browser?.close()
  server?.kill()
  assert.equal(hash(await readFile(path.join(repository, 'package.json'))), hash(manifestBefore), 'Repository manifest changed during validation')
  assert.equal(hash(await readFile(path.join(repository, 'demo/package-lock.json'))), hash(lockBefore), 'Repository demo lock changed during validation')
  const report = { date: new Date().toISOString(), fixture, versions, nextBuildMode: 'webpack', browser: args.browser ?? 'msedge', sourceFiles, manifestSha256: hash(manifestBefore), demoLockSha256: hash(lockBefore), results }
  await writeFile(path.join(output, 'results.json'), JSON.stringify(report, null, 2))
  const failed = results.filter(result => !result.passed).length
  console.log(`${results.length - failed} passed; ${failed} failed. Evidence: ${output}`)
  // A failing fixture is kept for diagnosis. Only remove our resolved direct
  // child of the system temp directory; detach links before recursive cleanup.
  const resolvedFixture = path.resolve(fixture)
  const relativeFixture = path.relative(path.resolve(os.tmpdir()), resolvedFixture)
  const ownsFixture = path.dirname(resolvedFixture) === path.resolve(os.tmpdir()) && relativeFixture.startsWith('sunglade-package-next-') && !relativeFixture.includes(path.sep)
  if (!failed && ownsFixture) {
    for (const entry of await readdir(path.join(resolvedFixture, 'node_modules'))) {
      const linkedPath = path.join(resolvedFixture, 'node_modules', entry)
      if ((await lstat(linkedPath)).isSymbolicLink()) await unlink(linkedPath)
    }
    await rm(resolvedFixture, { recursive: true, force: true })
  } else console.log(`Retained isolated fixture: ${fixture}`)
  process.exitCode = failed ? 1 : 0
}
