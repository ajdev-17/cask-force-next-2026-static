import RealisationsGrid from '@/components/RealisationsGrid'
import { getLocale, getTranslations } from 'next-intl/server'
import { Metadata } from 'next'

export async function generateMetadata(params: any): Promise<Metadata> {
  const t = await getTranslations()
  const locale = await getLocale()
  const localeCanonical = locale == 'fr' ? '' : '/' + locale

  return {
    title: t('seo.realisations.title'),
    description: t('seo.realisations.description'),
    openGraph: {
      title: t('seo.realisations.title'),
      description: t('seo.realisations.description'),
    },
    alternates: {
      canonical:
        process.env.NEXT_PUBLIC_SITE_URL + localeCanonical + t('navigations.realisations.href'),
      languages: {
        fr: '/fr',
        en: '/en',
      },
    },
  }
}

const Page = async () => {
  const t = await getTranslations('homePage')
  return (
    <div className="pt-[100px] container">
      <RealisationsGrid />
    </div>
  )
}

export default Page
