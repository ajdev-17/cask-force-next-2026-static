import frMessages from '@/messages/fr.json'
import enMessages from '@/messages/en.json'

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
      const slug = currentPath.split('/').pop()
      return `${mappedPath}/${slug}`
    }
    return mappedPath
  }

  // Si pas de correspondance trouvée, retourner la page d'accueil
  return '/'
}
