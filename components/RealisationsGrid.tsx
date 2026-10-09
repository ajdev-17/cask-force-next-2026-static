import { CardRealisation } from './CardRealisation'
import { RealisationsGridProps } from '@/next-types'
import { CustomButton } from './ui/Button'
import { getLocale, getTranslations } from 'next-intl/server'
import { SectionTitle } from './ui/SectionTitle'
import { getRealisations } from '@/lib/data'

const RealisationsGrid: React.FC<RealisationsGridProps> = async (props) => {
  const locale = await getLocale()
  const showDivider = props?.showDivider || false
  const validLocale: 'fr' | 'en' =
    locale === 'fr' || locale === 'en' ? locale : 'fr'

  const realisations = getRealisations(validLocale)
  const filteredRealisations = realisations
    .filter(
      (product: any) => product.slugify !== undefined && product.slugify !== null,
    )
    .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const showButton = props?.showButton || false
  const t = await getTranslations('homePage')
  const tNav = await getTranslations('navigations')

  if(filteredRealisations.length == 0 || !filteredRealisations ) {
    return null
  }
  return (
    <div>
      {showDivider && <div className=" container divide-y divide-cream border-t "></div>}

    <div className="lg:py-20 py-10 container-sm">
      <SectionTitle
        position="center"
        titleAs={props?.titleAs}
        headTitle={t('realisations.headtitle')}
        title={t('realisations.title')}
        content={t('realisations.subtitle')}
      />
      {filteredRealisations.length == 0 ? (
        <p className="text-15 text-center text-brown mt-10 lg:mt-20">
          {t('realisations.notFound')}
        </p>
      ) : (
        <div className="grid  gap-6 md:grid-cols-2 grid-cols-1 mt-10 lg:mt-20">
          <div className="col-span-1 flex flex-col gap-10">
            {filteredRealisations
              .filter((_: any, index: number) => index % 2 === 0)
              .map((item: any) => (
                <CardRealisation key={item.id} {...item} />
              ))}
          </div>
          <div className="col-span-1 mt-10 flex flex-col gap-10">
            {filteredRealisations
              .filter((_: any, index: number) => index % 2 !== 0)
              .map((item: any) => (
                <CardRealisation key={item.id} {...item} />
              ))}
            {showButton && (
              <div className="lg:p-10 md:p-6 gap-4 flex flex-col">
                <h3
                  className={'lg:text-50 text-30 uppercase text-secondary font-bold font-spectra '}
                >
                  {t('realisations.find')}
                </h3>
                <p className={'text-15 text-brown'}>{t('realisations.description')}</p>
                <CustomButton href={tNav('realisations.href')} title={t('btn.more')} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
    </div>

  )
}

export default RealisationsGrid
