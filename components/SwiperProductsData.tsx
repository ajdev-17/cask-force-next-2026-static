import { SwiperProducts } from './SwiperProducts'
import { getLocale, getTranslations } from 'next-intl/server'
import { SectionTitle } from './ui/SectionTitle'
import { getProducts } from '@/lib/data'

export default async function SwiperProductsData(props: any) {
  const locale = await getLocale()
  const validLocale: 'fr' | 'en' =
    locale === 'fr' || locale === 'en' ? locale : 'fr'
  const currentSlug = props.currentSlug || null
  const t = await getTranslations('homePage')

  const products = getProducts(validLocale)
  const filteredProducts = products
    .filter(
      (product: any) => product.slugify !== undefined && product.slugify !== null,
    )
    .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  
  if (currentSlug) {
    const index = filteredProducts.findIndex((item: any) => item.slugify === currentSlug)
    if (index !== -1) {
      filteredProducts.splice(index, 1)
    }
  }

  if(filteredProducts.length == 0 || !filteredProducts ) {
    return null
  }

  return (
    <div>
      <div className=" container divide-y divide-cream border-t mt-20"></div>
    <div className="lg:py-20 py-10 container-sm ">
      <SectionTitle
        headTitle={t('products.headtitle')}
        title={t('products.title')}
        content={t('products.subtitle')}
        />
      {filteredProducts.length == 0 ? (
        <p className="text-15 text-center text-brown mt-10 lg:mt-20">{t('products.notFound')}</p>
      ) : (
        <SwiperProducts products={filteredProducts} />
      )}
    </div>
      </div>
  )
}
