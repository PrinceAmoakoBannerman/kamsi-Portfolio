import type { SVGProps } from 'react'
import type { SocialPlatform } from '../../types'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  'aria-hidden': true as const,
  focusable: false as const,
})

export function TikTokIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base(size)} fill="currentColor" {...p}>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.59-2.6 2.6 2.6 0 0 1 3.35-2.48V9.66a5.7 5.7 0 0 0-.76-.05A5.69 5.69 0 0 0 4.17 15.3 5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.68-5.69V9.01a7.33 7.33 0 0 0 4.29 1.37V7.29s-1.88.09-3.23-1.47z" />
    </svg>
  )
}

export function InstagramIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth={1.7} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function SnapchatIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" {...p}>
      <path d="M12 3c-3 0-5.1 2.3-5.1 5.2v2.3c-.6.1-1.3-.2-1.8 0-.6.3-.3 1 .3 1.3.6.3 1.5.5 1.4 1.1-.4 1.4-1.7 3-3.4 3.4-.4.1-.4.6 0 .8.8.4 1.8.5 2 .9.2.5.1 1 .6 1.1.7.1 1.5-.2 2.4.1 1 .4 1.8 1.8 3.6 1.8s2.6-1.4 3.6-1.8c.9-.3 1.7 0 2.4-.1.5-.1.4-.6.6-1.1.2-.4 1.2-.5 2-.9.4-.2.4-.7 0-.8-1.7-.4-3-2-3.4-3.4-.1-.6.8-.8 1.4-1.1.6-.3.9-1 .3-1.3-.5-.2-1.2.1-1.8 0V8.2C17.1 5.3 15 3 12 3z" />
    </svg>
  )
}

export function WhatsAppIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base(size)} fill="currentColor" {...p}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2zm0 18.06a8.15 8.15 0 0 1-4.16-1.14l-.3-.18-3.07.9.9-2.99-.2-.31a8.17 8.17 0 1 1 6.83 3.72zm4.48-6.11c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.24-.64.8-.78.96-.15.17-.29.19-.53.07a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.43l-.76-1.83c-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.65.3 2.73 2.73 0 0 0-.85 2.03 4.74 4.74 0 0 0 1 2.52 10.86 10.86 0 0 0 4.16 3.67c1.55.67 2.15.73 2.93.61.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.11-.22-.17-.46-.29z" />
    </svg>
  )
}

export const socialIcon: Record<SocialPlatform, (p: IconProps) => React.JSX.Element> = {
  tiktok: TikTokIcon,
  instagram: InstagramIcon,
  snapchat: SnapchatIcon,
}

export const socialLabel: Record<SocialPlatform, string> = {
  tiktok: 'TikTok',
  instagram: 'Instagram',
  snapchat: 'Snapchat',
}
