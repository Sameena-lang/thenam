import type { SeoFaqItem } from '@/components/SeoFaqSection'

export interface ProductSeoConfig {
  id: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  h1Subtitle: string
  introSummary: string
  capabilitiesHeading: string
  integrations: string[]
  useCases: Array<{
    title: string
    description: string
  }>
  relatedLinks: Array<{
    label: string
    description: string
    href: string
  }>
  faqs: SeoFaqItem[]
}

export const PRODUCT_SEO_MAP: Record<string, ProductSeoConfig> = {
  agrismart: {
    id: 'agrismart',
    metaTitle: 'AgriSmart | AI Agricultural Technology Platform — Thenam',
    metaDescription:
      'Explore AgriSmart, an agricultural technology and farm management platform with camera crop-disease checks, soil telemetry, and Tamil voice alerts.',
    keywords: [
      'AgriSmart',
      'agricultural technology platform',
      'farm management software',
      'digital agriculture solutions',
      'crop health monitoring AI',
    ],
    h1Subtitle: 'AI Agricultural Technology & Farm Management Platform',
    introSummary:
      'Designed for farmers, agricultural cooperatives, and agribusinesses, AgriSmart brings smartphone crop-disease screening, soil and micro-climate telemetry, regional-language voice alerts, and market tracking into one digital agriculture platform.',
    capabilitiesHeading: 'Digital Agriculture Capabilities & Telemetry',
    integrations: [
      'Smartphone camera crop blight & pest screening',
      'Soil moisture & micro-climate sensor telemetry',
      'Tamil & regional Indian language voice alerts',
      'Localized weather insights & market price tracking',
    ],
    useCases: [
      {
        title: 'Field Farmers & Growers',
        description:
          'Capture leaf photos via smartphone to screen early blight or pests and receive voice guidance in Tamil and regional languages.',
      },
      {
        title: 'Agricultural Cooperatives & FPOs',
        description:
          'Monitor localized field moisture and micro-climate readings alongside harvest logistics updates across member farms.',
      },
      {
        title: 'Agribusiness Supply Teams',
        description:
          'Align advisory notifications with regional crop conditions, market price feeds, and offline-friendly field workflows.',
      },
    ],
    relatedLinks: [
      {
        label: 'AI Agent Development Services',
        description: 'Explore how Thenam builds vision AI, predictive analytics, and regional assistants.',
        href: '/services/ai-agent-development',
      },
      {
        label: 'Mobile App Development',
        description: 'See cross-platform iOS and Android field app capabilities.',
        href: '/services/mobile-app-development',
      },
      {
        label: 'All Business Software Products',
        description: 'Browse all platforms engineered by Thenam Innovation Labs.',
        href: '/products',
      },
    ],
    faqs: [
      {
        question: 'Who is AgriSmart designed for?',
        answer:
          'AgriSmart is built for individual farmers, farming cooperatives, and agribusinesses seeking digital crop monitoring, localized weather context, and market price visibility.',
        linkHref: '/contact',
        linkLabel: 'Request an AgriSmart walkthrough',
      },
      {
        question: 'Does AgriSmart support regional languages and low-connectivity areas?',
        answer:
          'Yes. AgriSmart is engineered with offline-first capabilities and supports voice alerts in Tamil and regional Indian languages.',
        linkHref: '/services/ai-agent-development',
        linkLabel: 'Learn about regional AI solutions',
      },
      {
        question: 'How can cooperatives or organizations explore AgriSmart for deployment?',
        answer:
          'You can schedule a live walkthrough directly from this page or submit your field requirements on our Contact page.',
        linkHref: '/contact',
        linkLabel: 'Contact our product team',
      },
    ],
  },

  zarabot: {
    id: 'zarabot',
    metaTitle: 'ZaraBot | Tamil & Tanglish Conversational AI — Thenam',
    metaDescription:
      'Discover ZaraBot, a conversational AI assistant for Tamil, Tanglish, and English support across WhatsApp Business API, web chat, and CRM workflows.',
    keywords: [
      'ZaraBot',
      'conversational AI assistant',
      'Tamil Tanglish AI chatbot',
      'WhatsApp customer support automation',
      'multilingual business chatbot',
    ],
    h1Subtitle: 'Tamil, Tanglish & English Conversational AI Assistant',
    introSummary:
      'Built for businesses serving Tamil Nadu and Indian audiences, ZaraBot handles customer questions, appointment scheduling, lead qualification, and order status lookups across WhatsApp, web chat, and voice workflows.',
    capabilitiesHeading: 'Conversational AI & Channel Capabilities',
    integrations: [
      'Tamil script, Tanglish & Indian English NLP',
      'Official WhatsApp Business API integration',
      'Web chat & voice telephony workflows',
      'Automated CRM lead sync & human agent handoff',
    ],
    useCases: [
      {
        title: 'WhatsApp Customer Support Desks',
        description:
          'Respond to common questions, order lookups, and service inquiries around the clock in natural Tamil, Tanglish, or English.',
      },
      {
        title: 'Appointment & Consultation Booking',
        description:
          'Automate booking prompts and calendar scheduling for clinics, venues, and local service teams.',
      },
      {
        title: 'Lead Qualification & Human Escalation',
        description:
          'Capture buyer intent, synchronize structured lead data into your CRM, and transfer complex questions seamlessly to staff.',
      },
    ],
    relatedLinks: [
      {
        label: 'AI Agent Development Services',
        description: 'Explore custom AI chatbots, Document AI, and RAG systems.',
        href: '/services/ai-agent-development',
      },
      {
        label: 'Business Process Automation',
        description: 'See how WhatsApp automation connects with billing and CRM tools.',
        href: '/services/business-automation',
      },
      {
        label: 'Business Management System',
        description: 'Pair conversational lead capture with unified CRM operations.',
        href: '/products/pulse-core',
      },
    ],
    faqs: [
      {
        question: 'Which languages does ZaraBot understand?',
        answer:
          'ZaraBot is designed for conversational understanding across Tamil script, colloquial Tanglish, and Indian English.',
        linkHref: '/contact',
        linkLabel: 'Request a ZaraBot demo',
      },
      {
        question: 'Can ZaraBot connect with WhatsApp Business API and human teams?',
        answer:
          'Yes. ZaraBot integrates natively with official WhatsApp Business API workflows and includes instant handoff to human support agents for complex escalations.',
        linkHref: '/services/business-automation',
        linkLabel: 'Explore WhatsApp workflow automation',
      },
      {
        question: 'What business tasks can ZaraBot assist with?',
        answer:
          'Typical workflows include customer FAQ resolution, appointment scheduling, order status inquiries, and lead qualification synced directly to CRM records.',
        linkHref: '/services/ai-agent-development',
        linkLabel: 'See custom AI agent capabilities',
      },
    ],
  },

  'pulse-core': {
    id: 'pulse-core',
    metaTitle: 'Business Management System | CRM & Operations — Thenam',
    metaDescription:
      'Unified business management software uniting KPI dashboards, project milestones, GST-ready invoicing, CRM workflows, and role-based team access.',
    keywords: [
      'Business Management System',
      'business management software',
      'operational workflow software',
      'CRM ERP cockpit',
      'GST invoicing and RBAC portal',
    ],
    h1Subtitle: 'Operations, CRM & Resource Management Cockpit',
    introSummary:
      'Built for service businesses and operational teams replacing fragmented spreadsheets, Business Management System centralizes executive KPIs, client milestones, GST-ready invoicing, payment tracking, and role-based permissions in one unified workspace.',
    capabilitiesHeading: 'Operational Software & Governance Modules',
    integrations: [
      'Executive KPI & profit-and-loss overview dashboards',
      'Client project milestones & deadline reminders',
      'GST-ready automated invoicing & payment logging',
      'Role-based access control (RBAC) & audit logs',
    ],
    useCases: [
      {
        title: 'Managers & Leadership Teams',
        description:
          'Monitor project progress, revenue visibility, and resource allocation without chasing status across multiple spreadsheets.',
      },
      {
        title: 'Finance & Billing Coordinators',
        description:
          'Generate recurring GST-ready invoices, record client payments, and trigger automated billing reminders cleanly.',
      },
      {
        title: 'Multi-Role Staff & Accountants',
        description:
          'Separate operational permissions by team role while maintaining traceable activity logs across CRM and task workflows.',
      },
    ],
    relatedLinks: [
      {
        label: 'Custom Software Development',
        description: 'Adapt internal portals and custom APIs to your exact business rules.',
        href: '/services/custom-software-development',
      },
      {
        label: 'Business Automation Case Study',
        description: 'See CRM, ERP, and automation architectures in our portfolio.',
        href: '/projects/business-automation',
      },
      {
        label: 'Business Process Automation',
        description: 'Automate recurring invoicing, notifications, and CRM synchronization.',
        href: '/services/business-automation',
      },
    ],
    faqs: [
      {
        question: 'What tools does Business Management System consolidate?',
        answer:
          'It brings together client CRM tracking, project milestone scheduling, recurring GST-ready invoicing, payment logging, and team activity oversight in a single cockpit.',
        linkHref: '/projects/business-automation',
        linkLabel: 'View Business Automation example',
      },
      {
        question: 'Does the platform include role-based access control (RBAC)?',
        answer:
          'Yes. Encrypted role-based permissions separate access levels for managers, staff members, and accountants alongside activity logging.',
        linkHref: '/services/custom-software-development',
        linkLabel: 'Explore custom business systems',
      },
      {
        question: 'Can Business Management System be customized for specific workflows?',
        answer:
          'Yes. Our engineering team can tailor invoicing workflows, approval rules, and custom API integrations during implementation.',
        linkHref: '/contact',
        linkLabel: 'Discuss your operations requirements',
      },
    ],
  },

  commerceflow: {
    id: 'commerceflow',
    metaTitle: 'E-Commerce Platform | D2C Online Storefront — Thenam',
    metaDescription:
      'Turnkey Next.js e-commerce software for D2C brands supporting UPI, PhonePe, Google Pay, Razorpay checkout, pincode checks, and WhatsApp tracking.',
    keywords: [
      'E-Commerce Platform',
      'e-commerce software',
      'D2C online storefront platform',
      'UPI Razorpay storefront India',
      'Next.js e-commerce engine',
    ],
    h1Subtitle: 'High-Conversion D2C Storefront & Checkout Engine',
    introSummary:
      'Built for organic D2C brands and regional manufacturers launching online retail channels, E-Commerce Platform pairs mobile-first Next.js storefronts with Indian payment methods, pincode delivery checks, and automated WhatsApp order notifications.',
    capabilitiesHeading: 'Storefront, Checkout & Fulfillment Features',
    integrations: [
      'Next.js 16 mobile-first storefront architecture',
      'UPI, PhonePe, Google Pay, Razorpay & COD flows',
      'Local pincode delivery checks & inventory alerts',
      'Automated shipping labels & WhatsApp tracking updates',
    ],
    useCases: [
      {
        title: 'Organic & Specialty D2C Brands',
        description:
          'Showcase product collections cleanly with variant selection, fast catalog filtering, and cohesive brand storytelling.',
      },
      {
        title: 'Indian Retail Checkout Experiences',
        description:
          'Offer friction-reduced local checkout via UPI, PhonePe, Google Pay, Razorpay cards, and Cash on Delivery options.',
      },
      {
        title: 'Order Fulfillment & Inventory Teams',
        description:
          'Track live inventory across locations, generate shipping labels, and keep buyers informed via WhatsApp order tracking.',
      },
    ],
    relatedLinks: [
      {
        label: 'Swekas Luxe Case Study',
        description: 'Inspect a shipped Ayurvedic skincare & haircare Next.js storefront.',
        href: '/projects/swekas-luxe',
      },
      {
        label: 'Web Development Services',
        description: 'Learn how Thenam builds custom websites and D2C web applications.',
        href: '/services/web-development',
      },
      {
        label: 'Paper Heros Showcase',
        description: 'Explore our DIY 3D paper craft e-commerce product showcase.',
        href: '/products/paper-heros',
      },
    ],
    faqs: [
      {
        question: 'Which Indian payment options are supported in E-Commerce Platform?',
        answer:
          'The platform supports UPI, PhonePe, Google Pay, Razorpay checkout flows, and Cash on Delivery (COD) configurations.',
        linkHref: '/contact',
        linkLabel: 'Request an E-Commerce Platform demo',
      },
      {
        question: 'Does the storefront include pincode checks and WhatsApp order alerts?',
        answer:
          'Yes. Storefronts include local pincode delivery verification, automated shipping label generation, and WhatsApp order tracking notifications.',
        linkHref: '/services/web-development',
        linkLabel: 'Explore web and e-commerce builds',
      },
      {
        question: 'Can I see a live brand storefront built on Next.js?',
        answer:
          'Yes. You can inspect Swekas Luxe in our Projects portfolio to see an example D2C storefront architecture.',
        linkHref: '/projects/swekas-luxe',
        linkLabel: 'View Swekas Luxe project',
      },
    ],
  },

  'paper-heros': {
    id: 'paper-heros',
    metaTitle: 'Paper Heros | DIY 3D Paper Crafts E-Commerce — Thenam',
    metaDescription:
      'Explore Paper Heros, an online store and product showcase for DIY 3D paper craft kits, anime character models, and step-by-step crafting guides.',
    keywords: [
      'Paper Heros',
      'DIY 3D paper craft kits',
      'anime papercraft kits',
      'creative craft e-commerce store',
      'paper model hobby kits',
    ],
    h1Subtitle: 'DIY 3D Paper Craft Kits & E-Commerce Product Showcase',
    introSummary:
      'Designed for children, anime enthusiasts, students, and hobbyists, Paper Heros brings together collectible 3D paper craft kits (including Naruto Edition sets), dedicated character collections, wishlist features, and beginner-friendly cut-and-fold assembly guides.',
    capabilitiesHeading: 'Storefront Experience & Craft Kit Details',
    integrations: [
      'Character & Naruto Edition themed collections',
      'Online product catalog, cart & wishlist features',
      'Step-by-step cutting and folding assembly guidance',
      'Accessible DIY hobby & educational crafting format',
    ],
    useCases: [
      {
        title: 'Anime & Superhero Collectors',
        description:
          'Browse character-inspired DIY 3D paper model editions and surprise character sets designed for home assembly.',
      },
      {
        title: 'Students & Hands-On Learners',
        description:
          'Follow beginner-friendly cutting, folding, and assembly steps that encourage patience and tactile creativity.',
      },
      {
        title: 'Visual Merchandising Storefront Example',
        description:
          'Demonstrates collection-led product cards, wishlist browsing, and storytelling tailored for creative D2C retail.',
      },
    ],
    relatedLinks: [
      {
        label: 'E-Commerce Platform Engine',
        description: 'Explore our D2C online store and checkout capabilities.',
        href: '/products/commerceflow',
      },
      {
        label: 'Web Development Services',
        description: 'Build a custom D2C storefront or interactive catalog website.',
        href: '/services/web-development',
      },
      {
        label: 'All Client Projects',
        description: 'Review launched D2C and web design work in our portfolio.',
        href: '/projects',
      },
    ],
    faqs: [],
  },
}
