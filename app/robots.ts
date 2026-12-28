import type { MetadataRoute } from 'next'
import { getDiscoveryOrigin, isPreviewDeployment } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeployment()) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    }
  }

  const origin = getDiscoveryOrigin()

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
    ],
    ...(origin ? { sitemap: `${origin}/sitemap.xml` } : {}),
  }
}
