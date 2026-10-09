import { Metadata } from 'next'
import fr from '@/messages/fr.json'
import en from '@/messages/en.json'

export type Locale = 'fr' | 'en'
export type PageKey = keyof typeof fr.navigations

// Le domaine de production sert de valeur par défaut si la variable d'env n'est pas définie
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.caskforce.fr').replace(/\/$/, '')
export const SITE_NAME = 'Cask Force'
const DEFAULT_IMAGE = { url: '/img/hero_banner.jpeg', width: 1280, height: 851, alt: 'Cask Force' }

const navigations = { fr: fr.navigations, en: en.navigations }

// Le français est servi sans préfixe, l'anglais sous /en
export function localePath(locale: Locale, path: string) {
  if (locale === 'fr') return path
  return '/en' + (path === '/' ? '' : path)
}

export function absoluteUrl(path: string) {
  return SITE_URL + (path === '/' ? '' : path)
}

export function pagePaths(page: PageKey, slugs?: Record<Locale, string | undefined>) {
  const paths = {} as Record<Locale, string | undefined>
  for (const locale of ['fr', 'en'] as Locale[]) {
    const base = navigations[locale][page].href
    if (slugs && !slugs[locale]) continue
    paths[locale] = localePath(locale, slugs ? `${base}/${slugs[locale]}` : base)
  }
  return paths
}

interface BuildMetadataParams {
  locale: Locale
  title: string
  description: string
  paths: Record<Locale, string | undefined>
  image?: { url: string; width?: number | string | null; height?: number | string | null; alt?: string } | null
  type?: 'website' | 'article'
  noIndex?: boolean
}

export function buildMetadata({ locale, title, description, paths, image, type = 'website', noIndex }: BuildMetadataParams): Metadata {
  const languages: Record<string, string> = {}
  if (paths.fr) languages.fr = absoluteUrl(paths.fr)
  if (paths.en) languages.en = absoluteUrl(paths.en)
  if (paths.fr) languages['x-default'] = absoluteUrl(paths.fr)

  const canonical = absoluteUrl(paths[locale] || paths.fr || '/')
  const ogImage = image?.url
    ? { url: image.url, width: Number(image.width) || undefined, height: Number(image.height) || undefined, alt: image.alt || title }
    : DEFAULT_IMAGE

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      alternateLocale: locale === 'fr' ? 'en_US' : 'fr_FR',
      type,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  }
}

export function localBusinessJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: SITE_NAME,
    url: absoluteUrl(localePath(locale, '/')),
    logo: `${SITE_URL}/img/logo.png`,
    image: `${SITE_URL}${DEFAULT_IMAGE.url}`,
    description: (locale === 'fr' ? fr : en).seo.description,
    email: 'contact@caskforce.fr',
    telephone: '+33620455049',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '13 Rue Montesquieu',
      postalCode: '16100',
      addressLocality: 'Cognac',
      addressCountry: 'FR',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 45.6849021, longitude: -0.3316377 },
    areaServed: 'Worldwide',
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
