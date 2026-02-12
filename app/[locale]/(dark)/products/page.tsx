import { getLocale, getTranslations } from 'next-intl/server'
import { v4 as uuidv4 } from 'uuid'
import { Metadata } from 'next'
import { ProductCard } from '@/components/ProductCard'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { getProducts } from '@/lib/data'

export async function generateMetadata(params: any): Promise<Metadata> {
  const t = await getTranslations()
  const locale = await getLocale()
  const localeCanonical = locale == 'fr' ? '' : '/' + locale
  return {
    title: t('seo.products.title'),
    description: t('seo.products.description'),
    openGraph: {
      title: t('seo.products.title'),
      description: t('seo.products.description'),
    },
    alternates: {
      canonical:
        process.env.NEXT_PUBLIC_SITE_URL + localeCanonical + t('navigations.products.href'),
      languages: {
        fr: '/fr',
        en: '/en',
      },
    },
  }
}
const Page = async () => {
  const t = await getTranslations('homePage')
  const locale = await getLocale()
  const validLocale: 'fr' | 'en' =
    locale === 'fr' || locale === 'en' ? locale : 'fr'

  const products = getProducts(validLocale)
  const filteredProducts = products.filter(
    (product: any) => product.slugify !== undefined && product.slugify !== null,
  )

  return (
    <div className="pt-44 pb-10 container">
      <SectionTitle
        headTitle={t('products.headtitle')}
        title={t('products.title')}
        content={t('products.subtitle')}
      />
      <div className=" lg:mt-20 mt-10 ">
        {filteredProducts.length == 0 ? (
          <p className="text-black">{t('products.notFound')}</p>
        ) : (
          <div className="grid grid-col-1 md:grid-cols-2 gap-6 ">
            {filteredProducts.map((item: any) => {
              return (
                <div key={uuidv4()}>
                  <ProductCard {...item} />
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default Page
