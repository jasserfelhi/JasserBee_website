import { useLanguage } from '../../i18n/LanguageContext'
import { IconHive, IconHoneyPot, IconLeaf, IconShield } from '../ui/Icons'

const icons = [IconLeaf, IconHoneyPot, IconHive, IconShield]

export function TrustStrip() {
  const { t } = useLanguage()
  const items = t('trust')

  if (!Array.isArray(items)) return null

  return (
    <div className="trust-strip">
      <div className="container trust-strip__inner">
        {items.map((item, index) => {
          const Icon = icons[index] ?? IconLeaf
          return (
            <div className="trust-strip__item" key={item}>
              <span className="trust-strip__icon" aria-hidden="true">
                <Icon />
              </span>
              <span>{item}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
