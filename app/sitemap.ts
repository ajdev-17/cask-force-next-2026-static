import { MetadataRoute } from 'next'
import { absoluteUrl, Locale, PageKey, pagePaths } from '@/lib/seo'
import { getProducts, getProductSlugs, getRealisations, getRealisationSlugs } from '@/lib/data'

const LOCALES: Locale[] = ['fr', 'en']

function entries(
  paths: Record<Locale, string | undefined>,
  options: Omit<MetadataRoute.Sitemap[number], 'url' | 'alternates'>,
): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {}
  for (const locale of LOCALES) {
    if (paths[locale]) languages[locale] = absoluteUrl(paths[locale]!)
  }
  return LOCALES.filter((locale) => paths[locale]).map((locale) => ({
    url: absoluteUrl(paths[locale]!),
    alternates: { languages },
    ...options,
  }))
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: { page: PageKey; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
    { page: 'home', priority: 1, changeFrequency: 'weekly' },
    { page: 'products', priority: 0.9, changeFrequency: 'weekly' },
    { page: 'realisations', priority: 0.9, changeFrequency: 'weekly' },
    { page: 'services', priority: 0.8, changeFrequency: 'monthly' },
    { page: 'teams', priority: 0.6, changeFrequency: 'monthly' },
    { page: 'contact', priority: 0.7, changeFrequency: 'yearly' },
    { page: 'mentions', priority: 0.1, changeFrequency: 'yearly' },
  ]

  const products = getProducts('fr').flatMap((product) =>
    entries(pagePaths('products', getProductSlugs(product.id)), {
      lastModified: new Date(product.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.8,
    }),
  )

  const realisations = getRealisations('fr').flatMap((realisation) =>
    entries(pagePaths('realisations', getRealisationSlugs(realisation.id)), {
      lastModified: new Date(realisation.updatedAt),
      changeFrequency: 'yearly',
      priority: 0.7,
    }),
  )

  return [
    ...staticPages.flatMap(({ page, priority, changeFrequency }) =>
      entries(pagePaths(page), { priority, changeFrequency }),
    ),
    ...products,
    ...realisations,
  ]
}
