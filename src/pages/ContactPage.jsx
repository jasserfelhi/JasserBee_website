import { useState } from 'react'
import { site } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { getWhatsAppHref } from '../utils/whatsapp'
import { PageHero } from '../components/ui/PageHero'
import { Accordion } from '../components/ui/Accordion'
import { Button } from '../components/ui/Button'
import { IconGlobe, IconMapPin, IconWhatsApp, socialIcons } from '../components/ui/Icons'
import { SocialLinks } from '../components/ui/SocialLinks'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

const emptyForm = { name: '', phone: '', subject: '', message: '' }

export default function ContactPage() {
  const { t, tv } = useLanguage()
  const [form, setForm] = useState(emptyForm)

  usePageMeta({
    title: t('seo.contactTitle'),
    description: t('seo.contactDescription'),
    image: '/images/real/ruche-verte.jpg',
    path: '/contact',
  })

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const messageLines = [t('contact.formMessageTitle')]
  if (form.name.trim()) messageLines.push(`${t('contact.name')}: ${form.name.trim()}`)
  if (form.phone.trim()) messageLines.push(`${t('contact.phone')}: ${form.phone.trim()}`)
  if (form.subject.trim()) messageLines.push(`${t('contact.subject')}: ${form.subject.trim()}`)
  messageLines.push('', form.message.trim() || '—')

  const whatsappHref = getWhatsAppHref(messageLines.join('\n'))
  const generalWhatsappHref = getWhatsAppHref(t('common.whatsappFabMessage'))

  const faqItems = (Array.isArray(t('contact.faq')) ? t('contact.faq') : []).map((item) => ({
    title: item.q,
    content: <p>{item.a}</p>,
  }))

  return (
    <>
      <PageHero
        eyebrow={t('contact.eyebrow')}
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
        image="/images/real/ruche-verte.jpg"
        imageAlt={t('contact.heroAlt')}
        breadcrumb={[
          { label: t('nav.home'), to: '/' },
          { label: t('contact.breadcrumb') },
        ]}
      />

      <section className="section contact-page" aria-label={t('contact.title')}>
        <div className="container contact-layout">
          <div className="contact-info">
            <Reveal className="contact-info__intro">
              <SectionHeading eyebrow={t('contact.eyebrow')} title={t('contact.infoTitle')} />
              <p>{t('contact.infoText')}</p>
            </Reveal>

            <Reveal className="contact-card contact-card--whatsapp" delay={70}>
              <span className="contact-card__icon" aria-hidden="true">
                <IconWhatsApp />
              </span>
              <div>
                <h3 className="contact-card__title">{t('contact.whatsappTitle')}</h3>
                <p className="contact-card__text">{t('contact.whatsappText')}</p>
              </div>
              <Button
                href={generalWhatsappHref}
                variant="whatsapp"
                size="sm"
                icon={<IconWhatsApp />}
                iconPosition="start"
              >
                {t('contact.whatsappCta')}
              </Button>
            </Reveal>

            <Reveal className="contact-card" delay={120}>
              <span className="contact-card__icon" aria-hidden="true">
                <IconGlobe />
              </span>
              <div>
                <h3 className="contact-card__title">{t('contact.socialTitle')}</h3>
                <p className="contact-card__text">{t('contact.socialText')}</p>
                <ul className="contact-socials">
                  {site.socials.map((social) => {
                    const Icon = socialIcons[social.id]
                    return (
                      <li key={social.id}>
                        <a href={social.url} target="_blank" rel="noopener noreferrer">
                          {Icon ? <Icon aria-hidden="true" /> : null}
                          <span className="contact-socials__label">{social.label}</span>
                          <span className="contact-socials__handle">{social.handle}</span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>

            <Reveal className="contact-card contact-card--row" delay={170}>
              <div className="contact-detail">
                <span className="contact-card__icon" aria-hidden="true">
                  <IconGlobe />
                </span>
                <div>
                  <h3 className="contact-card__title">{t('contact.websiteTitle')}</h3>
                  <a href={site.url} target="_blank" rel="noopener noreferrer">
                    {site.domain}
                  </a>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-card__icon" aria-hidden="true">
                  <IconMapPin />
                </span>
                <div>
                  <h3 className="contact-card__title">{t('contact.locationTitle')}</h3>
                  <p>{tv(site.location)}</p>
                </div>
              </div>
            </Reveal>

            <SocialLinks className="contact-info__socials" />
          </div>

          <Reveal className="contact-form-card" delay={100}>
            <div className="contact-form-card__head">
              <h2 className="contact-form-card__title">{t('contact.formTitle')}</h2>
              <p>{t('contact.formText')}</p>
            </div>

            <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
              <div className="field">
                <label htmlFor="contact-name">{t('contact.name')}</label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder={t('contact.namePlaceholder')}
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-phone">
                  {t('contact.phone')} <span className="field__optional">({t('common.optional')})</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder={t('contact.phonePlaceholder')}
                  value={form.phone}
                  onChange={(event) => updateField('phone', event.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-subject">{t('contact.subject')}</label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder={t('contact.subjectPlaceholder')}
                  value={form.subject}
                  onChange={(event) => updateField('subject', event.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">{t('contact.message')}</label>
                <textarea
                  id="contact-message"
                  rows="6"
                  placeholder={t('contact.messagePlaceholder')}
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                />
              </div>

              <Button
                href={whatsappHref}
                variant="whatsapp"
                size="lg"
                icon={<IconWhatsApp />}
                iconPosition="start"
                className="contact-form__submit"
              >
                {t('contact.submit')}
              </Button>
              <p className="contact-form__note">{t('contact.formNote')}</p>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="section faq-section" aria-labelledby="faq-title">
        <div className="container faq-section__inner">
          <SectionHeading
            eyebrow={t('contact.eyebrow')}
            title={t('contact.faqTitle')}
            id="faq-title"
            align="center"
          />
          <Accordion items={faqItems} className="faq-accordion" />
        </div>
      </section>
    </>
  )
}
