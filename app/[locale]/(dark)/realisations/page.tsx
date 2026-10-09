import RealisationsGrid from '@/components/RealisationsGrid'
import { getLocale, getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { buildMetadata, Locale, pagePaths } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations()
  const locale = (await getLocale()) as Locale

  return buildMetadata({
    locale,
    title: t('seo.realisations.title'),
    description: t('seo.realisations.description'),
    paths: pagePaths('realisations'),
  })
}

const Page = async () => {
  const t = await getTranslations('homePage')
  return (
    <div className="pt-[100px] container">
      <RealisationsGrid titleAs="h1" />
    </div>
  )
}

export default Page
