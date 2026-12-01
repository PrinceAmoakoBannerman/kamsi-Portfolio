import type { Portfolio } from '../types'

const WHATSAPP_NUMBER = '233556170870'

export const portfolio: Portfolio = {
  meta: {
    brand: 'Work with Si',
    siteTitle: 'Kamsi — Content Creator & Brand Collaborator',
    cvUrl: '/files/Kamsi-Work-With-Si-Media-Kit.pdf',
    cvFileName: 'Kamsi-Work-With-Si-Media-Kit.pdf',
  },

  person: {
    name: 'Kamsi',
    title: 'Content Creator & Brand Collaborator',
    niche: 'Creator for beauty, fashion, skincare & lifestyle brands',
    tagline: 'Crafted content that builds connection, trust, and brand consistency.',
    heroImage: {
      src: '/images/hero-1100.webp',
      srcSet: '/images/hero-640.webp 640w, /images/hero-1100.webp 1100w',
      alt: 'Kamsi smiling, black-and-white portrait',
      width: 1100,
      height: 1467,
    },
  },

  about: {
    paragraphs: [
      "I'm Kamsi, a content creator and brand collaborator passionate about creative storytelling, visual communication and bringing brands closer to their audiences.",
      'I create engaging short-form videos and promotional content that help businesses showcase their products and services in an authentic, relatable and visually appealing way.',
    ],
    image: {
      src: '/images/about-800.webp',
      srcSet: '/images/about-480.webp 480w, /images/about-800.webp 800w',
      alt: 'Kamsi in a striped top, portrait',
      width: 800,
      height: 1426,
    },
    stats: [
      { value: '200K', label: 'Monthly reach' },
      { value: '100K', label: 'Average views' },
      { value: '120K', label: 'Total impressions' },
      { value: '65%', label: 'Engagement rate' },
    ],
  },

  interests: [
    { label: 'Beauty & personal care / skincare' },
    { label: 'Fashion & accessories' },
    { label: 'Food & hospitality' },
    { label: 'Lifestyle & everyday experiences' },
    { label: 'Technology & digital services' },
  ],

  approach: {
    statement: [
      'I believe great brand collaborations go beyond simply advertising a product or service.',
      'They are about creating meaningful content that captures attention, communicates value and gives audiences a reason to connect with a brand.',
    ],
    image: {
      src: '/images/approach-800.webp',
      srcSet: '/images/approach-480.webp 480w, /images/approach-800.webp 800w',
      alt: 'Kamsi in a lilac top and headband, portrait',
      width: 800,
      height: 1329,
    },
  },

  process: [
    {
      title: 'Storytelling',
      body: 'Interesting hooks, relatable situations and creative storylines that make promotional content engaging rather than predictable.',
    },
    {
      title: 'Authenticity',
      body: 'Audiences connect better with content that feels natural, personal and genuine.',
    },
    {
      title: 'Brand communication',
      body: 'I prioritise communicating what makes a product or service valuable — and giving viewers a reason to consider the brand.',
    },
  ],

  signatureStyle: [
    'Voiceovers',
    'Creative hooks',
    'Short-form videos',
    'Product demonstrations',
    'Lifestyle integration',
    'Experience-led storytelling',
  ],

  whyItWorks: [
    {
      title: 'Authentic connection',
      body: 'People are more likely to connect with brands when they see products and services presented through relatable experiences and genuine storytelling.',
    },
    {
      title: 'Creative brand storytelling',
      body: 'Creative content helps brands communicate their identity, showcase what they offer and capture the attention of potential customers.',
    },
    {
      title: 'Audience engagement',
      body: 'Strategic content creates opportunities to build awareness, encourage conversations and turn audience interest into potential customers.',
    },
  ],

  packages: [
    {
      id: 'showcase',
      name: 'Brand / Product Showcase',
      price: 'GH₵300',
      summary: 'Suitable for brands seeking a straightforward promotional feature.',
      includes: [
        'One dedicated promotional post',
        'Introduction and showcase of your brand, product or service',
        'Content that highlights what you offer and creates awareness',
      ],
      excludes: ['In-depth experience documentation'],
    },
    {
      id: 'demonstrative',
      name: 'Demonstrative Collaborative Marketing',
      price: 'GH₵500+',
      summary:
        'This approach lets potential customers see more than an advertisement. It gives them an opportunity to understand the brand and connect with its offerings.',
      includes: [
        'Two (2) dedicated posts',
        'Full experience documentation and brand showcase',
        "Content that communicates the brand's value and encourages patronage",
      ],
      featured: true,
    },
    {
      id: 'ambassador',
      name: 'Brand Ambassador',
      price: 'Custom pricing',
      summary: 'For brands interested in extended promotional partnerships. Contact me to discuss campaign requirements.',
      includes: [
        'Five or more dedicated posts',
        'Multi-week promotional campaigns',
        'Product launches and brand awareness campaigns',
        'Tailored promotional strategies based on campaign objectives',
      ],
    },
  ],

  testimonial: {
    quote:
      'The content was amazing and so far we already have 7 people who have successfully booked and made payment.',
    author: 'Stephanie',
    role: "Owner of Fannie's Glam",
    image: { src: '/images/stephanie-160.webp', alt: 'Stephanie, owner of Fannie’s Glam', width: 160, height: 198 },
  },

  terms: [
    {
      title: 'Payment & booking',
      points: [
        'Bookings are confirmed upon receipt of a 50% advance payment.',
        'Additional services outside the agreed scope are charged separately.',
      ],
    },
    {
      title: 'Content revisions',
      points: [
        'One minor adjustment is included in each package.',
        'New concepts, reshoots and extensive changes are billed separately.',
      ],
    },
    {
      title: 'Project approval',
      points: [
        'All deliverables and deadlines are confirmed before production.',
        'Brands are expected to review and approve drafts promptly.',
      ],
    },
    {
      title: 'Logistics',
      points: ['Brands are responsible for covering transportation and other agreed project-related expenses.'],
    },
    {
      title: 'Content licensing',
      points: [
        'Organic usage is subject to the agreed licensing period.',
        'Extended usage and paid advertising require additional licensing fees.',
      ],
    },
    {
      title: 'Cancellations',
      points: [
        'Rescheduling depends on availability.',
        'Completed work and incurred expenses remain payable.',
      ],
    },
    {
      title: 'Brand exchanges',
      points: [
        'Product or service exchanges must have clearly defined deliverables.',
        'Any additional work beyond the agreed exchange is charged separately.',
      ],
    },
  ],
  termsNote: 'Confirmation of a booking signifies acceptance of these policies.',

  contact: {
    heading: "Let's collaborate",
    prompt: 'Have a product, service or brand you would love to introduce to a wider audience?',
    bookingNote: 'Bookings are done solely on WhatsApp.',
    email: 'workwithsi2@gmail.com',
    phoneDisplay: '+233 (0) 556 170 870',
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "Hi Kamsi, I'd love to talk about a brand collaboration.",
    )}`,
    image: {
      src: '/images/contact-900.webp',
      srcSet: '/images/contact-480.webp 480w, /images/contact-900.webp 900w',
      alt: 'Kamsi, moody black-and-white portrait',
      width: 900,
      height: 1610,
    },
  },

  socials: [
    { platform: 'tiktok', handle: '@itskamsi', url: 'https://www.tiktok.com/@itskamsi' },
    { platform: 'instagram', handle: '@simply__kamsi', url: 'https://www.instagram.com/simply__kamsi/' },
    { platform: 'snapchat', handle: '@kay_ada20', url: 'https://www.snapchat.com/add/kay_ada20' },
  ],

  nav: [
    { id: 'about', label: 'About' },
    { id: 'approach', label: 'Approach' },
    { id: 'packages', label: 'Packages' },
    { id: 'terms', label: 'Terms' },
    { id: 'contact', label: 'Contact' },
  ],
}
