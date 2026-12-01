import { useId, useState } from 'react'
import { IconChevronDown } from './Icons'

function AccordionItem({ item, isOpen, onToggle }) {
  const id = useId()

  return (
    <div className={`accordion__item ${isOpen ? 'is-open' : ''}`.trim()}>
      <h3 className="accordion__heading">
        <button
          type="button"
          className="accordion__trigger"
          id={`${id}-button`}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
        >
          <span>{item.title}</span>
          <span className="accordion__chevron" aria-hidden="true">
            <IconChevronDown />
          </span>
        </button>
      </h3>
      <div
        className="accordion__panel"
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        aria-hidden={!isOpen}
      >
        <div className="accordion__inner">{item.content}</div>
      </div>
    </div>
  )
}

/** Accordéon accessible, une seule section ouverte à la fois. */
export function Accordion({ items = [], defaultOpen = 0, className = '' }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)

  return (
    <div className={`accordion ${className}`.trim()}>
      {items.map((item, index) => (
        <AccordionItem
          key={item.id ?? item.title}
          item={item}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex((current) => (current === index ? -1 : index))}
        />
      ))}
    </div>
  )
}
