import frMessages from '@/messages/fr.json'
import enMessages from '@/messages/en.json'
import productsLocales from '@/bdd/products_locales.json'
import realisationsLocales from '@/bdd/realisations_locales.json'

type Navigations = Record<string, { label: string; href: string }>

const frNavigations = frMessages.navigations as Navigations
const enNavigations = enMessages.navigations as Navigations

// Mapping des URLs publiques entre les locales
const pathMappings: { [key: string]: string } = {
  // Français vers Anglais
  '/nos-realisations': '/achievements',
  '/notre-equipe': '/teams', 
  '/nos-services': '/services',
  '/nos-occasions': '/products',
  '/mentions-legales': '/legal-notices',
  '/contact': '/contact',
  '/': '/',
  // Anglais vers Français
  '/achievements': '/nos-realisations',
  '/teams': '/notre-equipe',
  '/services': '/nos-services', 
  '/products': '/nos-occasions',
  '/legal-notices': '/mentions-legales',
}

/**
 * Trouve l'URL équivalente dans l'autre langue
 * @param currentPath - URL courante
 * @param targetLocale - Langue cible ('fr' ou 'en')
 * @param currentLocale - Langue courante ('fr' ou 'en') 
 */
export function getTranslatedPath(
  currentPath: string,
  targetLocale: 'fr' | 'en',
  currentLocale: 'fr' | 'en'
): string {
  // Si on reste dans la même langue, retourner le même chemin
  if (targetLocale === currentLocale) {
    return currentPath
  }

  // Nettoyer le chemin (enlever les segments dynamiques pour les pages de détail)
  const cleanPath = currentPath.includes('/nos-realisations/') 
    ? '/nos-realisations'
    : currentPath.includes('/achievements/')
    ? '/achievements'
    : currentPath.includes('/nos-occasions/')
    ? '/nos-occasions' 
    : currentPath.includes('/products/')
    ? '/products'
    : currentPath

  // Chercher la correspondance dans le mapping
  const mappedPath = pathMappings[cleanPath]
  
  if (mappedPath) {
    // Pour les pages de détail, conserver le slug
    if (currentPath !== cleanPath) {
      const slug = currentPath.split('/').pop() || ''
      const isProduct = cleanPath === '/nos-occasions' || cleanPath === '/products'
      const translatedSlug = translateSlug(isProduct ? productsLocales : realisationsLocales, slug, targetLocale)
      // Pas de traduction : on renvoie vers la liste plutôt que vers une URL inexistante
      return translatedSlug ? `${mappedPath}/${translatedSlug}` : mappedPath
    }
    return mappedPath
  }

  // Si pas de correspondance trouvée, retourner la page d'accueil
  return '/'
}

// Slug de la même fiche dans la langue cible (les slugs diffèrent entre FR et EN)
function translateSlug(
  localesData: { _parent_id: number; _locale: string; slugify: string }[],
  slug: string,
  targetLocale: 'fr' | 'en'
): string | undefined {
  const current = localesData.find((l) => l.slugify === slug)
  if (!current) return undefined
  return localesData.find((l) => l._parent_id === current._parent_id && l._locale === targetLocale)?.slugify
}

// URL finale (le français est sans préfixe) : évite de passer par une redirection /fr/...
export function withLocalePrefix(path: string, locale: 'fr' | 'en'): string {
  if (locale === 'fr') return path
  return '/en' + (path === '/' ? '' : path)
}
