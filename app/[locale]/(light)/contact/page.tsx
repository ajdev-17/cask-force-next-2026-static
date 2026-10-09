import ContactForm from '@/components/ContactForm'
import { SectionTitle } from '@/components/ui/SectionTitle'
import tonneauImg from '@/public/img/tonneau-contact.png'
import Image from 'next/image'
import { getLocale, getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { buildMetadata, Locale, pagePaths } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations()
  const locale = (await getLocale()) as Locale

  return buildMetadata({
    locale,
    title: t('seo.contact.title'),
    description: t('seo.contact.description'),
    paths: pagePaths('contact'),
  })
}
const ContactPage: React.FC = async () => {
  const t = await getTranslations()
  return (
    <div className="  ">
      <div className="w-full lg:h-[400px] h-[300px] relative">
        <Image src={tonneauImg} alt="" className="w-full h-full object-cover absolute " />
        <div className="md:pt-32 lg:pt-52 pt-32 relative z-10 container pb-10">
          <SectionTitle
            titleAs="h1"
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
