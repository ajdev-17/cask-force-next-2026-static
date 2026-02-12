import { PageParamsProps } from '@/next-types'
import { TabGroup, TabPanel, TabPanels } from '@headlessui/react'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { CustomButton } from '@/components/ui/Button'
import SwiperProductsData from '@/components/SwiperProductsData'
import logoImage from '@/public/img/logo.png'
import { getProductBySlug } from '@/lib/data'

export async function generateMetadata({ params }: any): Promise<Metadata> {
  const slug = (await params).slug
  const locale = await getLocale()
  const t = await getTranslations()
  const localeCanonical = locale == 'fr' ? '' : '/' + locale
  const validLocale: 'fr' | 'en' =
    locale === 'fr' || locale === 'en' ? locale : 'fr'

  const product = getProductBySlug(validLocale, slug)

  const featuredImage = product?.media?.url || ''
  const title = product?.title || t('seo.home.title')
  const description = product?.content || t('seo.home.description')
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
        t('navigations.products.href') +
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

  const product = getProductBySlug(validLocale, slug)
  if (!product) return notFound()

  const imagePrincipal: any = product?.media
  const imageSecondary: any = product?.media_secondary

  return (
    <div className="xl:pt-44 pt-[117px] ">
      <div className=" rounded container bg-wheat  px-4 lg:py-10 sm:px-6 md:max-w-7xl lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8 flex flex-col gap-10">
          {/* Image gallery */}
          <TabGroup className="flex flex-col-reverse md:order-1 order-2">
            <TabPanels className="aspect-h-1 aspect-w-1 w-full">
              <TabPanel className={'flex flex-col gap-2'}>
                {imagePrincipal && imagePrincipal?.url && (
                  <Image
                    width={Number(imagePrincipal?.width) || 800}
                    height={Number(imagePrincipal?.height) || 600}
                    alt={imagePrincipal?.alt}
                    src={imagePrincipal?.url}
                    className="h-full max-h-[700px] w-full object-cover object-center sm:rounded"
                  />
                )}

                {imageSecondary && imageSecondary?.url && (
                  <Link href={imageSecondary?.url} target="_blank">
                    <Image
                      width={Number(imageSecondary.width) || 800}
                      height={Number(imageSecondary.height) || 600}
                      alt={imageSecondary.alt}
                      src={imageSecondary.url}
                      className="w-full h-[300px] md:h-[100px] md:w-auto  object-cover object-center sm:rounded"
                    />
                  </Link>
                )}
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
