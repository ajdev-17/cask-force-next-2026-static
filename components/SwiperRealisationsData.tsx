import { getLocale, getTranslations } from 'next-intl/server'
import { SectionTitle } from './ui/SectionTitle'
import { SwiperRealisation } from './SwiperRealisation'
import { getRealisations } from '@/lib/data'

export default async function SwiperRealisationsData(props: any) {
  const locale = await getLocale()
  const validLocale: 'fr' | 'en' =
    locale === 'fr' || locale === 'en' ? locale : 'fr'
  const currentSlug = props.currentSlug || null
  const t = await getTranslations()

  const realisations = getRealisations(validLocale)
  const filteredProducts = realisations.filter(
    (product: any) => product.slugify !== undefined && product.slugify !== null,
  )
  if (currentSlug) {
    const index = filteredProducts.findIndex((item: any) => item.slugify === currentSlug)
    if (index !== -1) {
      filteredProducts.splice(index, 1)
    }
  }

  if(filteredProducts.length == 0){
    return null
  }
  return (

<div>
<div className=" container divide-y divide-cream border-t my-20"></div>
    <div className="lg:py-10 py-10 container-sm ">
      <SectionTitle
        headTitle={t('teams.sections.realisation.headtitle')}
        title={t('teams.sections.realisation.title')}
        content={t('teams.sections.realisation.subtitle')}
      />
      {filteredProducts.length == 0 ? (
        <p className="text-15 text-center text-brown mt-10 lg:mt-20">{t('homePage.realisations.notFound')}</p>
      ) : (
        <SwiperRealisation products={filteredProducts} />
      )}
    </div>
    </div>
  )
}
