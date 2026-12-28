import type { SeoFaqItem } from '@/components/SeoFaqSection'

export type ServiceLandingSlug =
  | 'custom-software-development'
  | 'web-development'
  | 'ai-agent-development'
  | 'mobile-app-development'
  | 'business-automation'

export interface ServiceLandingConfig {
  slug: ServiceLandingSlug
  path: `/services/${ServiceLandingSlug}`
  serviceType: string
  shortName: string
  primaryKeyword: string
  eyebrow: string
  titleTag: string
  metaDescription: string
  keywords: string[]
  ogImage: string
  ogImageAlt: string
  h1Start: string
  h1Cyan: string
  h1Lime: string
  heroIntro: string
  overview: {
    eyebrow: string
    titleStart: string
    titleCyan: string
    titleLime: string
    paragraphs: string[]
    showcaseImage: string
    showcaseAlt: string
    highlightsTitle: string
    highlights: string[]
  }
  capabilities?: {
    eyebrow: string
    titleStart: string
    titleCyan: string
    titleLime: string
    subtitle: string
    items: Array<{
      title: string
      description: string
      points: string[]
    }>
  }
  audiences: {
    eyebrow: string
    titleStart: string
    titleCyan: string
    titleLime: string
    subtitle: string
    groups: Array<{
      title: string
      description: string
    }>
  }
  process: {
    eyebrow: string
    titleStart: string
    titleCyan: string
    titleLime: string
    subtitle: string
    steps: Array<{
      step: string
      title: string
      description: string
    }>
  }
  examples: {
    eyebrow: string
    titleStart: string
    titleCyan: string
    titleLime: string
    subtitle: string
    items: Array<{
      title: string
      category: string
      description: string
      href: string
      linkLabel: string
    }>
  }
  relatedServices: Array<{
    title: string
    description: string
    href: string
  }>
  faqs: SeoFaqItem[]
}

