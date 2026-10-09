import mediaData from '@/bdd/media.json'
import productsData from '@/bdd/products.json'
import productsLocalesData from '@/bdd/products_locales.json'
import realisationsData from '@/bdd/realisations.json'
import realisationsLocalesData from '@/bdd/realisations_locales.json'

interface RawMedia {
  id: number
  url: string
  alt: string
  width: string | null
  height: string | null
  filename: string
}

function getMedia(id: number): RawMedia | undefined {
  return (mediaData as RawMedia[]).find((m) => m.id === id)
}

export function getProducts(locale: 'fr' | 'en') {
  return productsData
    .map((product) => {
      const localeData = (productsLocalesData as any[]).find(
        (l) => l._parent_id === product.id && l._locale === locale,
      )
      if (!localeData) return null

      const media = getMedia(product.media_id)
      const mediaSecondary = product.media_secondary_id
        ? getMedia(product.media_secondary_id)
        : null

      return {
        id: product.id,
        title: localeData.title,
        content: localeData.content,
        slugify: localeData.slugify,
        quantity: product.quantity,
        price: product.price,
        createdAt: product.created_at,
        updatedAt: product.updated_at,
        media: media
          ? { id: media.id, url: media.url, alt: media.alt, width: media.width, height: media.height, filename: media.filename }
          : { id: 0, url: '', alt: '', width: null, height: null, filename: '' },
        media_secondary: mediaSecondary
          ? { id: mediaSecondary.id, url: mediaSecondary.url, alt: mediaSecondary.alt, width: mediaSecondary.width, height: mediaSecondary.height, filename: mediaSecondary.filename }
          : null,
      }
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
}

export function getRealisations(locale: 'fr' | 'en') {
  return realisationsData
    .map((realisation) => {
      const localeData = (realisationsLocalesData as any[]).find(
        (l) => l._parent_id === realisation.id && l._locale === locale,
      )
      if (!localeData) return null

      const media = getMedia(realisation.media_id)
      const mediaSecondary = realisation.media_secondary_id
        ? getMedia(realisation.media_secondary_id)
        : null

      return {
        id: realisation.id,
        title: localeData.title,
        content: localeData.introduction,
        slugify: localeData.slugify,
        description: localeData.description,
        createdAt: realisation.created_at,
        updatedAt: realisation.updated_at,
        media: media
          ? { id: media.id, url: media.url, alt: media.alt, width: media.width, height: media.height, filename: media.filename }
          : { id: 0, url: '', alt: '', width: null, height: null, filename: '' },
        media_secondary: mediaSecondary
          ? { id: mediaSecondary.id, url: mediaSecondary.url, alt: mediaSecondary.alt, width: mediaSecondary.width, height: mediaSecondary.height, filename: mediaSecondary.filename }
          : null,
      }
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
}

export function getProductBySlug(locale: 'fr' | 'en', slug: string) {
  return getProducts(locale).find((p) => p.slugify === slug) || null
}

export function getRealisationBySlug(locale: 'fr' | 'en', slug: string) {
  return getRealisations(locale).find((r) => r.slugify === slug) || null
}

// Slug de chaque langue pour un même élément (pour hreflang et le sitemap)
function getSlugsByParentId(localesData: any[], parentId: number): Record<'fr' | 'en', string | undefined> {
  const find = (locale: 'fr' | 'en') =>
    localesData.find((l) => l._parent_id === parentId && l._locale === locale)?.slugify
  return { fr: find('fr'), en: find('en') }
}

export function getProductSlugs(id: number) {
  return getSlugsByParentId(productsLocalesData as any[], id)
}

export function getRealisationSlugs(id: number) {
  return getSlugsByParentId(realisationsLocalesData as any[], id)
}

// Retrouve les slugs FR/EN d'une fiche à partir d'un slug de n'importe quelle langue
function findSlugsBySlug(localesData: any[], slug: string) {
  const match = localesData.find((l) => l.slugify === slug)
  return match ? getSlugsByParentId(localesData, match._parent_id) : null
}

export function findProductSlugs(slug: string) {
  return findSlugsBySlug(productsLocalesData as any[], slug)
}

export function findRealisationSlugs(slug: string) {
  return findSlugsBySlug(realisationsLocalesData as any[], slug)
}
