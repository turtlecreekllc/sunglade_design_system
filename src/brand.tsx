import sungladeBlack from './assets/sunglade-black.svg'
import sungladeColor from './assets/sunglade-color.svg'
import { assetUrl } from './asset-url'

export interface SungladeBrandProps {
  compact?: boolean
  monochrome?: boolean
  productName?: string
}

export function SungladeBrand({
  compact = false,
  monochrome = false,
  productName,
}: SungladeBrandProps) {
  return (
    <div className={`app-brand ${compact ? 'app-brand-compact' : ''}`}>
      <img
        className="app-brand-logo"
        src={assetUrl(monochrome ? sungladeBlack : sungladeColor)}
        alt="Sunglade"
      />
      {productName && <span className="app-brand-product">{productName}</span>}
    </div>
  )
}
