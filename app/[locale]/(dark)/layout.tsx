// import { getLocale, getTranslations } from 'next-intl/server'
// import { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'

// export async function generateMetadata(params: any): Promise<Metadata> {
//   const t = await getTranslations()
//   const locale = await getLocale()
//   const localeCanonical = locale == 'fr' ? '' : '/' + locale

//   return {
//     title: t('seo.title'),
//     description: t('seo.description'),
//     openGraph: {
//       title: t('seo.title'),
//       description: t('seo.description'),
//     },
//     alternates: {
//       canonical: process.env.NEXT_PUBLIC_SITE_URL + localeCanonical,
//       languages: {
//         fr: '/fr',
//         en: '/en',
//       },
//     },
//   }
// }
export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation style="dark" border />
      <main>{children}</main>
    </>
  )
}
