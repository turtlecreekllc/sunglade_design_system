// Vite returns a URL string; Next.js static image imports return metadata.
export function assetUrl(asset: string | { src: string }): string {
  return typeof asset === 'string' ? asset : asset.src
}
