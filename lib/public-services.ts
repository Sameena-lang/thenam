import { db, ServiceItem } from '@/lib/db'

export interface PublicServiceItem {
  id: string
  title: string
  subtitle: string
  badge: string
  description: string
  color_class: string
  icon_name: string
  features: string[]
  sort_order: number
  is_active: number
  image_url: string | null
  image_alt: string | null
}

const DEFAULT_PUBLIC_SERVICES: PublicServiceItem[] = [
  {
    id: 'web-development',
    title: 'Web & App Development',
    subtitle: 'Modern websites that drive growth.',
    badge: '',
    description: 'Fast, responsive and SEO-friendly websites.',
    color_class: 'cyan',
    icon_name: 'Monitor',
    features: ['Business Websites', 'E-Commerce', 'Web Applications'],
    sort_order: 1,
    is_active: 1,
    image_url: '/services/media_1793177571454_be4ff352.jpg',
    image_alt: 'Web & App Development - Thenam Software Solutions',
  },
  {
    id: 'ai-machine-learning',
    title: 'Custom AI Agents',
    subtitle: 'Smarter solutions powered by AI.',
    badge: 'High Impact',
    description: 'Intelligent AI tools for smarter decisions.',
    color_class: 'green',
    icon_name: 'Cpu',
    features: ['AI Chatbots', 'Predictive Analytics', 'Document AI'],
    sort_order: 2,
    is_active: 1,
    image_url: '/services/ai-machine-learning.jpg',
    image_alt: 'Custom AI Agents - Thenam Software Solutions',
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    subtitle: 'Software built for your business.',
    badge: 'Enterprise Grade',
    description: 'Secure software that simplifies operations.',
    color_class: 'blue',
    icon_name: 'Code2',
    features: ['Business Systems', 'CRM Solutions', 'Custom APIs'],
    sort_order: 3,
    is_active: 1,
    image_url: '/services/custom-software.jpg',
    image_alt: 'Custom Software Development - Thenam Software Solutions',
  },
  {
    id: 'business-automation',
    title: 'Business Automation',
    subtitle: 'Work smarter with automation.',
    badge: 'Save 20+ hrs/wk',
    description: 'Automate tasks and streamline workflows.',
    color_class: 'lime',
    icon_name: 'Cog',
    features: ['WhatsApp Automation', 'Payment Automation', 'Smart Reports'],
    sort_order: 4,
    is_active: 1,
    image_url: '/services/media_1793177731362_e9e3a465.jpg',
    image_alt: 'Business Automation - Thenam Software Solutions',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile App Development',
    subtitle: 'Apps that connect and engage.',
    badge: 'iOS & Android',
    description: 'Seamless mobile experiences for iOS and Android.',
    color_class: 'cyan',
    icon_name: 'Smartphone',
    features: ['iOS & Android Apps', 'Push Notifications', 'Secure Authentication'],
    sort_order: 5,
    is_active: 1,
    image_url: '/services/media_1793177742676_42188474.jpg',
    image_alt: 'Mobile App Development - Thenam Software Solutions',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps Solutions',
    subtitle: 'Cloud solutions built to scale.',
    badge: '99.99% Uptime',
    description: 'Reliable and secure cloud infrastructure.',
    color_class: 'green',
    icon_name: 'Cloud',
    features: ['AWS & GCP', 'CI/CD Automation', 'Cloud Security'],
    sort_order: 6,
    is_active: 1,
    image_url: '/services/cloud-devops.png',
    image_alt: 'Cloud & DevOps Solutions - Thenam Software Solutions',
  },
]

export async function getPublicServices(): Promise<PublicServiceItem[]> {
  try {
    const rawServices = (await db
      .prepare('SELECT * FROM services WHERE is_active = 1 ORDER BY sort_order ASC, created_at ASC')
      .all() as unknown) as ServiceItem[]

    if (!rawServices || rawServices.length === 0) {
      return DEFAULT_PUBLIC_SERVICES
    }

    return rawServices.map((s) => {
      const fallback = DEFAULT_PUBLIC_SERVICES.find((d) => d.id === s.id)
      let parsedFeatures: string[] = []
      try {
        const parsed = JSON.parse(s.features)
        parsedFeatures = Array.isArray(parsed) ? parsed : []
      } catch {
        parsedFeatures = []
      }

      return {
        id: s.id,
        title: s.title,
        subtitle: s.subtitle || '',
        badge: s.badge || '',
        description: s.description || '',
        color_class: s.color_class || 'cyan',
        icon_name: s.icon_name || 'Monitor',
        features: parsedFeatures,
        sort_order: Number(s.sort_order) || 0,
        is_active: s.is_active,
        image_url: s.image_url || fallback?.image_url || null,
        image_alt: s.image_alt || fallback?.image_alt || `${s.title} - Thenam Software Solutions`,
      }
    })
  } catch (err) {
    console.error('Failed to get public services from database, using defaults:', err)
    return DEFAULT_PUBLIC_SERVICES
  }
}

