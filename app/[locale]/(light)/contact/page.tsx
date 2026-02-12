import ContactForm from '@/components/ContactForm'
import { SectionTitle } from '@/components/ui/SectionTitle'
import tonneauImg from '@/public/img/tonneau-contact.png'
import Image from 'next/image'
import { getLocale, getTranslations } from 'next-intl/server'
import { Metadata } from 'next'

export async function generateMetadata(params: any): Promise<Metadata> {
  const t = await getTranslations()
  const locale = await getLocale()
  const localeCanonical = locale == 'fr' ? '' : '/' + locale

  return {
    title: t('seo.contact.title'),
    description: t('seo.contact.description'),
    openGraph: {
      title: t('seo.contact.title'),
      description: t('seo.contact.description'),
    },
    alternates: {
      canonical: process.env.NEXT_PUBLIC_SITE_URL + localeCanonical + t('navigations.contact.href'),
      languages: {
        fr: '/fr',
        en: '/en',
      },
    },
  }
}
const ContactPage: React.FC = async () => {
  const t = await getTranslations()
  return (
    <div className="  ">
      <div className="w-full lg:h-[400px] h-[300px] relative">
        <Image src={tonneauImg} alt="bois" className="w-full h-full object-cover absolute " />
        <div className="md:pt-32 lg:pt-52 pt-32 relative z-10 container pb-10">
          <SectionTitle
            title={t('contact.title')}
            style="white"
            headTitle={t('contact.headtitle')}
          />
        </div>
      </div>
      <div className="mt-16 container mb-10 ">
        <div className="w-fit mx-auto">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}

export default ContactPage