export const SERVICE_LANDING_PAGES: Record<ServiceLandingSlug, ServiceLandingConfig> = {
  'custom-software-development': {
    slug: 'custom-software-development',
    path: '/services/custom-software-development',
    serviceType: 'Custom Software Development',
    shortName: 'Custom Software Development',
    primaryKeyword: 'custom software development company in Chennai',
    eyebrow: 'BESPOKE BUSINESS SYSTEMS & APIS',
    titleTag: 'Custom Software Development Company in Chennai | Thenam',
    metaDescription:
      'Custom software development company in Chennai building tailored business systems, CRM and ERP platforms, and custom APIs for startups and SMEs.',
    keywords: [
      'custom software development company in Chennai',
      'business systems software Chennai',
      'CRM software development',
      'custom API development',
      'Thenam Software Solutions',
    ],
    ogImage: '/services/custom-software.jpg',
    ogImageAlt: 'Custom software development services in Chennai by Thenam Software Solutions',
    h1Start: 'Custom software development company in Chennai built for',
    h1Cyan: 'operational',
    h1Lime: 'clarity.',
    heroIntro:
      'We engineer secure, tailored business systems, CRM and ERP platforms, and custom APIs designed around your company’s workflows rather than rigid off-the-shelf templates.',
    overview: {
      eyebrow: 'TAILORED TO YOUR OPERATIONS',
      titleStart: 'Software designed around',
      titleCyan: 'how your team',
      titleLime: 'actually works.',
      paragraphs: [
        'As a custom software development company in Chennai, Thenam helps growing businesses replace fragmented spreadsheets and disconnected tools with unified operational software.',
        'Whether you need client project tracking, automated invoicing, role-based access control (RBAC), or custom API integrations connecting internal systems, we structure software for reliability and long-term maintainability.',
      ],
      showcaseImage: '/services/custom-software.jpg',
      showcaseAlt: 'Custom business software architecture and dashboard workflows',
      highlightsTitle: 'Core engineering focus',
      highlights: [
        'Business Systems & Internal Portals',
        'CRM Solutions & Operations Cockpits',
        'Custom APIs & Third-Party Sync',
        'Role-Based Access Control (RBAC)',
      ],
    },
    capabilities: {
      eyebrow: 'CAPABILITIES',
      titleStart: 'What we build in',
      titleCyan: 'custom',
      titleLime: 'software.',
      subtitle:
        'Modular full-stack systems backed by TypeScript, Next.js, Node.js, and PostgreSQL databases.',
      items: [
        {
          title: 'Business Systems & Internal Dashboards',
          description:
            'Centralized operations portals that give managers visibility across active projects, team tasks, client deliverables, and financial tracking.',
          points: [
            'Executive KPI overview dashboards',
            'Milestone and deadline management',
            'Encrypted role-based staff and manager permissions',
          ],
        },
        {
          title: 'CRM & ERP Workflow Platforms',
          description:
            'Tailored CRM and operational software to standardize lead handling, customer records, billing workflows, and audit-ready reporting.',
          points: [
            'Customer and inquiry lifecycle tracking',
            'GST-ready automated invoicing workflows',
            'Consolidated payment and resource logs',
          ],
        },
        {
          title: 'Custom APIs & System Integrations',
          description:
            'Clean backend services and API bridges that connect payment gateways, messaging tools, databases, and client-facing applications.',
          points: [
            'PostgreSQL and REST API engineering',
            'Razorpay and payment status webhooks',
            'Automated notification and reporting hooks',
          ],
        },
      ],
    },
    audiences: {
      eyebrow: 'WHO THIS IS FOR',
      titleStart: 'Built for teams',
      titleCyan: 'outgrowing manual',
      titleLime: 'workflows.',
      subtitle:
        'Ideal when off-the-shelf SaaS tools leave critical operational steps stuck in spreadsheets or chat threads.',
      groups: [
        {
          title: 'Growing SMEs & Service Firms',
          description:
            'Teams looking to unify client billing, inquiry tracking, and project execution inside one workspace.',
        },
        {
          title: 'Operations & Logistics Teams',
          description:
            'Businesses managing orders, field updates, inspections, or multi-step approvals that require custom rules.',
        },
        {
          title: 'Startups Launching SaaS Products',
          description:
            'Founders translating proprietary domain workflows into web portals with multi-role governance and clean APIs.',
        },
      ],
    },
    process: {
      eyebrow: 'DELIVERY PROCESS',
      titleStart: 'How our team delivers',
      titleCyan: 'custom',
      titleLime: 'software.',
      subtitle:
        'Following the four structured engineering phases shared across our Chennai software engagements.',
      steps: [
        {
          step: '01',
          title: 'Discovery & Architecture',
          description:
            'Document business workflows, user roles, database schemas, and API boundaries before implementation.',
        },
        {
          step: '02',
          title: 'UX Systems & Prototyping',
          description:
            'Design clear dashboards, navigation flows, and responsive layouts built for daily desktop and mobile use.',
        },
        {
          step: '03',
          title: 'Full-Stack & AI Sprints',
          description:
            'Develop frontend views, TypeScript APIs, database queries, and optional AI or automation modules iteratively.',
        },
        {
          step: '04',
          title: 'Launch, Security & Scale',
          description:
            'Verify authentication, access controls, production builds, cloud deployment, and ongoing operational support.',
        },
      ],
    },
    examples: {
      eyebrow: 'SUPPORTING EXAMPLES',
      titleStart: 'Related products &',
      titleCyan: 'client',
      titleLime: 'implementations.',
      subtitle:
        'Inspect existing software platforms and client systems built using these engineering patterns.',
      items: [
        {
          title: 'Business Management System (Pulse Core)',
          category: 'CRM / ERP Software Product',
          description:
            'An all-in-one operations platform uniting executive KPI cards, client project milestones, GST-ready invoicing, and encrypted role-based access.',
          href: '/products/pulse-core',
          linkLabel: 'Explore Business Management System',
        },
        {
          title: 'Business Automation Case Study',
          category: 'SaaS / Web Application',
          description:
            'Custom CRM, ERP, and automated operational workflows engineered to streamline manual tasks across business units.',
          href: '/projects/business-automation',
          linkLabel: 'View Business Automation Project',
        },
      ],
    },
    relatedServices: [
      {
        title: 'Business Automation',
        description: 'Connect apps, WhatsApp alerts, invoicing flows, and operational reporting.',
        href: '/services/business-automation',
      },
      {
        title: 'Web Development',
        description: 'Responsive corporate sites, portals, and D2C e-commerce storefronts.',
        href: '/services/web-development',
      },
      {
        title: 'AI Agent Development',
        description: 'Conversational chatbots, Document AI, and predictive workflows.',
        href: '/services/ai-agent-development',
      },
    ],
    faqs: [
      {
        question: 'When should a business choose custom software over off-the-shelf tools?',
        answer:
          'Custom software is useful when your team relies on disconnected spreadsheets, faces recurring manual steps, or follows billing and approval rules that standard tools cannot model cleanly.',
        linkHref: '/products/pulse-core',
        linkLabel: 'See our Business Management System',
      },
      {
        question: 'What core capabilities are included in Thenam’s custom software service?',
        answer:
          'Our custom software practice covers internal business systems, CRM solutions, custom REST APIs, database modeling, and secure role-based access control.',
        linkHref: '/services',
        linkLabel: 'View all services',
      },
      {
        question: 'Can custom software connect with payment gateways or WhatsApp workflows?',
        answer:
          'Yes. We build custom API integrations including payment status hooks and automated WhatsApp or dashboard notifications as part of unified business systems.',
        linkHref: '/projects/business-automation',
        linkLabel: 'View Business Automation project',
      },
      {
        question: 'Can we request an NDA before sharing internal workflows?',
        answer:
          'Yes. Our Contact quote configurator includes an option to request a mutual Non-Disclosure Agreement (NDA) alongside your project requirements.',
        linkHref: '/contact',
        linkLabel: 'Request a custom software quote',
      },
    ],
  },

  'web-development': {
    slug: 'web-development',
    path: '/services/web-development',
    serviceType: 'Web & App Development',
    shortName: 'Web Development',
    primaryKeyword: 'web development company in Chennai',
    eyebrow: 'WEBSITES, PORTALS & D2C STOREFRONTS',
    titleTag: 'Web Development Company in Chennai | Thenam Solutions',
    metaDescription:
      'Web development company in Chennai building fast, responsive business websites, D2C e-commerce storefronts, and Next.js web applications.',
    keywords: [
      'web development company in Chennai',
      'Next.js web development Chennai',
      'D2C e-commerce website development Chennai',
      'business website development',
      'Thenam Software Solutions',
    ],
    ogImage: '/services/web-development.jpg',
    ogImageAlt: 'Web development company in Chennai building responsive websites and web applications',
    h1Start: 'Web development company in Chennai building',
    h1Cyan: 'fast, modern',
    h1Lime: 'web platforms.',
    heroIntro:
      'We design and engineer responsive business websites, high-conversion D2C e-commerce storefronts, and full-stack Next.js web applications built for clarity, search readiness, and real customer engagement.',
    overview: {
      eyebrow: 'WEB ENGINEERING',
      titleStart: 'Web experiences built for',
      titleCyan: 'speed, SEO',
      titleLime: '& conversion.',
      paragraphs: [
        'As a web development company in Chennai, Thenam crafts websites and web applications tailored for startups, retail brands, venue portals, and growing organizations.',
        'Every build focuses on clean TypeScript/Next.js architecture, mobile responsiveness across viewports, structured metadata, and practical integrations such as UPI/Razorpay checkout and WhatsApp order flows.',
      ],
      showcaseImage: '/services/web-development.jpg',
      showcaseAlt: 'Responsive desktop, tablet, and mobile web application showcase',
      highlightsTitle: 'Web deliverables',
      highlights: [
        'Corporate & Business Websites',
        'D2C E-Commerce Storefronts',
        'Full-Stack Next.js Web Applications',
        'Technical SEO & Responsive UI Systems',
      ],
    },
    capabilities: {
      eyebrow: 'CAPABILITIES',
      titleStart: 'Core web development',
      titleCyan: 'solutions',
      titleLime: 'we deliver.',
      subtitle:
        'From clean corporate sites to interactive booking portals and multi-category storefronts.',
      items: [
        {
          title: 'Business & Brand Websites',
          description:
            'Responsive company portals, editorial sites, and venue showcase websites engineered with clear typography and accessible mobile navigation.',
          points: [
            'Desktop, tablet, and mobile-first layouts',
            'Structured headings, metadata, and clean routing',
            'Contact quote configurators and lead capture forms',
          ],
        },
        {
          title: 'D2C E-Commerce Storefronts',
          description:
            'Modern online stores tailored for Indian D2C brands with smooth product discovery, variant handling, and integrated checkout.',
          points: [
            'UPI, PhonePe, Google Pay, and Razorpay checkout flows',
            'Pincode delivery checks and order tracking',
            'Visual merchandising and catalog filtering',
          ],
        },
        {
          title: 'Full-Stack Web Applications',
          description:
            'Interactive web apps backed by Next.js App Router, PostgreSQL databases, admin content dashboards, and secure authentication.',
          points: [
            'Custom admin CMS and media management',
            'Booking portals and customer dashboards',
            'API-driven dynamic pages and analytics',
          ],
        },
      ],
    },
    audiences: {
      eyebrow: 'WHO THIS IS FOR',
      titleStart: 'Designed for brands',
      titleCyan: 'launching and',
      titleLime: 'scaling online.',
      subtitle:
        'Structured packages ranging from starter business sites (from ₹1,999* listed on Contact) to full-stack web platforms.',
      groups: [
        {
          title: 'D2C & Retail Brands',
          description:
            'Fresh food, skincare, craft, and retail brands launching fast online storefronts with Indian payment support.',
        },
        {
          title: 'Startups & New Ventures',
          description:
            'Founders looking for an authoritative web presence, landing pages, or interactive web MVPs.',
        },
        {
          title: 'Venues, Hospitality & Media',
          description:
            'Organizations needing digital booking portals, editorial publication sites, and clean inquiry funnels.',
        },
      ],
    },
    process: {
      eyebrow: 'OUR APPROACH',
      titleStart: 'Structured steps from',
      titleCyan: 'design brief',
      titleLime: 'to launch.',
      subtitle:
        'Predictable milestones from visual structure through SEO verification and deployment.',
      steps: [
        {
          step: '01',
          title: 'Discovery & Architecture',
          description:
            'Align on page hierarchy, target customer journeys, CMS requirements, and domain routes.',
        },
        {
          step: '02',
          title: 'UX Systems & Prototyping',
          description:
            'Craft clean visual layouts, typography contrast, and interactive components across screen sizes.',
        },
        {
          step: '03',
          title: 'Full-Stack & AI Sprints',
          description:
            'Build responsive Next.js pages, database connections, checkout flows, and optional chatbot widgets.',
        },
        {
          step: '04',
          title: 'Launch, Security & Scale',
          description:
            'Complete technical SEO checks, metadata setup, mobile testing, and cloud deployment.',
        },
      ],
    },
    examples: {
      eyebrow: 'PORTFOLIO & PLATFORM EXAMPLES',
      titleStart: 'Live web projects &',
      titleCyan: 'storefront',
      titleLime: 'platforms.',
      subtitle:
        'Review actual websites, D2C storefronts, and web engines built by Thenam.',
      items: [
        {
          title: 'Swekas Luxe',
          category: 'D2C E-Commerce Case Study',
          description:
            'Next.js storefront and brand experience built for a luxury Ayurvedic skincare and haircare line.',
          href: '/projects/swekas-luxe',
          linkLabel: 'View Swekas Luxe Case Study',
        },
        {
          title: 'Magizh Mahal',
          category: 'Digital Booking Portal',
          description:
            'Wedding hall brand identity, digital presence, and booking portal engineered on Next.js & Cloud.',
          href: '/projects/magizh-mahal',
          linkLabel: 'View Magizh Mahal Project',
        },
        {
          title: 'Chennai Tales',
          category: 'Editorial Publication Website',
          description:
            'Digital publication brand and storytelling platform structured for clean readability.',
          href: '/projects/chennai-tales',
          linkLabel: 'View Chennai Tales Project',
        },
        {
          title: 'E-Commerce Platform (CommerceFlow)',
          category: 'Turnkey D2C Storefront Engine',
          description:
            'Turnkey Next.js storefront system supporting instant UPI/Razorpay checkout, pincode checks, and WhatsApp order updates.',
          href: '/products/commerceflow',
          linkLabel: 'Explore E-Commerce Platform',
        },
      ],
    },
    relatedServices: [
      {
        title: 'Custom Software Development',
        description: 'Bespoke CRM/ERP systems, internal tools, and custom APIs.',
        href: '/services/custom-software-development',
      },
      {
        title: 'Mobile App Development',
        description: 'iOS and Android mobile experiences connected to your web platform.',
        href: '/services/mobile-app-development',
      },
      {
        title: 'AI Agent Development',
        description: 'Conversational AI chatbots and smart customer support assistants.',
        href: '/services/ai-agent-development',
      },
    ],
    faqs: [
      {
        question: 'What kinds of websites does Thenam develop in Chennai?',
        answer:
          'We build corporate business websites, D2C e-commerce storefronts, booking and client portals, editorial platforms, and full-stack Next.js web applications.',
        linkHref: '/projects',
        linkLabel: 'Browse client web projects',
      },
      {
        question: 'Do your e-commerce websites support UPI and Razorpay?',
        answer:
          'Yes. Our D2C storefront architecture includes out-of-the-box support for UPI, Razorpay checkout flows, pincode checks, and automated WhatsApp order notifications.',
        linkHref: '/products/commerceflow',
        linkLabel: 'Explore E-Commerce Platform',
      },
      {
        question: 'Are starter packages available for small businesses?',
        answer:
          'Yes. Our Contact page includes starter website tiers starting from ₹1,999* alongside growth, scale, and custom application options depending on project scope.',
        linkHref: '/contact',
        linkLabel: 'See quote options on Contact',
      },
      {
        question: 'Will my website work cleanly on mobile phones and search engines?',
        answer:
          'All web builds prioritize responsive mobile-first layouts, clean semantic headings, structured metadata, and technical SEO readiness.',
        linkHref: '/services',
        linkLabel: 'View all services',
      },
    ],
  },

  'ai-agent-development': {
    slug: 'ai-agent-development',
    path: '/services/ai-agent-development',
    serviceType: 'Custom AI Agents & Machine Learning',
    shortName: 'AI Agent Development',
    primaryKeyword: 'AI agent development company in Chennai',
    eyebrow: 'CONVERSATIONAL AI, DOCUMENT AI & ANALYTICS',
    titleTag: 'AI Agent Development Company in Chennai | Thenam',
    metaDescription:
      'AI agent development company in Chennai creating custom AI chatbots, Tamil conversational assistants, Document AI, and predictive analytics tools.',
    keywords: [
      'AI agent development company in Chennai',
      'AI development company in Chennai',
      'AI chatbot development Chennai',
      'Tamil conversational AI assistant',
      'Document AI workflows',
    ],
    ogImage: '/services/ai-machine-learning.jpg',
    ogImageAlt: 'Custom AI agents and conversational AI development in Chennai by Thenam',
    h1Start: 'AI agent development company in Chennai building',
    h1Cyan: 'practical',
    h1Lime: 'intelligent tools.',
    heroIntro:
      'We build custom AI agents, multilingual chatbots, Document AI workflows, and predictive analytics tools that assist customers faster and simplify day-to-day operational decisions.',
    overview: {
      eyebrow: 'APPLIED ARTIFICIAL INTELLIGENCE',
      titleStart: 'Practical AI built for',
      titleCyan: 'real customer',
      titleLime: '& business use cases.',
      paragraphs: [
        'As an AI agent development company in Chennai, Thenam focuses on applied AI solutions that solve clear business needs—from answering regional-language inquiries on WhatsApp to extracting information from documents.',
        'Our engineering covers LLM and RAG integrations, conversational AI assistants supporting Tamil, Tanglish, and English, predictive analytics dashboards, and human-handoff support workflows.',
      ],
      showcaseImage: '/services/ai-machine-learning.jpg',
      showcaseAlt: 'Neural network visualization representing Custom AI Agents and machine learning',
      highlightsTitle: 'Established AI offerings',
      highlights: [
        'AI Chatbots & Conversational Assistants',
        'Tamil, Tanglish & English NLP Support',
        'Document AI & Data Extraction Workflows',
        'Predictive Analytics & Decision Tools',
      ],
    },
    audiences: {
      eyebrow: 'WHO THIS IS FOR',
      titleStart: 'Built for businesses',
      titleCyan: 'automating support',
      titleLime: '& insights.',
      subtitle:
        'Practical for service, retail, agriculture, and healthcare teams serving Tamil Nadu and Indian audiences.',
      groups: [
        {
          title: 'Customer-Facing Brands & Service Teams',
          description:
            'Businesses receiving frequent WhatsApp or web inquiries that benefit from instant multilingual replies and appointment booking.',
        },
        {
          title: 'Regional Businesses in Tamil Nadu',
          description:
            'Organizations serving Tamil and Tanglish speakers who need natural conversational support rather than generic English-only bots.',
        },
        {
          title: 'AgriTech & Data-Driven Operations',
          description:
            'Teams combining field data, documents, or visual inspection workflows with predictive intelligence.',
        },
      ],
    },
    process: {
      eyebrow: 'OUR APPROACH',
      titleStart: 'From focused workflow',
      titleCyan: 'to deployed',
      titleLime: 'AI assistant.',
      subtitle:
        'A structured engineering path centered on clear scope, data boundaries, and human oversight.',
      steps: [
        {
          step: '01',
          title: 'Discovery & Architecture',
          description:
            'Define exact AI use cases, supported channels (web/WhatsApp), knowledge sources, and human-handoff rules.',
        },
        {
          step: '02',
          title: 'UX Systems & Prototyping',
          description:
            'Design clear conversation flows, multilingual prompt handling, and user-friendly chat or dashboard interfaces.',
        },
        {
          step: '03',
          title: 'Full-Stack & AI Sprints',
          description:
            'Build FastAPI/Python AI pipelines, RAG indexing, WhatsApp Business API hooks, and CRM synchronization.',
        },
        {
          step: '04',
          title: 'Launch, Security & Scale',
          description:
            'Validate fallback behavior, access controls, production stability, and ongoing refinement.',
        },
      ],
    },
    examples: {
      eyebrow: 'PROPRIETARY AI PRODUCTS',
      titleStart: 'Real AI platforms',
      titleCyan: 'built by',
      titleLime: 'Thenam.',
      subtitle:
        'Explore the live AI products maintained in our Innovation Labs.',
      items: [
        {
          title: 'ZaraBot',
          category: 'Tamil-First Conversational AI Assistant',
          description:
            'Handles customer support, appointment booking, and lead qualification in Tamil, Tanglish, and English over WhatsApp, web chat, and voice.',
          href: '/products/zarabot',
          linkLabel: 'Explore ZaraBot AI',
        },
        {
          title: 'AgriSmart',
          category: 'AI-Powered AgriTech Platform',
          description:
            'Combines computer vision crop disease detection, soil telemetry, localized weather insights, and Tamil voice alerts for farmers and cooperatives.',
          href: '/products/agrismart',
          linkLabel: 'Explore AgriSmart',
        },
      ],
    },
    relatedServices: [
      {
        title: 'Business Automation',
        description: 'Streamline repetitive billing, notifications, and app workflows.',
        href: '/services/business-automation',
      },
      {
        title: 'Custom Software Development',
        description: 'Connect AI agents seamlessly with CRM, ERP, and custom APIs.',
        href: '/services/custom-software-development',
      },
      {
        title: 'Web Development',
        description: 'Deploy conversational widgets inside fast Next.js web applications.',
        href: '/services/web-development',
      },
    ],
    faqs: [
      {
        question: 'Can Thenam build Tamil and English AI chatbots for WhatsApp?',
        answer:
          'Yes. Our ZaraBot architecture is built for Tamil, Tanglish, and Indian English understanding with official WhatsApp Business API integration and human handoff.',
        linkHref: '/products/zarabot',
        linkLabel: 'Explore ZaraBot details',
      },
      {
        question: 'What AI capabilities does Thenam offer beyond chatbots?',
        answer:
          'In addition to conversational AI, our Custom AI Agents practice covers Document AI, RAG pipelines over business knowledge, predictive analytics, and computer vision workflows.',
        linkHref: '/services',
        linkLabel: 'View all services',
      },
      {
        question: 'Can AI agents integrate with existing CRM software?',
        answer:
          'Yes. AI assistants can qualify customer leads, look up order statuses, and sync records with custom CRM software or internal APIs.',
        linkHref: '/services/custom-software-development',
        linkLabel: 'Explore Custom Software Development',
      },
      {
        question: 'How do we discuss an AI pilot or project?',
        answer:
          'Share your target workflow, language needs, and channel preferences on our Contact page to schedule an engineering consultation.',
        linkHref: '/contact',
        linkLabel: 'Request an AI consultation',
      },
    ],
  },

  'mobile-app-development': {
    slug: 'mobile-app-development',
    path: '/services/mobile-app-development',
    serviceType: 'Mobile App Development',
    shortName: 'Mobile App Development',
    primaryKeyword: 'mobile app development company in Chennai',
    eyebrow: 'IOS & ANDROID APPLICATIONS',
    titleTag: 'Mobile App Development Company in Chennai | Thenam',
    metaDescription:
      'Mobile app development company in Chennai engineering iOS and Android applications with React Native, Flutter, secure authentication, and push alerts.',
    keywords: [
      'mobile app development company in Chennai',
      'iOS and Android app development Chennai',
      'React Native Flutter app development',
      'cross-platform mobile apps Chennai',
      'Thenam Software Solutions',
    ],
    ogImage: '/services/mobile-app-development.jpg',
    ogImageAlt: 'Mobile app development company in Chennai for iOS and Android applications',
    h1Start: 'Mobile app development company in Chennai crafting',
    h1Cyan: 'engaging iOS &',
    h1Lime: 'Android apps.',
    heroIntro:
      'We build cross-platform React Native and Flutter applications that connect customers, staff, and field teams on iOS and Android with smooth UX, push notifications, and secure authentication.',
    overview: {
      eyebrow: 'CROSS-PLATFORM MOBILE ENGINEERING',
      titleStart: 'Mobile experiences built to',
      titleCyan: 'connect users',
      titleLime: 'anywhere.',
      paragraphs: [
        'As a mobile app development company in Chennai, Thenam engineers mobile applications designed around everyday usability—fast loading, intuitive touch navigation, and reliable connectivity.',
        'Using cross-platform frameworks such as React Native and Flutter alongside secure backend APIs, we deliver cohesive experiences across both iOS and Android devices.',
      ],
      showcaseImage: '/services/mobile-app-development.jpg',
      showcaseAlt: 'Mobile application interface design and engineering showcase',
      highlightsTitle: 'Mobile capabilities',
      highlights: [
        'iOS & Android Cross-Platform Apps (React Native / Flutter)',
        'Real-Time Push Notifications & Alerts',
        'Secure User Authentication & Session Flows',
        'Connected Web & API Backend Sync',
      ],
    },
    capabilities: {
      eyebrow: 'CAPABILITIES',
      titleStart: 'Mobile application',
      titleCyan: 'features we',
      titleLime: 'engineer.',
      subtitle:
        'End-to-end app design, backend integration, and mobile-first user journeys.',
      items: [
        {
          title: 'Cross-Platform iOS & Android Apps',
          description:
            'Unified codebases built with React Native or Flutter so your business reaches both iOS and Android users efficiently without sacrificing responsiveness.',
          points: [
            'Consistent native-feel UI across iOS and Android',
            'Responsive layouts for diverse phone screen sizes',
            'Shared backend APIs with your web platform',
          ],
        },
        {
          title: 'Push Notifications & Customer Engagement',
          description:
            'Timely operational updates, order status alerts, appointment reminders, and regional-language notifications delivered directly to user devices.',
          points: [
            'Order and booking status push alerts',
            'Workflow and field advisory triggers',
            'Deep linking to relevant app screens',
          ],
        },
        {
          title: 'Secure Authentication & Data Sync',
          description:
            'Protected login flows, role-based user access, encrypted API communication, and reliable offline-friendly handling where needed.',
          points: [
            'OTP, email, and role-based user authentication',
            'Secure REST API and PostgreSQL synchronization',
            'Camera and device sensor integrations (where required)',
          ],
        },
      ],
    },
    audiences: {
      eyebrow: 'WHO THIS IS FOR',
      titleStart: 'Mobile solutions across',
      titleCyan: 'industries &',
      titleLime: 'teams.',
      subtitle:
        'Supporting startups, commerce brands, healthcare clinics, and field-connected organizations.',
      groups: [
        {
          title: 'D2C & Retail Brands',
          description:
            'Brands extending their online storefront experience with mobile loyalty, quick reordering, and push alerts.',
        },
        {
          title: 'Education, Healthcare & Booking Services',
          description:
            'Organizations simplifying student portals, clinic appointments, and customer schedules on mobile devices.',
        },
        {
          title: 'Field & AgriTech Operations',
          description:
            'Teams using smartphone cameras, telemetry views, or regional alerts in the field.',
        },
      ],
    },
    process: {
      eyebrow: 'OUR APPROACH',
      titleStart: 'How we build and',
      titleCyan: 'ship mobile',
      titleLime: 'applications.',
      subtitle:
        'Clear alignment across UI design, mobile sprints, API reliability, and rollout.',
      steps: [
        {
          step: '01',
          title: 'Discovery & Architecture',
          description:
            'Define mobile user personas, key offline/online journeys, authentication flows, and backend API design.',
        },
        {
          step: '02',
          title: 'UX Systems & Prototyping',
          description:
            'Design clean Figma prototypes and mobile navigation patterns optimized for one-handed usability.',
        },
        {
          step: '03',
          title: 'Full-Stack & AI Sprints',
          description:
            'Develop React Native or Flutter app screens, push notifications, backend endpoints, and AI features.',
        },
        {
          step: '04',
          title: 'Launch, Security & Scale',
          description:
            'Conduct device compatibility testing, security verification, release preparation, and post-launch support.',
        },
      ],
    },
    examples: {
      eyebrow: 'RELATED PLATFORMS & EXPERIENCES',
      titleStart: 'Connected mobile &',
      titleCyan: 'web work at',
      titleLime: 'Thenam.',
      subtitle:
        'See how our products and platforms serve mobile users every day.',
      items: [
        {
          title: 'AgriSmart',
          category: 'Smartphone-Enabled AgriTech Platform',
          description:
            'Uses smartphone camera crop health checks, offline-first capabilities, and regional Tamil voice alerts for field users.',
          href: '/products/agrismart',
          linkLabel: 'Explore AgriSmart',
        },
        {
          title: 'E-Commerce Platform',
          category: 'Mobile-First D2C Storefront Engine',
          description:
            'Engineered for smooth phone browsing, instant UPI/PhonePe/Google Pay checkout, and automated order updates.',
          href: '/products/commerceflow',
          linkLabel: 'Explore E-Commerce Platform',
        },
      ],
    },
    relatedServices: [
      {
        title: 'Web Development',
        description: 'Pair your mobile app with a unified Next.js web application or admin portal.',
        href: '/services/web-development',
      },
      {
        title: 'Custom Software Development',
        description: 'Build the custom APIs and CRM/ERP backend powering your mobile app.',
        href: '/services/custom-software-development',
      },
      {
        title: 'AI Agent Development',
        description: 'Add conversational AI support and smart alerts inside your app ecosystem.',
        href: '/services/ai-agent-development',
      },
    ],
    faqs: [
      {
        question: 'Which frameworks does Thenam use for mobile app development?',
        answer:
          'We develop cross-platform iOS and Android applications using React Native and Flutter, backed by modern TypeScript, Node.js, or Python APIs.',
        linkHref: '/contact',
        linkLabel: 'Discuss your mobile app idea',
      },
      {
        question: 'Can one mobile app connect to our website and CRM database?',
        answer:
          'Yes. Mobile apps can share the same backend APIs and PostgreSQL database used by your web storefront, client portal, or Business Management System.',
        linkHref: '/services/custom-software-development',
        linkLabel: 'See Custom Software & APIs',
      },
      {
        question: 'Do your mobile builds support push notifications and secure login?',
        answer:
          'Yes. Push notifications and secure role-based authentication are standard components of our Mobile App Development service.',
        linkHref: '/services',
        linkLabel: 'View all services',
      },
      {
        question: 'How do I get an estimate for an iOS and Android app?',
        answer:
          'Visit our Contact page to select Mobile Apps (iOS/Android), outline your core screens and features, and request a tailored project estimate.',
        linkHref: '/contact',
        linkLabel: 'Request a mobile app quote',
      },
    ],
  },

  'business-automation': {
    slug: 'business-automation',
    path: '/services/business-automation',
    serviceType: 'Business Automation & Workflow Integration',
    shortName: 'Business Automation',
    primaryKeyword: 'business process automation services in Chennai',
    eyebrow: 'WORKFLOW, BILLING & WHATSAPP AUTOMATION',
    titleTag: 'Business Process Automation Services Chennai | Thenam',
    metaDescription:
      'Business process automation services in Chennai connecting daily workflows, WhatsApp alerts, automated invoicing, CRM records, and operational reporting.',
    keywords: [
      'business process automation services in Chennai',
      'business automation solutions',
      'workflow automation',
      'WhatsApp business automation',
      'CRM and operational workflow automation',
      'custom business software',
    ],
    ogImage: '/services/business-automation.jpg',
    ogImageAlt: 'Business process automation services in Chennai by Thenam Software Solutions',
    h1Start: 'Business process automation services in Chennai built to',
    h1Cyan: 'eliminate',
    h1Lime: 'manual bottlenecks.',
    heroIntro:
      'We connect repetitive business tasks across WhatsApp updates, billing workflows, CRM records, and smart operational reporting so startups and SMEs work with fewer manual handoffs.',
    overview: {
      eyebrow: 'WORK SMARTER WITH AUTOMATION',
      titleStart: 'Streamline routine operations across',
      titleCyan: 'apps, billing',
      titleLime: '& messaging.',
      paragraphs: [
        'Growing startups and SMEs often lose hours moving customer inquiries, invoice updates, and order statuses manually between chat apps, spreadsheets, and accounting tools.',
        'Through practical business process automation services in Chennai, Thenam connects existing software tools, automates WhatsApp and payment workflows, and surfaces reliable operational reports inside unified dashboards.',
      ],
      showcaseImage: '/services/business-automation.jpg',
      showcaseAlt: 'Automated workflow diagrams and connected business operations dashboard',
      highlightsTitle: 'Documented automation focus',
      highlights: [
        'WhatsApp Automation & Order Alerts',
        'Payment & Invoicing Workflow Automation',
        'CRM Lead & App Synchronization',
        'Smart Operational Reports & Reminders',
      ],
    },
    capabilities: {
      eyebrow: 'AUTOMATION CAPABILITIES',
      titleStart: 'Workflows we help',
      titleCyan: 'automate',
      titleLime: 'end to end.',
      subtitle:
        'Practical workflow connections grounded in our existing CRM, storefront, and WhatsApp architectures.',
      items: [
        {
          title: 'WhatsApp & Customer Flow Automation',
          description:
            'Connect inquiry forms, order updates, and customer support journeys with WhatsApp Business API notifications and automated qualification.',
          points: [
            'WhatsApp Business API inquiry and order updates',
            'Automated lead qualification and appointment scheduling',
            'Direct CRM database record creation and status sync',
          ],
        },
        {
          title: 'Payment, Billing & Storefront Sync',
          description:
            'Reduce manual invoicing and order follow-ups by linking checkout flows, payment logging, and milestone reminders cleanly.',
          points: [
            'GST-ready automated invoice generation workflows',
            'Payment logging and client milestone deadline reminders',
            'Shipping label generation and WhatsApp tracking alerts',
          ],
        },
        {
          title: 'CRM Workflow Sync & Smart Reports',
          description:
            'Replace disconnected spreadsheets with synchronized task tracking, webhooks, and consolidated operational reporting dashboards.',
          points: [
            'Sync apps and REST APIs across internal modules',
            'Real-time executive KPI tracking and profit/loss views',
            'Audit-ready activity logging and team role governance',
          ],
        },
      ],
    },
    audiences: {
      eyebrow: 'WHO THIS IS FOR',
      titleStart: 'Practical automation for',
      titleCyan: 'startups &',
      titleLime: 'growing SMEs.',
      subtitle:
        'Built for teams looking to reduce repetitive manual entry without replacing every tool overnight.',
      groups: [
        {
          title: 'Service Businesses & Operations Teams',
          description:
            'Organizations managing client onboarding, recurring invoicing, task milestones, and status updates across staff roles.',
        },
        {
          title: 'D2C & Retail Storefronts',
          description:
            'Merchants automating checkout alerts, shipping tracking updates, and WhatsApp order communication.',
        },
        {
          title: 'Sales & Customer Support Desks',
          description:
            'Teams capturing inbound leads across web forms and chat channels into one synchronized CRM workflow.',
        },
      ],
    },
    process: {
      eyebrow: 'OUR APPROACH',
      titleStart: 'How we implement',
      titleCyan: 'workflow',
      titleLime: 'automation.',
      subtitle:
        'Following our structured four-step engineering workflow from bottleneck mapping to verified deployment.',
      steps: [
        {
          step: '01',
          title: 'Discovery & Architecture',
          description:
            'Identify repetitive manual steps, map connected apps or spreadsheets, and define exact automation triggers.',
        },
        {
          step: '02',
          title: 'UX Systems & Prototyping',
          description:
            'Design clean approval views, notification templates, and operational reporting screens for staff clarity.',
        },
        {
          step: '03',
          title: 'Full-Stack & AI Sprints',
          description:
            'Build custom API connectors, invoicing hooks, WhatsApp workflows, and CRM/ERP synchronization in focused sprints.',
        },
        {
          step: '04',
          title: 'Launch, Security & Scale',
          description:
            'Test failure recovery, access roles, and audit logs before rollout with ongoing support.',
        },
      ],
    },
    examples: {
      eyebrow: 'SUPPORTING WORK & PRODUCTS',
      titleStart: 'Automation in',
      titleCyan: 'shipped systems',
      titleLime: '& platforms.',
      subtitle:
        'Explore the existing portfolio build and software products that implement these automated workflows.',
      items: [
        {
          title: 'Business Automation Case Study',
          category: 'SaaS / Web App Portfolio',
          description:
            'Smart automation, custom CRM, and ERP workflows built for modern businesses using full-stack engineering and AI modules.',
          href: '/projects/business-automation',
          linkLabel: 'View Business Automation Project',
        },
        {
          title: 'Business Management System (Pulse Core)',
          category: 'Operations, CRM & Resource Cockpit',
          description:
            'Unifies KPI overviews, milestone deadline reminders, GST-ready automated invoicing, and payment logging in one platform.',
          href: '/products/pulse-core',
          linkLabel: 'Explore Business Management System',
        },
        {
          title: 'ZaraBot AI',
          category: 'WhatsApp & Conversational Automation',
          description:
            'Automates customer support replies, appointment scheduling, lead qualification, and CRM sync via WhatsApp Business API and web chat.',
          href: '/products/zarabot',
          linkLabel: 'Explore ZaraBot Automation',
        },
      ],
    },
    relatedServices: [
      {
        title: 'Custom Software Development',
        description: 'Build tailored business systems, CRM platforms, and custom APIs.',
        href: '/services/custom-software-development',
      },
      {
        title: 'AI Agent Development',
        description: 'Add conversational AI chatbots and Document AI to automated workflows.',
        href: '/services/ai-agent-development',
      },
      {
        title: 'Web Development',
        description: 'Integrate storefront orders and portals seamlessly into automated pipelines.',
        href: '/services/web-development',
      },
    ],
    faqs: [
      {
        question: 'Which manual processes can Thenam help automate first?',
        answer:
          'Common starting workflows include lead capture into CRM records, GST-ready invoice generation and payment logging, milestone reminders, and automated WhatsApp order or inquiry updates.',
        linkHref: '/projects/business-automation',
        linkLabel: 'See Business Automation project',
      },
      {
        question: 'Does Thenam support WhatsApp automation connected to CRM or store orders?',
        answer:
          'Yes. Our ZaraBot and E-Commerce Platform architectures include WhatsApp Business API workflows for customer inquiry handling, lead qualification CRM sync, and order tracking updates.',
        linkHref: '/products/zarabot',
        linkLabel: 'Inspect ZaraBot capabilities',
      },
      {
        question: 'Can you integrate existing tools instead of rebuilding everything?',
        answer:
          'Yes. Business Automation focuses on connecting your existing apps, databases, and APIs cleanly to remove manual data re-entry and fragmented spreadsheets.',
        linkHref: '/services/custom-software-development',
        linkLabel: 'Explore Custom Software & APIs',
      },
      {
        question: 'How do we scope a workflow automation project?',
        answer:
          'Select Business Automation on our Contact page and outline the manual steps and tools you want connected so our engineering team can prepare a scope estimate.',
        linkHref: '/contact',
        linkLabel: 'Request an automation quote',
      },
    ],
  },
}
