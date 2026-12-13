import type { SiteContent } from './types'

export const en: SiteContent = {
  meta: {
    title: 'SFGCO TECH | Technology Company',
    description:
      'SFGCO TECH is a technology company in Dhahran, Saudi Arabia. We build dependable technology for businesses across the Kingdom.',
    ogLocale: 'en_US',
  },
  nav: {
    home: 'Home',
    services: 'Services',
    about: 'About',
    process: 'How we work',
    contact: 'Contact',
    cta: 'Contact us',
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchTo: 'العربية',
    switchToShort: 'ع',
  },
  hero: {
    eyebrow: 'Technology Company',
    headline: 'Dependable technology, built with precision.',
    brandLine: 'We build dependable technology for businesses across the Kingdom.',
    primaryCta: 'Contact us',
    secondaryCta: 'See our services',
  },
  services: {
    eyebrow: 'Services',
    title: 'What we do',
    intro: 'TODO: short introduction to the company’s services.',
    items: [
      {
        icon: 'code',
        title: 'TODO: service title',
        description: 'TODO: one or two sentences describing the service.',
      },
      {
        icon: 'cloud',
        title: 'TODO: service title',
        description: 'TODO: one or two sentences describing the service.',
      },
      {
        icon: 'shield',
        title: 'TODO: service title',
        description: 'TODO: one or two sentences describing the service.',
      },
      {
        icon: 'network',
        title: 'TODO: service title',
        description: 'TODO: one or two sentences describing the service.',
      },
      {
        icon: 'cpu',
        title: 'TODO: service title',
        description: 'TODO: one or two sentences describing the service.',
      },
      {
        icon: 'headset',
        title: 'TODO: service title',
        description: 'TODO: one or two sentences describing the service.',
      },
    ],
  },
  about: {
    eyebrow: 'About',
    title: 'Why SFGCO TECH',
    paragraphs: [
      'TODO: introductory paragraph about the company: who we are, when we started, who we serve.',
      'TODO: second paragraph about our approach and what makes the way we work different.',
    ],
    points: [
      { title: 'TODO: differentiator', description: 'TODO: short explanation.' },
      { title: 'TODO: differentiator', description: 'TODO: short explanation.' },
      { title: 'TODO: differentiator', description: 'TODO: short explanation.' },
    ],
  },
  process: {
    eyebrow: 'How we work',
    title: 'From input to output',
    intro: 'TODO: one sentence introducing the four-step way we work.',
    inputLabel: 'Input',
    outputLabel: 'Output',
    steps: [
      { title: 'TODO: Discover', description: 'TODO: describe step one.' },
      { title: 'TODO: Design', description: 'TODO: describe step two.' },
      { title: 'TODO: Build', description: 'TODO: describe step three.' },
      { title: 'TODO: Deliver & support', description: 'TODO: describe step four.' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s talk about your project',
    intro: 'TODO: a short, welcoming sentence inviting people to get in touch.',
    phoneLabel: 'Phone',
    whatsappLabel: 'WhatsApp',
    whatsappCta: 'Message us on WhatsApp',
    addressLabel: 'Address',
    form: {
      title: 'Send a message',
      name: 'Name',
      email: 'Email',
      phone: 'Mobile number',
      phoneOptional: 'optional',
      message: 'Message',
      submit: 'Send',
      sending: 'Sending…',
      success: 'Thank you. We received your message and will get back to you shortly.',
      errors: {
        required: 'This field is required.',
        email: 'Please enter a valid email address.',
        phone: 'Please enter a valid mobile number.',
        minMessage: 'Please write a message of at least 10 characters.',
      },
    },
  },
  footer: {
    descriptor: 'Technology Company',
    navTitle: 'Site',
    registryTitle: 'Company details',
    contactTitle: 'Contact',
    rights: 'All rights reserved.',
  },
  notFound: {
    code: '404',
    title: 'Page not found',
    text: 'The link you followed is wrong or the page has moved.',
    back: 'Back to home',
  },
}
