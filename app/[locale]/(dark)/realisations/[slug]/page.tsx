import { SectionTitle } from '@/components/ui/SectionTitle'
import Image from 'next/image'
import { PageParamsProps } from '@/next-types'
import { notFound } from 'next/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import Link from 'next/link'
import logoImage from '@/public/img/logo.png'
import { Metadata } from 'next'
import SwiperRealisationsData from '@/components/SwiperRealisationsData'
import { getRealisationBySlug } from '@/lib/data'

export async function generateMetadata({ params }: any): Promise<Metadata> {
  const slug = (await params).slug
  const locale = await getLocale()
  const t = await getTranslations()
  const validLocale: 'fr' | 'en' =
    locale === 'fr' || locale === 'en' ? locale : 'fr'
  const localeCanonical = locale == 'fr' ? '' : '/' + locale

  const realisation = getRealisationBySlug(validLocale, slug)

  const title = realisation?.title || t('seo.home.title')
  const description = realisation?.content || t('seo.home.description')
  const featuredImage = realisation?.media?.url || ''
  return {
    title: title,
    description: description,
    openGraph: {
      title: title,
      description: description,
      ...(featuredImage ? { images: [{ url: featuredImage }] } : {}),
    },
    alternates: {
      canonical:
        process.env.NEXT_PUBLIC_SITE_URL +
        localeCanonical +
        t('navigations.realisations.href') +
        '/' +
        slug,
      languages: {
        fr: '/fr',
        en: '/en',
      },
    },
  }
}

const Page: React.FC<PageParamsProps> = async ({ params }) => {
  const slug = (await params).slug
  const locale = await getLocale()
  const validLocale: 'fr' | 'en' =
    locale === 'fr' || locale === 'en' ? locale : 'fr'
  const t = await getTranslations()

  const realisation = getRealisationBySlug(validLocale, slug)
  if (!realisation) return notFound()

  return (
    <div className="xl:pt-44   pt-[155px] relative isolate overflow-hidden py-24 container lg:overflow-visible lg:px-0 page">
      <div className="mx-auto  grid grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-10">
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="lg:max-w-lg">
              <SectionTitle
                title={realisation?.title}
                headTitle={new Date(realisation.createdAt).toLocaleDateString('fr-FR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
                size="lg:text-32 text-30"
                position="left"
              />
              <p className=" text-xl leading-8 text-gray-700">{realisation?.content}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 lg:sticky md:pr-10 pr-0 lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:overflow-hidden">
          {realisation?.media && realisation?.media?.url && (
            <Link href={realisation?.media.url} target="_blank">
              <Image
                alt={realisation.media.alt}
                src={realisation?.media.url}
                className="w-full max-h-[800px] rounded-xl bg-gray-900 shadow-xl ring-1 ring-gray-400/10  object-contain"
                width={Number(realisation?.media?.width) || 500}
                height={Number(realisation?.media?.height) || 500}
              />
            </Link>
          )}
          {realisation?.media_secondary && realisation?.media_secondary?.url && (
            <Link href={realisation?.media_secondary?.url} target="_blank">
              <Image
                alt={realisation?.media_secondary?.alt}
                src={realisation?.media_secondary?.url}
                className="w-full h-[300px] md:h-[100px] md:w-auto  object-cover rounded-xl bg-gray-900 shadow-xl ring-1 ring-gray-400/10 "
                width={Number(realisation?.media_secondary?.width) || 500}
                height={Number(realisation?.media_secondary?.height) || 500}
              />
            </Link>
          )}
        </div>
      </div>

      <SwiperRealisationsData currentSlug={slug} />
    </div>
  )
}
export default Page
