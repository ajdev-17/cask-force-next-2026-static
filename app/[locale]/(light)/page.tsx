import backgroundBanner from '@/public/img/bg-1.png'
import { useTranslations } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { Herobanner } from '@/components/HeroBanner'
import { History } from '@/components/History'
import ServicesGrid from '@/components/ServicesGrid'
import BannerImage from '@/components/ui/BannerImage'
import SwiperProductsData from '@/components/SwiperProductsData'
import RealisationsGrid from '@/components/RealisationsGrid'
import Partners from '@/components/Partners'
import ContactHome from '@/components/ContactHome'
import Faq from '@/components/Faq'
import { SevesoSection } from '@/components/SevesoSection'

export async function generateMetadata(params: any): Promise<Metadata> {
  const t = await getTranslations()
  const locale = await getLocale()
  const localeCanonical = locale == 'fr' ? '' : '/' + locale

  return {
    title: t('seo.home.title'),
    description: t('seo.home.description'),
    openGraph: {
      title: t('seo.home.title'),
      description: t('seo.home.description'),
    },
    alternates: {
      canonical: process.env.NEXT_PUBLIC_SITE_URL + localeCanonical,
      languages: {
        fr: '/fr',
        en: '/en',
      },
    },
  }
}

const Page: React.FC = () => {
  const t = useTranslations('homePage')
  return (
    <div className="overflow-hidden ">
      <Herobanner />
      <div className="lg:pt-20 lg:pb-10 py-10 container">
        <History />
      </div>
      
      <div className="lg:pt-20 md:pt-10 px-5 container">
        <ServicesGrid />
        <BannerImage
          image={backgroundBanner}
          rounded
          title={t('banner.title')}
          subtitle={t('banner.subtitle')}
          hrefBtn="/contact"
          titleBtn={t('banner.contact')}
        />
      </div>

      <SwiperProductsData />

      {/* <div className="lg:py-20 md:py-10 container">
        <SwiperTestimonials />
      </div> */}

<div className="pb-10 py-10  bg-secondary">
        <SevesoSection />
      </div>

      <RealisationsGrid showButton showDivider/>
      <div className="lg:py-20 py-10">
        <Faq />
      </div>
      <div className="lg:py-20 py-10 relative ">{<Partners />}</div>
      <div className="lg:py-20 md:py-10 relative md:px-5 xl:px-20">{<ContactHome />}</div>
    </div>
  )
}

export default Page
