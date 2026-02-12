import { SectionImgText } from '@/components/SectionImgText'
import backgroundBanner from '@/public/img/bg-teams.png'
import Separator from '@/components/Separator'
import BannerImage from '@/components/ui/BannerImage'
import { getLocale, getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import img1 from '@/public/img/team-3.png'
import img2 from '@/public/img/team-4.jpg'
import { SevesoSection } from '@/components/SevesoSection'

export async function generateMetadata(params: any): Promise<Metadata> {
  const t = await getTranslations()
  const locale = await getLocale()
  const localeCanonical = locale == 'fr' ? '' : '/' + locale

  return {
    title: t('seo.teams.title'),
    description: t('seo.teams.description'),
    openGraph: {
      title: t('seo.teams.title'),
      description: t('seo.teams.description'),
    },
    alternates: {
      canonical: process.env.NEXT_PUBLIC_SITE_URL + localeCanonical + t('navigations.teams.href'),
      languages: {
        fr: '/fr',
        en: '/en',
      },
    },
  }
}

const Page = async () => {
  const t = await getTranslations('teams')

  const infos = {
    teams: {
      title: t('sections.team.title'),
      subtitle: '',
      content: t('sections.team.content'),
      img: {
        src: img1,
        alt: "l'équipe",
      },
    },
    restauration: {
      title: t('sections.restauration.title'),
      subtitle: t('sections.restauration.subtitle'),
      content: t.raw('sections.restauration.content'),
      img: {
        src: img2,
        alt: "l'équipe qui porte un tonneau",
      },
      legend: t('sections.restauration.legend'),
    },
  }

  return (
    <div className="pt-32">
      <div className="flex flex-col lg:gap-20 gap-10">
        <SectionImgText
          imagePos={'left'}
          title={infos.teams.title}
          subtitle={infos.teams.subtitle}
          content={infos.teams.content}
          img={infos.teams.img}
        />

<div className="pb-10 py-10  bg-secondary">
        <SevesoSection />
      </div>

        <SectionImgText
          imagePos={'right'}
          title={infos.restauration.title}
          subtitle={infos.restauration.subtitle}
          content={infos.restauration.content}
          img={infos.restauration.img}
          legend={infos.restauration.legend}
        />



        <BannerImage
          image={backgroundBanner}
          title={t('sections.banner.title')}
          subtitle={t('sections.banner.subtitle')}
          hrefBtn="/contact"
          titleBtn={t('sections.banner.contact')}
        />
      </div>
    </div>
  )
}
export default Page
