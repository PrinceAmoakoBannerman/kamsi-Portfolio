export interface ImageAsset {
  src: string
  srcSet?: string
  alt: string
  width: number
  height: number
}

export type SocialPlatform = 'tiktok' | 'instagram' | 'snapchat'

export interface Stat {
  value: string
  label: string
}

export interface TitledText {
  title: string
  body: string
}

export interface Package {
  id: string
  name: string
  price: string
  summary: string
  includes: string[]
  excludes?: string[]
  featured?: boolean
}

export interface TermGroup {
  title: string
  points: string[]
}

export interface Social {
  platform: SocialPlatform
  handle: string
  url: string
}

export interface NavItem {
  id: string
  label: string
}

export interface Portfolio {
  meta: { brand: string; siteTitle: string; cvUrl: string; cvFileName: string }
  person: { name: string; title: string; niche: string; tagline: string; heroImage: ImageAsset }
  about: { paragraphs: string[]; image: ImageAsset; stats: Stat[] }
  interests: { label: string }[]
  approach: { statement: string[]; image: ImageAsset }
  process: TitledText[]
  signatureStyle: string[]
  whyItWorks: TitledText[]
  packages: Package[]
  testimonial: { quote: string; author: string; role: string; image: ImageAsset }
  terms: TermGroup[]
  termsNote: string
  contact: {
    heading: string
    prompt: string
    bookingNote: string
    email: string
    phoneDisplay: string
    whatsappUrl: string
    image: ImageAsset
  }
  socials: Social[]
  nav: NavItem[]
}
