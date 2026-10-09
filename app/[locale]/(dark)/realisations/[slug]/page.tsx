import { SectionTitle } from '@/components/ui/SectionTitle'
import ImageGallery from '@/components/ImageGallery'
import { PageParamsProps } from '@/next-types'
import { permanentRedirect } from 'next/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import logoImage from '@/public/img/logo.png'
import { Metadata } from 'next'
import SwiperRealisationsData from '@/components/SwiperRealisationsData'
import { getRealisationBySlug, getRealisationSlugs, findRealisationSlugs } from '@/lib/data'
import { breadcrumbJsonLd, buildMetadata, Locale, pagePaths } from '@/lib/seo'
import JsonLd from '@/components/JsonLd'

export async function generateMetadata({ params }: PageParamsProps): Promise<Metadata> {
  const slug = (await params).slug
  const locale = (await getLocale()) as Locale
  const t = await getTranslations()

  const realisation = getRealisationBySlug(locale, slug)
  if (!realisation) return { title: t('seo.realisations.title') }

  return buildMetadata({
    locale,
    title: `${realisation.title} | Cask Force`,
    description: realisation.content || t('seo.realisations.description'),
    paths: pagePaths('realisations', getRealisationSlugs(realisation.id)),
    image: realisation.media,
    type: 'article',
  })
}

const Page: React.FC<PageParamsProps> = async ({ params }) => {
  const slug = (await params).slug
  const locale = await getLocale()
  const validLocale: 'fr' | 'en' =
    locale === 'fr' || locale === 'en' ? locale : 'fr'
  const t = await getTranslations()

  const realisation = getRealisationBySlug(validLocale, slug)
  if (!realisation) {
    // Slug de l'autre langue → fiche traduite ; fiche supprimée (ex. occasion vendue) → liste
    const slugs = findRealisationSlugs(slug)
    const target = slugs?.[validLocale] ? pagePaths('realisations', slugs)[validLocale] : pagePaths('realisations')[validLocale]
    permanentRedirect(target!)
  }
  const tNav = await getTranslations('navigations')
  const breadcrumb = breadcrumbJsonLd([
    { name: tNav('home.label'), path: pagePaths('home')[validLocale]! },
    { name: tNav('realisations.label'), path: pagePaths('realisations')[validLocale]! },
    { name: realisation.title, path: pagePaths('realisations', getRealisationSlugs(realisation.id))[validLocale]! },
  ])

  return (
    <div className="xl:pt-44   pt-[155px] relative isolate overflow-hidden py-24 container lg:overflow-visible lg:px-0 page">
      <JsonLd data={breadcrumb} />
      <div className="mx-auto  grid grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-10">
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="lg:max-w-lg">
              <SectionTitle
                title={realisation?.title}
                titleAs="h1"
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
          <ImageGallery
            images={[realisation.media, realisation.media_secondary].filter(
              (m): m is NonNullable<typeof m> => !!m?.url,
            )}
            locale={validLocale}
            primaryClassName="w-full max-h-[800px] rounded-xl bg-gray-900 shadow-xl ring-1 ring-gray-400/10  object-contain"
            secondaryClassName="w-full h-[300px] md:h-[100px] md:w-auto  object-cover rounded-xl bg-gray-900 shadow-xl ring-1 ring-gray-400/10 "
          />
        </div>
      </div>

      <SwiperRealisationsData currentSlug={slug} />
    </div>
  )
}
export default Page
