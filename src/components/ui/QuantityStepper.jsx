import { useId } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import { IconMinus, IconPlus } from './Icons'

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  label,
  size = 'md',
  className = '',
}) {
  const { t } = useLanguage()
  const inputId = useId()
  const ariaLabel = label || t('common.quantity')

  function update(next) {
    const safe = Math.min(max, Math.max(min, Number(next) || min))
    onChange(safe)
  }

  return (
    <div className={`qty qty--${size} ${className}`.trim()}>
      <button
        type="button"
        className="qty__button"
        onClick={() => update(value - 1)}
        disabled={value <= min}
        aria-label={t('common.decrease', { label: ariaLabel })}
      >
        <IconMinus />
      </button>
      <label className="sr-only" htmlFor={inputId}>
        {ariaLabel}
      </label>
      <input
        id={inputId}
        className="qty__input"
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        aria-label={ariaLabel}
        onChange={(event) => update(event.target.value)}
      />
      <button
        type="button"
        className="qty__button"
        onClick={() => update(value + 1)}
        disabled={value >= max}
        aria-label={t('common.increase', { label: ariaLabel })}
      >
        <IconPlus />
      </button>
    </div>
  )
}
