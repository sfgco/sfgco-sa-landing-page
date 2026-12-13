/** Icon ids map to lucide icons in src/sections/Services.tsx */
export type ServiceIcon = 'code' | 'cloud' | 'shield' | 'network' | 'cpu' | 'headset'

export interface ServiceItem {
  icon: ServiceIcon
  title: string
  description: string
}

export interface Point {
  title: string
  description: string
}

export interface Step {
  title: string
  description: string
}

export interface SiteContent {
  meta: {
    title: string
    description: string
    ogLocale: string
  }
  nav: {
    home: string
    services: string
    about: string
    process: string
    contact: string
    cta: string
    skipToContent: string
    openMenu: string
    closeMenu: string
    /** Label of the language switcher, in the *target* language */
    switchTo: string
    switchToShort: string
  }
  hero: {
    eyebrow: string
    headline: string
    brandLine: string
    primaryCta: string
    secondaryCta: string
  }
  services: {
    eyebrow: string
    title: string
    intro: string
    items: ServiceItem[]
  }
  about: {
    eyebrow: string
    title: string
    paragraphs: string[]
    points: Point[]
  }
  process: {
    eyebrow: string
    title: string
    intro: string
    inputLabel: string
    outputLabel: string
    steps: Step[]
  }
  contact: {
    eyebrow: string
    title: string
    intro: string
    phoneLabel: string
    whatsappLabel: string
    whatsappCta: string
    addressLabel: string
    form: {
      title: string
      name: string
      email: string
      phone: string
      phoneOptional: string
      message: string
      submit: string
      sending: string
      success: string
      errors: {
        required: string
        email: string
        phone: string
        minMessage: string
      }
    }
  }
  footer: {
    descriptor: string
    navTitle: string
    registryTitle: string
    contactTitle: string
    rights: string
  }
  notFound: {
    code: string
    title: string
    text: string
    back: string
  }
}
