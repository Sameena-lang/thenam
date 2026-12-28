import type { SeoFaqItem } from '@/components/SeoFaqSection'

export interface ProjectSeoConfig {
  slug: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  h1Descriptor: string
  heroImageAlt: string
  overviewHeading: string
  overviewParagraphs: string[]
  deliveredScope: string[]
  verifiedStack: string[]
  intendedUsers: string
  relatedLinks: Array<{
    title: string
    description: string
    href: string
  }>
  faqs: SeoFaqItem[]
}

export const PROJECT_SEO_MAP: Record<string, ProjectSeoConfig> = {
  'swekas-luxe': {
    slug: 'swekas-luxe',
    metaTitle: 'Swekas Luxe | Ayurvedic E-Commerce Case Study — Thenam',
    metaDescription:
      'Explore the Swekas Luxe D2C case study: Next.js e-commerce storefront and branding engineered by Thenam for Ayurvedic skincare and haircare.',
    keywords: [
      'Swekas Luxe case study',
      'Ayurvedic D2C e-commerce storefront',
      'Next.js e-commerce portfolio',
      'skincare brand web platform',
    ],
    h1Descriptor: 'Ayurvedic Skincare & Haircare D2C E-Commerce Storefront',
    heroImageAlt: 'Swekas Luxe Organic Rituals online storefront preview built with Next.js',
    overviewHeading: 'D2C Storefront Architecture & Brand Presentation',
    overviewParagraphs: [
      'Swekas Luxe (“Organic Rituals”) is a direct-to-consumer Ayurvedic skincare and haircare brand showcased in Thenam’s e-commerce and branding portfolio (featured among Thenam’s industry collaborators).',
      'Built on Next.js and shipped to production, the digital storefront focuses on product discovery for natural beauty collections alongside cohesive brand storytelling across desktop and mobile screens.',
    ],
    deliveredScope: [
      'D2C E-Commerce Storefront & Product Merchandising',
      'Ayurvedic Skincare & Haircare Brand Presentation',
      'Responsive Next.js Frontend Architecture',
    ],
    verifiedStack: ['Next.js', 'E-commerce Storefront', 'Brand UI Design'],
    intendedUsers:
      'Designed for D2C retail shoppers exploring Ayurvedic personal care collections online and brand teams managing product launches.',
    relatedLinks: [
      {
        title: 'Web Development Services',
        description: 'Learn how Thenam engineers fast, responsive D2C websites and portals.',
        href: '/services/web-development',
      },
      {
        title: 'E-Commerce Platform',
        description: 'Explore our turnkey Next.js D2C storefront and UPI/Razorpay checkout product.',
        href: '/products/commerceflow',
      },
      {
        title: 'Client Collaboration Ecosystem',
        description: 'See Swekas alongside Thenam’s industry collaborators.',
        href: '/collaboration',
      },
    ],
    faqs: [
      {
        question: 'What was built for the Swekas Luxe project?',
        answer:
          'Swekas Luxe is a shipped D2C e-commerce storefront and brand experience built on Next.js for Ayurvedic skincare and haircare products.',
        linkHref: '/services/web-development',
        linkLabel: 'Explore Web Development Services',
      },
      {
        question: 'Which core technology powers the Swekas Luxe storefront?',
        answer:
          'As documented in our project record, Swekas Luxe was engineered using Next.js and is deployed live as a shipped E-Commerce / Branding launch.',
        linkHref: '/products/commerceflow',
        linkLabel: 'See our E-Commerce Platform',
      },
      {
        question: 'How can a D2C brand request a similar online storefront?',
        answer:
          'You can share your catalog size, payment preferences, and launch goals through our Contact page to scope a custom D2C build.',
        linkHref: '/contact',
        linkLabel: 'Discuss a D2C storefront project',
      },
    ],
  },

  'pink-fish': {
    slug: 'pink-fish',
    metaTitle: 'Pink Fish | D2C Brand & Digital Storefront — Thenam',
    metaDescription:
      'Review the Pink Fish portfolio entry covering brand identity and modern digital storefront design crafted for a fresh seafood D2C brand.',
    keywords: [
      'Pink Fish brand case study',
      'D2C seafood digital storefront',
      'food brand web design portfolio',
      'branding and digital commerce',
    ],
    h1Descriptor: 'Brand Identity & Digital Storefront for Fresh Seafood Commerce',
    heroImageAlt: 'Pink Fish fresh seafood brand identity and digital storefront preview',
    overviewHeading: 'Distinctive Brand Identity & Commerce Presence',
    overviewParagraphs: [
      'Pink Fish is a shipped Branding and D2C Commerce project crafted for a modern fresh seafood brand.',
      'Combining bold visual identity with a clean digital storefront layout, the engagement establishes recognizable retail branding ready for online customer discovery.',
    ],
    deliveredScope: [
      'Bold Visual Brand Identity',
      'D2C Digital Storefront Design',
      'Web Experience & Responsive Presentation',
    ],
    verifiedStack: ['Design & Web', 'Branding', 'D2C Commerce'],
    intendedUsers:
      'Built for retail food consumers browsing fresh seafood offerings and a growing D2C consumer brand.',
    relatedLinks: [
      {
        title: 'Web Development Services',
        description: 'Explore corporate, brand, and D2C web engineering at Thenam.',
        href: '/services/web-development',
      },
      {
        title: 'E-Commerce Platform',
        description: 'Review D2C storefront capabilities including UPI checkout and order tracking.',
        href: '/products/commerceflow',
      },
      {
        title: 'Request a Brand & Web Quote',
        description: 'Share your D2C storefront or brand website requirements.',
        href: '/contact',
      },
    ],
    faqs: [
      {
        question: 'What focus areas were covered for Pink Fish?',
        answer:
          'As recorded in our portfolio, the Pink Fish engagement focused on Branding and D2C Commerce — delivering bold brand identity and a digital web storefront for a fresh seafood brand.',
        linkHref: '/projects',
        linkLabel: 'View all shipped projects',
      },
      {
        question: 'What practice handled the Pink Fish build?',
        answer:
          'The project was delivered under Thenam’s Design & Web practice and is listed as a Shipped Branding launch.',
        linkHref: '/services/web-development',
        linkLabel: 'See Web & Brand Services',
      },
      {
        question: 'Can fresh food or D2C consumer brands scope a similar storefront?',
        answer:
          'Yes. Retail and specialty food brands can configure a D2C storefront and branding quote on our Contact page.',
        linkHref: '/contact',
        linkLabel: 'Request a storefront quote',
      },
    ],
  },

  'magizh-mahal': {
    slug: 'magizh-mahal',
    metaTitle: 'Magizh Mahal | Venue Booking Portal Case Study — Thenam',
    metaDescription:
      'Inspect the Magizh Mahal case study: wedding hall brand identity, digital presence, and online booking portal built with Next.js and cloud tooling.',
    keywords: [
      'Magizh Mahal booking portal',
      'wedding hall website portfolio',
      'event venue brand identity',
      'Next.js booking portal project',
    ],
    h1Descriptor: 'Wedding Hall Brand Identity & Digital Booking Portal',
    heroImageAlt: 'Magizh Mahal wedding hall branding and digital booking portal showcase',
    overviewHeading: 'Hospitality Brand Identity & Online Booking Presence',
    overviewParagraphs: [
      'Magizh Mahal is a Branding and Digital Portal project built to establish an authoritative online presence and booking portal for a wedding and event venue.',
      'Delivered using Next.js and Cloud tooling, the platform aligns venue branding with straightforward inquiry and reservation access for families planning events.',
    ],
    deliveredScope: [
      'Wedding Hall Brand Identity',
      'Digital Venue Presence & Booking Portal',
      'Next.js & Cloud Deployment Architecture',
    ],
    verifiedStack: ['Next.js & Cloud', 'Digital Portal', 'Branding'],
    intendedUsers:
      'Designed for families and event planners checking venue details and booking inquiries online, plus venue management.',
    relatedLinks: [
      {
        title: 'Web Development Services',
        description: 'See how Thenam builds booking portals and business websites.',
        href: '/services/web-development',
      },
      {
        title: 'Custom Software Development',
        description: 'Explore custom dashboards, scheduling portals, and internal APIs.',
        href: '/services/custom-software-development',
      },
      {
        title: 'All Portfolio Projects',
        description: 'Inspect other shipped client platforms built by Thenam.',
        href: '/projects',
      },
    ],
    faqs: [
      {
        question: 'What did Thenam deliver for Magizh Mahal?',
        answer:
          'Thenam built Magizh Mahal’s wedding hall brand identity, digital presence, and online booking portal under its Next.js & Cloud practice.',
        linkHref: '/services/web-development',
        linkLabel: 'Explore web portal development',
      },
      {
        question: 'What technologies support the Magizh Mahal portal?',
        answer:
          'The documented project stack is Next.js & Cloud, categorized under Branding / Digital Portal as a shipped launch.',
        linkHref: '/services',
        linkLabel: 'View all services',
      },
      {
        question: 'Can event venues or hospitality businesses build a booking website with Thenam?',
        answer:
          'Yes. Visit our Contact page to outline your venue inquiry, gallery, or scheduling workflow for a project quote.',
        linkHref: '/contact',
        linkLabel: 'Request a venue portal quote',
      },
    ],
  },

  'chennai-tales': {
    slug: 'chennai-tales',
    metaTitle: 'Chennai Tales | Editorial Media Platform Study — Thenam',
    metaDescription:
      'Read the Chennai Tales portfolio summary: editorial brand identity and digital publication platform created for stories, culture, and readership.',
    keywords: [
      'Chennai Tales publication platform',
      'editorial website case study',
      'digital media brand design',
      'culture publication web platform',
    ],
    h1Descriptor: 'Editorial Brand & Digital Publication Platform',
    heroImageAlt: 'Chennai Tales editorial branding and digital media publication preview',
    overviewHeading: 'Editorial Storytelling & Digital Publication Architecture',
    overviewParagraphs: [
      'Chennai Tales is a shipped Editorial and Branding project built as a digital publication platform centered on stories and local culture.',
      'Delivered under Thenam’s Digital Media practice, the platform prioritizes clean editorial brand presentation and structured content browsing for readers.',
    ],
    deliveredScope: [
      'Editorial Brand Identity',
      'Digital Publication Platform Structure',
      'Content-Focused Digital Media Experience',
    ],
    verifiedStack: ['Digital Media', 'Editorial Platform', 'Branding'],
    intendedUsers:
      'Created for readers exploring cultural stories and an editorial publishing team presenting features online.',
    relatedLinks: [
      {
        title: 'Web Development Services',
        description: 'Explore modern content sites, editorial portals, and Next.js engineering.',
        href: '/services/web-development',
      },
      {
        title: 'About Thenam Software Solutions',
        description: 'Learn more about our Chennai-based engineering and design team.',
        href: '/about',
      },
      {
        title: 'Start a Publication Website',
        description: 'Consult with our team about building a digital publication or content hub.',
        href: '/contact',
      },
    ],
    faqs: [
      {
        question: 'What type of platform is Chennai Tales?',
        answer:
          'Chennai Tales is an Editorial / Branding launch created as a digital publication platform for stories and culture.',
        linkHref: '/projects',
        linkLabel: 'Browse more projects',
      },
      {
        question: 'How is Chennai Tales categorized in Thenam’s portfolio?',
        answer:
          'It is listed under the Editorial category within our Digital Media practice as a shipped project.',
        linkHref: '/services/web-development',
        linkLabel: 'See web publishing capabilities',
      },
      {
        question: 'Can media teams work with Thenam on custom editorial portals?',
        answer:
          'Yes. You can share your publishing workflow and design goals on our Contact page.',
        linkHref: '/contact',
        linkLabel: 'Contact Thenam',
      },
    ],
  },

  'business-automation': {
    slug: 'business-automation',
    metaTitle: 'Business Automation | CRM & ERP SaaS Case Study — Thenam',
    metaDescription:
      'Inspect Thenam’s Business Automation SaaS case study showcasing full-stack custom CRM, ERP, and operational automation workflows for modern businesses.',
    keywords: [
      'Business Automation case study',
      'custom CRM ERP SaaS web app',
      'operational workflow automation portfolio',
      'full stack AI business platform',
    ],
    h1Descriptor: 'Smart Automation, Custom CRM & ERP SaaS Platform',
    heroImageAlt: 'Business Automation SaaS dashboard showcasing custom CRM and ERP workflows',
    overviewHeading: 'Unified CRM, ERP & Workflow Automation Systems',
    overviewParagraphs: [
      'Business Automation is a shipped SaaS / Web App project focused on smart workflow automation alongside custom CRM and ERP systems for modern businesses.',
      'Built under Thenam’s Full Stack / AI practice, this work connects directly with our proprietary Business Management System architecture to centralize operations, billing, and customer management.',
    ],
    deliveredScope: [
      'Custom CRM & ERP Web Application Systems',
      'Automated Operational Workflows',
      'Full-Stack & AI Software Architecture',
    ],
    verifiedStack: ['Full Stack / AI', 'SaaS / Web App', 'CRM & ERP Systems'],
    intendedUsers:
      'Designed for growing businesses and operations teams automating internal workflows, customer tracking, and resource oversight.',
    relatedLinks: [
      {
        title: 'Business Process Automation Services',
        description: 'Explore workflow, billing, CRM, and WhatsApp automation services.',
        href: '/services/business-automation',
      },
      {
        title: 'Custom Software Development',
        description: 'Learn about bespoke business systems, APIs, and RBAC portals.',
        href: '/services/custom-software-development',
      },
      {
        title: 'Business Management System (Pulse Core)',
        description: 'Inspect the proprietary product cockpit covering KPIs, GST billing, and CRM.',
        href: '/products/pulse-core',
      },
    ],
    faqs: [],
  },
}
