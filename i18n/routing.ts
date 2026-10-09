import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['fr', 'en'],

  // Used when no locale matches
  defaultLocale: 'fr',

  // French URLs without /fr prefix, only /en for English
  localePrefix: 'as-needed',

  // Pas de redirection automatique selon le navigateur ou le cookie : l'URL seule
  // détermine la langue (sinon un navigateur anglais sur /nos-occasions partait en 404)
  localeDetection: false
});