const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

function StrokeIcon({ children, className = '', title, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      className={className}
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
      focusable="false"
      {...strokeProps}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  )
}

function FillIcon({ children, className = '', title, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      className={className}
      fill="currentColor"
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  )
}

export const IconArrow = (props) => (
  <StrokeIcon {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </StrokeIcon>
)

export const IconArrowUpRight = (props) => (
  <StrokeIcon {...props}>
    <path d="M7 17 17 7M8 7h9v9" />
  </StrokeIcon>
)

export const IconChevronDown = (props) => (
  <StrokeIcon {...props}>
    <path d="m6 9 6 6 6-6" />
  </StrokeIcon>
)

export const IconChevronLeft = (props) => (
  <StrokeIcon {...props}>
    <path d="m15 18-6-6 6-6" />
  </StrokeIcon>
)

export const IconChevronRight = (props) => (
  <StrokeIcon {...props}>
    <path d="m9 18 6-6-6-6" />
  </StrokeIcon>
)

export const IconClose = (props) => (
  <StrokeIcon {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </StrokeIcon>
)

export const IconMenu = (props) => (
  <StrokeIcon {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </StrokeIcon>
)

export const IconSearch = (props) => (
  <StrokeIcon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </StrokeIcon>
)

export const IconCart = (props) => (
  <StrokeIcon {...props}>
    <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.1a2 2 0 0 0 1.9-1.4L21 7H6" />
    <circle cx="9.5" cy="19.2" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="17.6" cy="19.2" r="1.2" fill="currentColor" stroke="none" />
  </StrokeIcon>
)

export const IconPlus = (props) => (
  <StrokeIcon {...props}>
    <path d="M12 5v14M5 12h14" />
  </StrokeIcon>
)

export const IconMinus = (props) => (
  <StrokeIcon {...props}>
    <path d="M5 12h14" />
  </StrokeIcon>
)

export const IconTrash = (props) => (
  <StrokeIcon {...props}>
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
  </StrokeIcon>
)

export const IconCheck = (props) => (
  <StrokeIcon {...props}>
    <path d="M20 6 9 17l-5-5" />
  </StrokeIcon>
)

export const IconGlobe = (props) => (
  <StrokeIcon {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3Z" />
  </StrokeIcon>
)

export const IconMapPin = (props) => (
  <StrokeIcon {...props}>
    <path d="M20 10c0 5.2-8 11-8 11S4 15.2 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.6" />
  </StrokeIcon>
)

export const IconHeart = (props) => (
  <StrokeIcon {...props}>
    <path d="M12 20s-7-4.4-7-9.4A3.9 3.9 0 0 1 12 7.6a3.9 3.9 0 0 1 7 3c0 5-7 9.4-7 9.4Z" />
  </StrokeIcon>
)

export const IconLeaf = (props) => (
  <StrokeIcon {...props}>
    <path d="M20 4C11 4 5 8.4 5 15c0 2.2.8 4 2 5" />
    <path d="M20 4c0 8-5.6 12-11 12H7.2C9 9.5 14 6.4 20 4Z" />
    <path d="M5 20c1.2-3 3.3-5.7 6-8" />
  </StrokeIcon>
)

export const IconHive = (props) => (
  <StrokeIcon {...props}>
    <path d="M6 9h12M5 13h14M6 17h12" />
    <path d="M8 9c0-2 1.5-3.5 4-3.5s4 1.5 4 3.5M7 13c0-1.4 1-2.5 2.5-2.5h5c1.5 0 2.5 1.1 2.5 2.5M6 17c0-1.3 1-2.4 2.3-2.4h7.4c1.3 0 2.3 1.1 2.3 2.4v2.5H6V17Z" />
    <path d="M10.5 19.5V17h3v2.5" />
  </StrokeIcon>
)

export const IconHoneyPot = (props) => (
  <StrokeIcon {...props}>
    <path d="M8 8h8l1.2 11.2a1 1 0 0 1-1 1.1H7.8a1 1 0 0 1-1-1.1L8 8Z" />
    <path d="M7 5h10v3H7zM10 12h4M9 15.5h6" />
    <path d="M15 2.5c1.2 1.4 1.8 2.3 1.8 3a1.8 1.8 0 0 1-3.6 0c0-.7.6-1.6 1.8-3Z" />
  </StrokeIcon>
)

export const IconShield = (props) => (
  <StrokeIcon {...props}>
    <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
    <path d="m9 12 2.2 2.2L15.5 10" />
  </StrokeIcon>
)

export const IconSparkle = (props) => (
  <StrokeIcon {...props}>
    <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" />
    <path d="M19 15c.2 1.8 1 2.6 2.8 2.8-1.8.2-2.6 1-2.8 2.8-.2-1.8-1-2.6-2.8-2.8 1.8-.2 2.6-1 2.8-2.8Z" />
  </StrokeIcon>
)

export const IconBee = ({ className = '', title, ...rest }) => (
  <FillIcon className={className} title={title} viewBox="0 0 48 48" {...rest}>
    <ellipse cx="24" cy="28" rx="8.4" ry="12" fill="#F2B705" />
    <path d="M17.6 24.6h12.8M16.7 30h14.6M18.4 35.4h11.2" stroke="#30251C" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="24" cy="16.8" r="4.8" fill="#30251C" />
    <path d="M20.3 13.2 16 9M27.7 13.2 32 9" stroke="#30251C" strokeWidth="2.2" strokeLinecap="round" />
    <ellipse cx="14.6" cy="19.8" rx="5.4" ry="3.1" transform="rotate(-28 14.6 19.8)" fill="#F6F0E5" stroke="#30251C" strokeWidth="1.4" />
    <ellipse cx="33.4" cy="19.8" rx="5.4" ry="3.1" transform="rotate(28 33.4 19.8)" fill="#F6F0E5" stroke="#30251C" strokeWidth="1.4" />
  </FillIcon>
)

export const IconQuote = (props) => (
  <StrokeIcon {...props}>
    <path d="M9 11H5.5A1.5 1.5 0 0 0 4 12.5V16a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-7c0-2.2-1.3-3.7-3.5-4.5M20 11h-3.5A1.5 1.5 0 0 0 15 12.5V16a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-7c0-2.2-1.3-3.7-3.5-4.5" />
  </StrokeIcon>
)

export const IconWhatsApp = ({ className = '', ...rest }) => (
  <FillIcon className={className} {...rest}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374A9.86 9.86 0 0 1 2.166 11.9C2.167 6.45 6.602 2.016 12.054 2.016c2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.877-9.885 9.877m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.463 3.488" />
  </FillIcon>
)

export const IconFacebook = ({ className = '', ...rest }) => (
  <FillIcon className={className} {...rest}>
    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.5-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
  </FillIcon>
)

export const IconInstagram = ({ className = '', ...rest }) => (
  <StrokeIcon className={className} {...rest}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </StrokeIcon>
)

export const IconTikTok = ({ className = '', ...rest }) => (
  <FillIcon className={className} {...rest}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .58.04.85.13V9.4a6.33 6.33 0 0 0-5.39 10.7 6.33 6.33 0 0 0 10.69-4.47V8.31a8.28 8.28 0 0 0 4.83 1.55V6.41a4.8 4.8 0 0 1-.87.28Z" />
  </FillIcon>
)

export const socialIcons = {
  facebook: IconFacebook,
  instagram: IconInstagram,
  tiktok: IconTikTok,
}
