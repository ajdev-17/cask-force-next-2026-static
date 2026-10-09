import {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
 
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'tailwindui.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
    env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_MEASUREMENT_ID: process.env.NEXT_PUBLIC_MEASUREMENT_ID,
  },
  // Les routes techniques (/teams, /realisations…) répondent aussi en français :
  // on redirige vers l'URL officielle pour éviter les doublons dans Google
  async redirects() {
    const frDuplicates = [
      ['teams', 'notre-equipe'],
      ['services', 'nos-services'],
      ['realisations', 'nos-realisations'],
      ['products', 'nos-occasions'],
      ['mentions', 'mentions-legales'],
    ]
    return [
      ...frDuplicates.flatMap(([from, to]) => [
        { source: `/${from}`, destination: `/${to}`, permanent: true },
        { source: `/${from}/:slug`, destination: `/${to}/:slug`, permanent: true },
        { source: `/fr/${from}`, destination: `/${to}`, permanent: true },
        { source: `/fr/${from}/:slug`, destination: `/${to}/:slug`, permanent: true },
      ]),
      { source: '/en/realisations', destination: '/en/achievements', permanent: true },
      { source: '/en/realisations/:slug', destination: '/en/achievements/:slug', permanent: true },
      { source: '/en/mentions', destination: '/en/legal-notices', permanent: true },
      // Adresses fantômes créées par l'ancienne balise canonique "undefined/..."
      { source: '/undefined', destination: '/', permanent: true },
      { source: '/undefined/:path*', destination: '/:path*', permanent: true },
      // Le français est servi sans préfixe : /fr/... est une ancienne adresse
      { source: '/fr', destination: '/', permanent: true },
      { source: '/fr/:path*', destination: '/:path*', permanent: true },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/fr/notre-equipe',
        destination: '/fr/teams',
      },
      {
        source: '/fr/nos-services',
        destination: '/fr/services',
      },
      {
        source: '/fr/nos-realisations',
        destination: '/fr/realisations',
      },
      {
        source: '/fr/nos-realisations/:slug',
        destination: '/fr/realisations/:slug',
      },
      {
        source: '/fr/nos-occasions',
        destination: '/fr/products',
      },
      {
        source: '/fr/nos-occasions/:slug',
        destination: '/fr/products/:slug',
      },
      {
        source: '/fr/mentions-legales',
        destination: '/fr/mentions', // Utilise :locale comme paramètre dynamique
      },
      {
        source: '/en/legal-notices',
        destination: '/en/mentions',
      },
      {
        source: '/en/achievements',
        destination: '/en/realisations',
      },
      {
        source: '/en/achievements/:slug',
        destination: '/en/realisations/:slug',
      },
    ]
  },
};
 
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);