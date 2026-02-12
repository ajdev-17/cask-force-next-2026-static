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