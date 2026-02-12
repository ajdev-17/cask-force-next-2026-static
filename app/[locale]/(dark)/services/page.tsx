import { SectionImgText } from '@/components/SectionImgText'
import Separator from '@/components/Separator'
import { getLocale, getTranslations } from 'next-intl/server'
import { Metadata } from 'next'

import img1 from '@/public/img/reparationTonneau.png'
import img2 from '@/public/img/vente.jpeg'
import img3 from '@/public/img/advice.png'
import img4 from '@/public/img/entretient.jpeg'

export async function generateMetadata(params: any): Promise<Metadata> {
  const t = await getTranslations()
  const locale = await getLocale()
  const localeCanonical = locale == 'fr' ? '' : '/' + locale

  return {
    title: t('seo.services.title'),
    description: t('seo.services.description'),
    openGraph: {
      title: t('seo.services.title'),
      description: t('seo.services.description'),
    },
    alternates: {
      canonical:
        process.env.NEXT_PUBLIC_SITE_URL + localeCanonical + t('navigations.services.href'),
      languages: {
        fr: '/fr',
        en: '/en',
      },
    },
  }
}

const Page = async () => {
  const t = await getTranslations('services')

  const services = {
    reparation: {
      title: t('fix.title'),
      subtitle: t('fix.subtitle'),
      content: t.raw('fix.content'),
      img: {
        src: img1,
        alt: 'Réparation de tonneaux',
      },
    },
    achat: {
      title: t('buy.title'),
      subtitle: t('buy.subtitle'),
      content: t('buy.content'),
      img: {
        src: img2,
        alt: 'Achat et revente de tonneaux',
      },
    },
    conseil: {
      title: t('advice.title'),
      subtitle: t('advice.subtitle'),
      content: t('advice.content'),
      img: {
        src: img3,
        alt: 'Conseils et expertise',
      },
    },
    entretien: {
      title: t('entretien.title'),
      subtitle: t('entretien.subtitle'),
      content: t.raw('entretien.content'),
      img: {
        src: img4,
        alt: 'Entretien',
      },
    },
  }

  return (
    <div className="pt-32">
      <div className="flex flex-col gap-10">
        <SectionImgText
          anchor="repair"
          imagePos={'left'}
          title={services.reparation.title}
          subtitle={services.reparation.subtitle}
          content={services.reparation.content}
          img={services.reparation.img}
        />
        <Separator />
        <SectionImgText
          anchor="buy"
          imagePos={'right'}
          title={services.achat.title}
          subtitle={services.achat.subtitle}
          content={services.achat.content}
          img={services.achat.img}
        />
        {/* <BannerImage
          image={backgroundBanner}
          title={t('banner.title')}
          subtitle={t('banner.subtitle')}
          hrefBtn="/teams"
          titleBtn={t('banner.btntitle')}
        /> */}

        <SectionImgText
          anchor="delivery"
          imagePos={'left'}
          title={services.conseil.title}
          subtitle={services.conseil.subtitle}
          content={services.conseil.content}
          img={services.conseil.img}
        />
        <Separator />

        <SectionImgText
          anchor="consulting"
          imagePos={'right'}
          title={services.entretien.title}
          subtitle={services.entretien.subtitle}
          content={services.entretien.content}
          img={services.entretien.img}
        />
      </div>
    </div>
  )
}
export default Page
