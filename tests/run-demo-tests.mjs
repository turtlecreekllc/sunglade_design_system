import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'

const args = Object.fromEntries(process.argv.slice(2).reduce((pairs, arg, index, all) => arg.startsWith('--') ? [...pairs, [arg.slice(2), all[index + 1]]] : pairs, []))
if (!args['tools-dir'] || !args.url) throw new Error('Required: --tools-dir <node_modules> --url <running demo>')
const requireTools = createRequire(path.join(path.resolve(args['tools-dir']), '__test_tools__.cjs'))
const { chromium, expect } = requireTools('@playwright/test')
const AxeBuilder = requireTools('@axe-core/playwright').default
const output = path.resolve(args.output ?? '.tmp-demo-tests')
await mkdir(output, { recursive: true })
const versions = { node: process.version }
for (const [name, packageName] of [['playwright', '@playwright/test'], ['axe', '@axe-core/playwright']]) versions[name] = JSON.parse(await readFile(path.join(path.resolve(args['tools-dir']), packageName, 'package.json'), 'utf8')).version
const browser = await chromium.launch({ channel: args.browser ?? 'msedge' })
versions.browser = browser.version()
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
const page = await context.newPage()
const results = []
const browserErrors = []
page.on('pageerror', error => browserErrors.push(error.message))
async function check(name, fn) {
  try { await fn(); results.push({ name, passed: true }); console.log(`PASS ${name}`) }
  catch (error) { results.push({ name, passed: false, error: String(error.stack ?? error) }); console.error(`FAIL ${name}\n${error.stack ?? error}`) }
}
try {
  await page.goto(args.url)
  await check('Demo action has real loading and completion states', async () => {
    await page.getByRole('button', { name: 'Run sample action', exact: true }).click()
    await expect(page.getByRole('button', { name: 'Running sample…', exact: true })).toBeDisabled()
    await expect(page.getByText('Sample action finished. No data was sent.', { exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Unavailable sample action', exact: true })).toBeDisabled()
  })
  await check('Demo field validation, focus, editing and submit', async () => {
    const field = page.getByRole('textbox', { name: 'Sample app link', exact: true })
    await page.getByRole('button', { name: 'Check sample form', exact: true }).click()
    await expect(field).toBeFocused()
    await expect(field).toHaveAttribute('aria-invalid', 'true')
    await field.fill('https://example.test')
    await page.getByRole('textbox', { name: 'Sample result', exact: true }).fill('Edited sample result')
    await page.getByRole('combobox', { name: 'Sample environment', exact: true }).selectOption('check-report')
    await page.getByRole('button', { name: 'Check sample form', exact: true }).click()
    await expect(field).not.toHaveAttribute('aria-invalid', 'true')
    await expect(page.getByText('The sample link format is valid. Your check-report example stays on this page; no data was sent.', { exact: true })).toBeVisible()
  })
  await check('Demo choices support independent keyboard selection', async () => {
    const first = page.getByRole('checkbox', { name: 'Pin sample tool versions', exact: true })
    const second = page.getByRole('checkbox', { name: 'Update sample dependencies', exact: true })
    await expect(first).toBeChecked()
    await second.focus()
    await page.keyboard.press('Space')
    await expect(second).toBeChecked()
    await expect(first).toBeChecked()
    await expect(page.getByRole('checkbox', { name: 'Unavailable sample option', exact: true })).toBeDisabled()
  })
  await check('Demo progress and journey can advance and reset', async () => {
    const meter = page.getByRole('progressbar', { name: 'Sample check progress' })
    await expect(meter).toHaveAttribute('value', '2')
    await page.getByRole('button', { name: 'Complete next sample step', exact: true }).click()
    await expect(meter).toHaveAttribute('value', '3')
    await page.getByRole('button', { name: 'Reset sample progress', exact: true }).click()
    await expect(meter).toHaveAttribute('value', '0')
    await page.getByRole('button', { name: 'Next sample destination', exact: true }).click()
    await expect(page.locator('.app-journey-steps [aria-current="step"]')).toHaveText('Findings')
    await page.getByRole('button', { name: 'Reset sample journey', exact: true }).click()
    await expect(page.locator('.app-journey-steps [aria-current="step"]')).toHaveText('Your app')
  })
  await check('Demo dialog validates note and restores focus', async () => {
    const trigger = page.getByRole('button', { name: 'Open sample dialog', exact: true })
    await trigger.click()
    const dialog = page.getByRole('dialog', { name: 'A sample review' })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('button', { name: 'Cancel sample', exact: true })).toBeFocused()
    await dialog.getByRole('textbox', { name: 'Sample review note', exact: true }).fill('')
    await expect(dialog.getByRole('button', { name: 'Keep sample note', exact: true })).toBeDisabled()
    await page.keyboard.press('Escape')
    await expect(trigger).toBeFocused()
    await trigger.click()
    await dialog.getByRole('textbox', { name: 'Sample review note', exact: true }).fill('Package test note')
    await dialog.getByRole('button', { name: 'Keep sample note', exact: true }).click()
    await expect(trigger).toBeFocused()
    await expect(page.getByText('Sample note kept in this page: Package test note', { exact: true })).toBeVisible()
  })
  await check('Desktop and mobile demo evidence captured without page errors', async () => {
    for (const width of [1280, 390]) {
      await page.setViewportSize({ width, height: 900 })
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.screenshot({ path: path.join(output, `demo-${width}.png`), fullPage: true })
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      await writeFile(path.join(output, `demo-axe-inventory-${width}.json`), JSON.stringify({ violations: axe.violations, overflow: await page.evaluate(() => ({ viewport: window.innerWidth, document: document.documentElement.scrollWidth })) }, null, 2))
      console.log(`Demo reference inventory at ${width}px: ${axe.violations.length} axe rule findings (recorded separately)`)
      assert.deepEqual(axe.violations.map(item => ({ id: item.id, nodes: item.nodes.length })), [], 'Demo accessibility inventory must remain clear')
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, `Demo document must reflow at ${width}px`)
      if (width === 390) {
        const scroll = page.locator('.app-table-scroll')
        assert.ok(await scroll.evaluate(element => element.scrollWidth > element.clientWidth), 'Wide table must retain its own scroll region')
        assert.equal(await scroll.evaluate(element => { element.scrollLeft = 120; return element.scrollLeft }), 120)
        await expect(page.getByRole('columnheader', { name: 'Actions', exact: true })).toHaveCount(1)
        await scroll.evaluate(element => { element.scrollLeft = 0 })
      }
      for (const [name, label] of [['form', 'Controlled form, errors, and disclosure'], ['choice', 'Choice row'], ['progress', 'Progress']]) {
        await page.locator('.app-example').filter({ has: page.getByText(label, { exact: true }) }).screenshot({ path: path.join(output, `demo-${name}-${width}.png`) })
      }
      await page.getByRole('button', { name: 'Open sample dialog', exact: true }).click()
      await page.getByRole('dialog', { name: 'A sample review' }).screenshot({ path: path.join(output, `demo-dialog-${width}.png`) })
      await page.keyboard.press('Escape')
    }
    assert.deepEqual(browserErrors, [])
  })
} finally {
  await browser.close()
  await writeFile(path.join(output, 'results.json'), JSON.stringify({ date: new Date().toISOString(), url: args.url, versions, results, browserErrors }, null, 2))
  const failed = results.filter(result => !result.passed).length
  console.log(`${results.length - failed} passed; ${failed} failed. Evidence: ${output}`)
  process.exitCode = failed ? 1 : 0
}
