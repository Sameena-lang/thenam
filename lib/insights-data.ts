export interface InsightSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  subSection?: {
    heading: string
    text: string
  }
}

export interface InsightArticle {
  slug: string
  status: 'published' | 'draft'
  category: string
  title: string
  seoTitle: string
  metaDescription: string
  primaryKeyword: string
  secondaryKeywords: string[]
  searchIntent: 'Informational' | 'Commercial' | 'Informational / Commercial'
  targetAudience: string
  author: string
  publishedAt: string
  updatedAt: string
  readingTime: string
  image: string
  imageAlt: string
  excerpt: string
  sections: InsightSection[]
  relatedServiceLinks: Array<{
    label: string
    description: string
    href: string
  }>
  relatedProductOrProjectLinks: Array<{
    label: string
    href: string
  }>
  supportsTarget: string
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'custom-software-vs-off-the-shelf-chennai-businesses',
    status: 'published',
    category: 'Software Strategy',
    title: 'Custom Software vs. Off-the-Shelf Software for Growing Businesses in Chennai',
    seoTitle: 'Custom Software vs Off-the-Shelf Software | Thenam',
    metaDescription:
      'A practical guide for Chennai startups and SMEs comparing off-the-shelf SaaS tools against custom business software, CRM/ERP workflows, and custom APIs.',
    primaryKeyword: 'custom software vs off the shelf software chennai',
    secondaryKeywords: [
      'custom business software for smes',
      'when to build custom crm software',
      'business workflow integration guide',
    ],
    searchIntent: 'Informational / Commercial',
    targetAudience: 'Founders, operations managers, and SMEs in Chennai evaluating software options',
    author: 'Thenam Software Solutions',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    readingTime: '4 min read',
    image: '/hero-bg.png',
    imageAlt: 'Thenam Software Solutions custom business software and dashboard interface',
    excerpt:
      'Understand when standard SaaS subscriptions are enough and when tailored business systems, role-based access, and custom APIs make more operational sense.',
    supportsTarget: '/services/custom-software-development & /products/pulse-core',
    sections: [
      {
        heading: 'Why Off-the-Shelf Software Works Well Early On',
        paragraphs: [
          'For early-stage teams in Chennai, ready-made tools for accounting, messaging, and basic task lists allow fast adoption with minimal setup overhead. When processes follow standard templates, paying for established SaaS tools is usually more practical than commissioning software from scratch.',
        ],
        bullets: [
          'Standard invoicing and simple contact lists match built-in defaults',
          'Small team size means fewer permission boundaries or custom approvals',
          'Immediate onboarding matters more than tailored automation',
        ],
      },
      {
        heading: 'Signs Your Team Has Outgrown Disconnected Tools',
        paragraphs: [
          'Operational friction typically appears as headcount, customer inquiries, or multi-step approvals increase. Staff begin copying order statuses manually between chat apps, spreadsheets, and billing software.',
        ],
        subSection: {
          heading: 'Practical Warning Signals to Check',
          text: 'If managers cannot see project milestones alongside billing records, or if data exists in separate silos without role-based governance, maintaining workaround spreadsheets quickly becomes error-prone.',
        },
      },
      {
        heading: 'What Custom Business Software Solves Cleanly',
        paragraphs: [
          'General guidance suggests considering custom software when your core operating workflow is what differentiates your service or when connecting separate platforms manually wastes staff hours. At Thenam Software Solutions, our Custom Software Development work focuses on unified internal systems, CRM solutions, and custom APIs modeled directly around how your business operates.',
        ],
        bullets: [
          'Unified CRM, milestone tracking, and GST-ready invoicing inside one cockpit (similar to our Business Management System)',
          'Encrypted role-based access control separating managers, staff, and finance views',
          'Custom APIs connecting payment status hooks and customer notifications automatically',
        ],
      },
      {
        heading: 'How to Decide Before Starting a Build',
        paragraphs: [
          'Before requesting engineering estimates, document your daily manual handoffs, list which existing tools must stay connected, and identify user roles. That clarity lets any engineering team recommend whether configuring an existing platform or commissioning a focused custom application fits best.',
        ],
      },
    ],
    relatedServiceLinks: [
      {
        label: 'Custom Software Development in Chennai',
        description: 'Review how Thenam architects business systems, CRM/ERP platforms, and custom APIs.',
        href: '/services/custom-software-development',
      },
      {
        label: 'Business Process Automation Services',
        description: 'Connect repetitive tasks across invoicing, CRM updates, and notifications.',
        href: '/services/business-automation',
      },
    ],
    relatedProductOrProjectLinks: [
      { label: 'Business Management System (Pulse Core)', href: '/products/pulse-core' },
      { label: 'Business Automation Case Study', href: '/projects/business-automation' },
    ],
  },

  {
    slug: 'whatsapp-business-automation-customer-operations',
    status: 'published',
    category: 'Workflow Automation',
    title: 'How WhatsApp Business Automation Connects Customer Inquiries & Operations',
    seoTitle: 'WhatsApp Business Automation for Operations | Thenam',
    metaDescription:
      'Learn how startups and SMEs connect WhatsApp Business API updates, lead capture, appointment prompts, and order tracking with internal CRM workflows.',
    primaryKeyword: 'whatsapp business automation for customer operations',
    secondaryKeywords: [
      'whatsapp order tracking workflow',
      'whatsapp business api crm sync',
      'automated customer inquiry workflows',
    ],
    searchIntent: 'Informational',
    targetAudience: 'D2C brands, clinics, local service desks, and retail operations teams',
    author: 'Thenam Software Solutions',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    readingTime: '4 min read',
    image: '/services/business-automation.jpg',
    imageAlt: 'Automated workflow diagram connecting WhatsApp customer notifications and CRM operations',
    excerpt:
      'Practical patterns for pairing WhatsApp Business API workflows with CRM lead sync, order status updates, and human handoff.',
    supportsTarget: '/services/business-automation & /products/zarabot',
    sections: [
      {
        heading: 'Where Manual WhatsApp Handling Breaks Down',
        paragraphs: [
          'Many retail stores, clinics, and service providers communicate with customers primarily on WhatsApp. When inquiries arrive across personal phones, messages get missed, appointment timings require repeated back-and-forth, and order statuses never sync back to internal records.',
        ],
      },
      {
        heading: 'Core Operational Workflows Suited for Automation',
        paragraphs: [
          'Rather than automating open-ended conversations all at once, businesses get reliable value by structuring high-frequency, predictable touchpoints first.',
        ],
        bullets: [
          'Inbound Inquiry Capture: Collect customer contact details and service interest cleanly before routing to CRM',
          'Appointment & Consultation Prompts: Guide users through available dates without manual back-and-forth messages',
          'D2C Order & Tracking Alerts: Dispatch confirmation and shipping tracking updates triggered by store status changes',
        ],
      },
      {
        heading: 'Keeping Human Handoff in the Loop',
        paragraphs: [
          'Effective business automation handles structured questions and routine status checks while keeping escalation fast for complex requests. In Thenam’s documented ZaraBot and E-Commerce Platform implementations, official WhatsApp Business API integration pairs automated lead qualification and tracking alerts with instant human handoff when staff attention is needed.',
        ],
      },
      {
        heading: 'Preparing Your Team for Workflow Automation',
        paragraphs: [
          'Start by auditing your ten most common customer questions and mapping where those inquiries should be logged—such as your CRM database or fulfillment sheet—so automation reinforces your real operational process.',
        ],
      },
    ],
    relatedServiceLinks: [
      {
        label: 'Business Process Automation Services in Chennai',
        description: 'See how Thenam connects WhatsApp flows, billing pipelines, and CRM tools.',
        href: '/services/business-automation',
      },
      {
        label: 'Web & D2C Development Services',
        description: 'Integrate storefront orders cleanly with customer notification triggers.',
        href: '/services/web-development',
      },
    ],
    relatedProductOrProjectLinks: [
      { label: 'ZaraBot Conversational AI', href: '/products/zarabot' },
      { label: 'E-Commerce Platform (CommerceFlow)', href: '/products/commerceflow' },
    ],
  },

  {
    slug: 'tamil-tanglish-ai-chatbots-customer-service',
    status: 'published',
    category: 'Applied AI',
    title: 'How Tamil and Tanglish AI Chatbots Support Regional Customer Service',
    seoTitle: 'Tamil & Tanglish AI Chatbots for Business | Thenam',
    metaDescription:
      'Discover how Tamil and Tanglish conversational AI assistants help local businesses answer customer questions, qualify leads, and book appointments naturally.',
    primaryKeyword: 'tamil and tanglish ai chatbots for customer service',
    secondaryKeywords: [
      'tamil conversational ai assistant',
      'multilingual customer support chatbot india',
      'ai chatbot human handoff workflow',
    ],
    searchIntent: 'Informational',
    targetAudience: 'Regional businesses, healthcare clinics, educators, and retail brands in Tamil Nadu',
    author: 'Thenam Software Solutions',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    readingTime: '4 min read',
    image: '/projects/featured-zarabot-hq.png',
    imageAlt: 'ZaraBot Tamil and English conversational AI assistant interface mockup',
    excerpt:
      'Why regional language nuance matters in conversational AI and how businesses structure multilingual web and WhatsApp assistants cleanly.',
    supportsTarget: '/services/ai-agent-development & /products/zarabot',
    sections: [
      {
        heading: 'The Gap in English-Only Customer Support Bots',
        paragraphs: [
          'Across Tamil Nadu and southern India, everyday customers rarely type in textbook English alone. Users naturally mix Tamil script, phonetic Tanglish, and Indian English phrasing when asking about store hours, product availability, or appointment slots.',
        ],
      },
      {
        heading: 'Key Elements of Practical Regional AI Design',
        paragraphs: [
          'Supporting regional languages reliably requires designing conversation paths around clear intent recognition, verified business answers, and safe escalation paths rather than generic unguided chat.',
        ],
        bullets: [
          'Multi-Format Understanding: Handle Tamil script, colloquial Tanglish, and Indian English naturally',
          'Knowledge Grounding: Answer strictly from verified service details, appointment rules, or order status APIs',
          'Seamless Escalation: Route nuanced or sensitive questions immediately to human support staff',
        ],
      },
      {
        heading: 'Real-World Application at Thenam Software Solutions',
        paragraphs: [
          'Our ZaraBot product focuses specifically on Tamil-first and English conversational support over WhatsApp, web chat, and voice telephony. Through our AI Agent Development practice, we also pair conversational assistants with Document AI and CRM synchronization tailored to each client’s workflows.',
        ],
      },
      {
        heading: 'Starting With a Focused Pilot Scope',
        paragraphs: [
          'For teams exploring conversational AI, beginning with a single well-defined flow—such as answering common FAQs or qualifying inbound leads—makes testing language accuracy and CRM integration straightforward before expanding further.',
        ],
      },
    ],
    relatedServiceLinks: [
      {
        label: 'AI Agent Development Company in Chennai',
        description: 'Explore custom AI chatbots, Document AI, and RAG workflows at Thenam.',
        href: '/services/ai-agent-development',
      },
      {
        label: 'Mobile App Development',
        description: 'Pair conversational support with mobile user experiences.',
        href: '/services/mobile-app-development',
      },
    ],
    relatedProductOrProjectLinks: [
      { label: 'ZaraBot Platform', href: '/products/zarabot' },
      { label: 'AgriSmart Tamil Voice Alerts', href: '/products/agrismart' },
    ],
  },

  // Planned Draft Articles (excluded from public listings, sitemap, and indexed search results until verified and completed)
  {
    slug: 'custom-software-development-cost-in-chennai',
    status: 'draft',
    category: 'Buyer Guide',
    title: 'How Much Does Custom Software Development Cost in Chennai?',
    seoTitle: 'Custom Software Development Cost in Chennai | Thenam',
    metaDescription: 'Editorial draft: scope drivers behind custom software budgets in Chennai.',
    primaryKeyword: 'how much does custom software development cost in chennai',
    secondaryKeywords: ['software development pricing factors', 'website starter tier chennai'],
    searchIntent: 'Informational / Commercial',
    targetAudience: 'Startups and SMEs scoping project budgets in Chennai',
    author: 'Thenam Software Solutions',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    readingTime: '5 min read',
    image: '/services/custom-software.jpg',
    imageAlt: 'Software scoping and estimation planning diagram',
    excerpt: 'Draft buyer guide covering scope drivers and tier considerations for software projects.',
    supportsTarget: '/contact & /services/custom-software-development',
    sections: [],
    relatedServiceLinks: [],
    relatedProductOrProjectLinks: [],
  },
  {
    slug: 'when-should-growing-business-invest-in-crm-erp',
    status: 'draft',
    category: 'Operations',
    title: 'When Should a Growing Business Invest in a CRM or ERP System?',
    seoTitle: 'When to Invest in a CRM or ERP System | Thenam',
    metaDescription: 'Editorial draft: readiness checklist for unified CRM and ERP operations software.',
    primaryKeyword: 'when should a growing business invest in a crm or erp',
    secondaryKeywords: ['crm erp readiness checklist', 'sme operations cockpit'],
    searchIntent: 'Informational',
    targetAudience: 'SME leadership replacing multi-spreadsheet workflows',
    author: 'Thenam Software Solutions',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    readingTime: '4 min read',
    image: '/projects/featured-bizmgmt-hq.png',
    imageAlt: 'Operations dashboard preview for CRM and ERP readiness',
    excerpt: 'Draft guide outlining operational triggers for unified CRM/ERP platforms.',
    supportsTarget: '/products/pulse-core & /projects/business-automation',
    sections: [],
    relatedServiceLinks: [],
    relatedProductOrProjectLinks: [],
  },
  {
    slug: 'what-to-consider-before-building-ecommerce-platform',
    status: 'draft',
    category: 'D2C Commerce',
    title: 'What to Consider Before Building a D2C E-Commerce Platform in India',
    seoTitle: 'D2C E-Commerce Platform Checklist India | Thenam',
    metaDescription: 'Editorial draft: checkout, pincode delivery, and order notification planning for D2C brands.',
    primaryKeyword: 'what to consider before building an ecommerce platform',
    secondaryKeywords: ['d2c ecommerce checklist india', 'upi razorpay checkout planning'],
    searchIntent: 'Informational',
    targetAudience: 'Indian D2C retail founders launching online stores',
    author: 'Thenam Software Solutions',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    readingTime: '4 min read',
    image: '/projects/featured-ecommerce-hq.png',
    imageAlt: 'D2C online storefront architecture preview',
    excerpt: 'Draft planning checklist covering payments, pincode rules, and storefront speed.',
    supportsTarget: '/services/web-development & /products/commerceflow',
    sections: [],
    relatedServiceLinks: [],
    relatedProductOrProjectLinks: [],
  },
]

export function getPublishedInsights(): InsightArticle[] {
  return INSIGHT_ARTICLES.filter((article) => article.status === 'published')
}

export function getPublishedInsightBySlug(slug: string): InsightArticle | null {
  return INSIGHT_ARTICLES.find(
    (article) => article.slug === slug && article.status === 'published'
  ) || null
}

export function getInsightBySlugIncludingDraft(slug: string): InsightArticle | null {
  return INSIGHT_ARTICLES.find((article) => article.slug === slug) || null
}
