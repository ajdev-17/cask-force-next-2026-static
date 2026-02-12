import { v4 as uuidv4 } from 'uuid'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import crossIcon from '@/public/img/svg/cross-brown.svg'
import minusIcon from '@/public/img/svg/minus-brown.svg'
import Image from 'next/image'
import { SectionTitle } from './ui/SectionTitle'
import map from '@/public/img/map.png'
import { useTranslations } from 'next-intl'

export default function Faq() {
  const t = useTranslations('homePage')

  const faqs = [
    {
      question: t('faqs.1.question'),
      answer: t('faqs.1.answer'),
    },
    {
      question: t('faqs.2.question'),
      answer: t('faqs.2.answer'),
    },
  ]
  return (
    <div className="bg-wheat lg:py-10 py-10">
      <div className="container grid lg:grid-cols-2 grid-cols-1 gap-10 items-center ">
        <div>
          <SectionTitle title="FAQ" headTitle={t('faqs.headtitle')} position="left" />
          <dl className="lg:mt-14 mt-8 space-y-6 divide-y divide-brown-dark border border-brown-dark py-4">
            {faqs.map((faq) => (
              <Disclosure key={uuidv4()} as="div" className="pt-6 px-4">
                <dt>
                  <DisclosureButton className="group flex w-full items-start justify-between text-left text-gray-900">
                    <span className=" font-medium text-brown-dark-2 text-18">{faq.question}</span>
                    <span className="ml-6 flex h-7 items-center">
                      <div className="flex justify-center items-center rounded-full border border-brown p-2 h-10 w-10 group-data-[open]:hidden">
                        <Image src={crossIcon} width={20} height={20} alt="icone de fermeture" />
                      </div>
                      <div className="flex justify-center items-center rounded-full border border-brown p-2 h-10 w-10 [.group:not([data-open])_&]:hidden">
                        <Image src={minusIcon} width={20} height={20} alt="icone de fermeture" />
                      </div>
                    </span>
                  </DisclosureButton>
                </dt>
                <DisclosurePanel as="dd" className="mt-2 pr-12">
                  <p className="text-brown text-15">{faq.answer}</p>
                </DisclosurePanel>
              </Disclosure>
            ))}
          </dl>
        </div>
        <Image
          className="w-full h-full object-contain max-h-[400px]"
          src={map}
          alt="image mapmonde"
        />
      </div>
    </div>
  )
}
