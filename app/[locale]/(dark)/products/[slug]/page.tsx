import { PageParamsProps } from '@/next-types'
import { TabGroup, TabPanel, TabPanels } from '@headlessui/react'
import ImageGallery from '@/components/ImageGallery'
import { permanentRedirect } from 'next/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { CustomButton } from '@/components/ui/Button'
import SwiperProductsData from '@/components/SwiperProductsData'
import logoImage from '@/public/img/logo.png'
import { getProductBySlug, getProductSlugs, findProductSlugs } from '@/lib/data'
import { breadcrumbJsonLd, buildMetadata, Locale, pagePaths } from '@/lib/seo'
import JsonLd from '@/components/JsonLd'

export async function generateMetadata({ params }: PageParamsProps): Promise<Metadata> {
  const slug = (await params).slug
  const locale = (await getLocale()) as Locale
  const t = await getTranslations()

  const product = getProductBySlug(locale, slug)
  if (!product) return { title: t('seo.products.title') }

  return buildMetadata({
    locale,
    title: `${product.title} | Cask Force`,
    description: locale === 'fr'
      ? `${product.title} : ${product.content}. Disponible chez Cask Force à Cognac.`
      : `${product.title}: ${product.content}. Available from Cask Force in Cognac.`,
    paths: pagePaths('products', getProductSlugs(product.id)),
    image: product.media,
    type: 'website',
  })
}

const Page: React.FC<PageParamsProps> = async ({ params }) => {
  const slug = (await params).slug
  const locale = await getLocale()
  const validLocale: 'fr' | 'en' =
    locale === 'fr' || locale === 'en' ? locale : 'fr'

  const product = getProductBySlug(validLocale, slug)
  if (!product) {
    // Slug de l'autre langue → fiche traduite ; fiche supprimée (ex. occasion vendue) → liste
    const slugs = findProductSlugs(slug)
    const target = slugs?.[validLocale] ? pagePaths('products', slugs)[validLocale] : pagePaths('products')[validLocale]
    permanentRedirect(target!)
  }
  const tNav = await getTranslations('navigations')
  const breadcrumb = breadcrumbJsonLd([
    { name: tNav('home.label'), path: pagePaths('home')[validLocale]! },
    { name: tNav('products.label'), path: pagePaths('products')[validLocale]! },
    { name: product.title, path: pagePaths('products', getProductSlugs(product.id))[validLocale]! },
  ])

  const imagePrincipal: any = product?.media
  const imageSecondary: any = product?.media_secondary

  return (
    <div className="xl:pt-44 pt-[117px] ">
      <JsonLd data={breadcrumb} />
      <div className=" rounded container bg-wheat  px-4 lg:py-10 sm:px-6 md:max-w-7xl lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8 flex flex-col gap-10">
          {/* Image gallery */}
          <TabGroup className="flex flex-col-reverse md:order-1 order-2">
            <TabPanels className="aspect-h-1 aspect-w-1 w-full">
              <TabPanel className={'flex flex-col gap-2'}>
                <ImageGallery
                  images={[imagePrincipal, imageSecondary].filter((m) => m?.url)}
                  locale={validLocale}
                  primaryClassName="h-full max-h-[700px] w-full object-cover object-center sm:rounded"
                  secondaryClassName="w-full h-[300px] md:h-[100px] md:w-auto  object-cover object-center sm:rounded"
                />
              </TabPanel>
            </TabPanels>
          </TabGroup>
          {/* Product info */}
          <div className="mt-4 px-4 sm:mt-16 sm:px-0 md:mt-6">
            <h1 className="md:text-60 text-30 break-words font-bold tracking-tight text-secondary lg:pr-10">
              {product?.title}
            </h1>
            <div className="mt-3">
              <h2 className="sr-only">Product information</h2>
              {product?.price && (
                <p className="text-20 tracking-tight text-primary">
                  {locale === 'fr' ? 'Prix :' : 'Price'} {product?.price}€
                </p>
              )}
              {product?.quantity && (
                <p className="text-20 tracking-tight text-primary">
                  {locale === 'fr' ? 'Quantité :' : 'Quantity'} {product?.quantity}
                </p>
              )}
            </div>
            <section aria-labelledby="details-heading" className="mt-6">
              <h2 className="sr-only">Additional details</h2>
              <p className="text-black  leading-7">{product?.content}</p>
            </section>
            <div className="pt-6 flex items-center justify-start gap-4">
              <CustomButton
                href={`/contact?productTitle=${encodeURIComponent(product?.title)}`}
                title="Réserver"
              />
            </div>
          </div>
        </div>
      </div>
      <SwiperProductsData currentSlug={slug} />
    </div>
  )
}

export default Page
