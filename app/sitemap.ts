import type { MetadataRoute } from 'next'
import { getAllProductsFromDb, getAllProjects } from '@/lib/db'
import { getPublishedInsights } from '@/lib/insights-data'
import { ALL_PROJECTS } from '@/lib/projects-data'
import { getDiscoveryOrigin, isPreviewDeployment } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (isPreviewDeployment()) {
    return []
  }

  const origin = getDiscoveryOrigin()
  if (!origin) {
    return []
  }

  const now = new Date()

  const staticRoutes: Array<{
    path: string
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
    priority: number
  }> = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/custom-software-development', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/web-development', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/ai-agent-development', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/mobile-app-development', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/business-automation', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/products', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/projects', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/insights', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/collaboration', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/careers', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/sitemap', changeFrequency: 'weekly', priority: 0.4 },
  ]

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${origin}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  try {
    const products = await getAllProductsFromDb(true)
    for (const product of products) {
      const updated = product.updated_at ? new Date(product.updated_at) : now
      entries.push({
        url: `${origin}/products/${encodeURIComponent(product.id)}`,
        lastModified: Number.isNaN(updated.getTime()) ? now : updated,
        changeFrequency: 'weekly',
        priority: 0.8,
      })
    }
  } catch (err) {
    console.error('Sitemap failed to load products:', err)
  }

  try {
    const projects = await getAllProjects(false)
    const projectList =
      projects.length > 0
        ? projects
        : ALL_PROJECTS.map((p) => ({ ...p, updatedAt: now.toISOString() }))
    for (const project of projectList) {
      const updated =
        'updatedAt' in project && project.updatedAt ? new Date(project.updatedAt) : now
      entries.push({
        url: `${origin}/projects/${encodeURIComponent(project.slug)}`,
        lastModified: Number.isNaN(updated.getTime()) ? now : updated,
        changeFrequency: 'monthly',
        priority: 0.8,
      })
    }
  } catch (err) {
    console.error('Sitemap failed to load projects:', err)
  }

  for (const article of getPublishedInsights()) {
    const updated = article.updatedAt ? new Date(article.updatedAt) : now
    entries.push({
      url: `${origin}/insights/${encodeURIComponent(article.slug)}`,
      lastModified: Number.isNaN(updated.getTime()) ? now : updated,
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  }

  return entries
}
