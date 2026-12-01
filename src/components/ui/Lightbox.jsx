import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import { asset } from '../../utils/asset'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { IconChevronLeft, IconChevronRight, IconClose } from './Icons'

/**
 * Visionneuse plein écran accessible (Échap, flèches, focus).
 * `items` : [{ image, caption, alt }], `onNavigate(delta)`.
 */
export function Lightbox({ items, index, onClose, onNavigate }) {
  const { t, tv } = useLanguage()
  const closeRef = useRef(null)
  const item = items[index]

  useLockBodyScroll(true)

  useEffect(() => {
    const previousFocus = document.activeElement
    closeRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNavigate(1)
      if (event.key === 'ArrowLeft') onNavigate(-1)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [onClose, onNavigate])

  if (!item) return null

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={tv(item.caption) || t('common.openImage')}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <button
        type="button"
        className="lightbox__button lightbox__close"
        onClick={onClose}
        aria-label={t('common.close')}
        ref={closeRef}
      >
        <IconClose />
      </button>

      <button
        type="button"
        className="lightbox__button lightbox__nav lightbox__nav--prev"
        onClick={() => onNavigate(-1)}
        aria-label={t('common.previous')}
      >
        <IconChevronLeft />
      </button>

      <figure className="lightbox__figure">
        <img src={asset(item.image)} alt={tv(item.alt)} />
        <figcaption className="lightbox__caption">
          <span>{tv(item.caption)}</span>
          <small>
            {index + 1} / {items.length}
          </small>
        </figcaption>
      </figure>

      <button
        type="button"
        className="lightbox__button lightbox__nav lightbox__nav--next"
        onClick={() => onNavigate(1)}
        aria-label={t('common.next')}
      >
        <IconChevronRight />
      </button>
    </div>,
    document.body,
  )
}
