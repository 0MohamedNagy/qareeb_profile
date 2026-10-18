import React from 'react'

const defaultProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function IconLayers({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  )
}

export function IconCpu({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <line x1="9" y1="1" x2="9" y2="4" />
      <line x1="15" y1="1" x2="15" y2="4" />
      <line x1="9" y1="20" x2="9" y2="23" />
      <line x1="15" y1="20" x2="15" y2="23" />
      <line x1="20" y1="9" x2="23" y2="9" />
      <line x1="20" y1="14" x2="23" y2="14" />
      <line x1="1" y1="9" x2="4" y2="9" />
      <line x1="1" y1="14" x2="4" y2="14" />
    </svg>
  )
}

export function IconCompass({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  )
}

export function IconBoxes({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l6 3.43a2 2 0 0 0 2.06 0l6-3.43a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L12 9.7l-9.03 3.22z" />
      <path d="m12 9.7 6.03-3.22a2 2 0 0 0 .97-1.71V1.53a2 2 0 0 0-.97-1.71L12-3.61a2 2 0 0 0-2.06 0L3.94-.18a2 2 0 0 0-.97 1.71v3.24a2 2 0 0 0 .97 1.71L12 9.7z" />
      <line x1="12" y1="22.76" x2="12" y2="9.7" />
    </svg>
  )
}

export function IconRotateCcw({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M3 2v6h6" />
      <path d="M3 13a9 9 0 1 0 3-7.7L3 8" />
    </svg>
  )
}

export function IconMaximize2({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" y1="3" x2="14" y2="10" />
      <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
  )
}

export function IconSun({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

export function IconMoon({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

export function IconSunset({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M12 10V2" />
      <path d="m4.93 10.93 1.41 1.41" />
      <path d="M2 18h2" />
      <path d="M20 18h2" />
      <path d="m19.07 10.93-1.41 1.41" />
      <path d="M22 22H2" />
      <path d="m16 6-4 4-4-4" />
      <path d="M16 18a4 4 0 0 0-8 0" />
    </svg>
  )
}

export function IconVolume2({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
    </svg>
  )
}

export function IconVolumeX({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  )
}

export function IconZap({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}

export function IconDroplets({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
      <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
    </svg>
  )
}

export function IconTrendingUp({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  )
}

export function IconShieldCheck({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function IconSparkles({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  )
}

export function IconArrowLeft({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  )
}

export function IconMessageCircle({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
    </svg>
  )
}

export function IconPhone({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

export function IconPalm({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M12 22v-9" />
      <path d="M12 13c-2-3-6-4-9-2 2 4 5 5 9 2z" />
      <path d="M12 13c2-3 6-4 9-2-2 4-5 5-9 2z" />
      <path d="M12 13c-1.5-4-1-8 0-10 1.5 2 2 6 0 10z" />
      <path d="M12 13c-3-2-7-1-8 2 3 2 6 0 8-2z" />
      <path d="M12 13c3-2 7-1 8 2-3 2-6 0-8-2z" />
    </svg>
  )
}

export function IconTree({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M12 19v3" />
      <path d="M12 19c-3.5 0-6-2.5-6-6 0-1.8.8-3.4 2-4.4C7.5 7.5 8 5.5 9.5 4.5 11 3.5 13 3.5 14.5 4.5 16 5.5 16.5 7.5 16 8.6c1.2 1 2 2.6 2 4.4 0 3.5-2.5 6-6 6z" />
      <circle cx="10" cy="11" r="1.5" fill="currentColor" />
      <circle cx="14" cy="13" r="1.5" fill="currentColor" />
    </svg>
  )
}

export function IconSprout({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4.1 5.5.8z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.4 1.7-4.6-2.7 0-4.1.9-4.9 2z" />
    </svg>
  )
}

export function IconCow({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M19 8c1.5-2 3-1.5 3-1.5-.5 3-1.5 3.5-1.5 4.5v6a2 2 0 0 1-2 2h-1v-4H9v4H7a2 2 0 0 1-2-2v-6c0-1-1-1.5-1.5-4.5 0 0 1.5-.5 3 1.5" />
      <path d="M7 11c0-2.5 2-4.5 5-4.5s5 2 5 4.5v2c0 2-2 3.5-5 3.5s-5-1.5-5-3.5v-2z" />
      <ellipse cx="10" cy="12" rx="1" ry="1.2" fill="currentColor" />
      <ellipse cx="14" cy="12" rx="1" ry="1.2" fill="currentColor" />
      <path d="M11 15h2" />
    </svg>
  )
}

export function IconBird({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <path d="M16 7h.01" />
      <path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 14.5A4 4 0 0 0 5 21h1" />
      <path d="M10 18v3" />
      <path d="M14 17.75V21" />
      <path d="M7 18a6 6 0 0 0 3.84-10.61" />
    </svg>
  )
}

export function IconSheep({ size = 20, className = '', ...props }) {
  return (
    <svg {...defaultProps} width={size} height={size} className={className} {...props}>
      <circle cx="12" cy="11" r="5" />
      <circle cx="8" cy="9" r="3" />
      <circle cx="16" cy="9" r="3" />
      <circle cx="8" cy="13" r="3" />
      <circle cx="16" cy="13" r="3" />
      <path d="M9 19v2M15 19v2M10 7c-.5-2-2-3-4-2M14 7c.5-2 2-3 4-2" />
    </svg>
  )
}

