'use client'
import Image from 'next/image'
import ContactForm from './ContactForm'
import backgroundContact from '@/public/img/bg-contact.png'
import { SectionTitle } from './ui/SectionTitle'
import { useTranslations } from 'next-intl'

export default function ContactHome() {
  const t = useTranslations('contact')
  return (
    <div className="relative flex justify-center ">
      <Image
        src={backgroundContact}
        alt="image barrel"
        className="w-full md:flex hidden h-[730px] rounded object-cover absolute  top-0 left-0"
      />
      <div className="lg:w-[50vw] md:mt-[200px] relative z-10 bg-wheat md:rounded flex-col md:p-14 p-4 justify-center items-center">
        <SectionTitle
          title={t('title')}
          headTitle={t('headtitle')}
          size="md:text-40 text-30"
          style="secondary"
        />
        <div className="mt-10">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
