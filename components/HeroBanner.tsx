import Image from 'next/image'
import hero_banner from '@/public/img/hero_banner.jpeg'
import { CustomButton } from './ui/Button'
import { useTranslations } from 'next-intl'

export const Herobanner = () => {
  const t = useTranslations('homePage')
  const tNav = useTranslations('navigations')
  console.log('test', t('hero.description-1'))

  return (
    <div className="relative lg:pt-62.5 md:pt-[260px] pt-[180px] lg:pb-32 pb-20">
      <Image
        alt={t('hero.title')}
        loading="eager"
        src={hero_banner}
        priority
        className="absolute inset-0 z-2 h-full w-full object-cover"
        width={800}
        height={450}
      />

      <div className="absolute top-0 left-0 inset-0 z-10 h-full w-full bg-black/60"></div>

      <div className="xl:px-32 md:px-16 px-4 container flex flex-col lg:gap-8 gap-4 z-10 relative ">
        <div className="xl:w-3/4 w-full">
          <div className="drop-shadow-xl lg:text-20 text-15 text-primary_light pb-4">
            {t('hero.subtitle')}
          </div>
          <h1 className="drop-shadow-xl lg:text-50 md:text-24 text-18 font-bold font-spectra text-white  ">
            {t('hero.title')}
          </h1>
          {t('hero.description-1') !== '' && (
            <>
              <p className="drop-shadow-xl uppercase pt-8 font-bold lg:text-16 text-12 w-[87%] text-white">
                {t('hero.description-1')}
              </p>
              <p className="drop-shadow-xl pt-4 lg:text-16 text-12 w-[87%] text-white">
                {t('hero.description')}
              </p>
            </>
          )}
          <div className="pt-12">
            <CustomButton href={tNav('services.href')} title={t('hero.button')} />
          </div>
        </div>
      </div>
    </div>
  )
}
