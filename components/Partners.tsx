import Image from 'next/image'
import { SectionTitle } from './ui/SectionTitle'
import paillettes from '@/public/img/paillettes.png'
import { v4 as uuidv4 } from 'uuid'
import tonnellerie from '@/public/img/tonnellerie-du-pays-d-auge.jpeg'
import oreco from '@/public/img/oreco-logo.jpeg'
import { useTranslations } from 'next-intl'
import Link from 'next/link'

export default function Partners() {
  const partners = [
    {
      name: 'Oreco',
      imageUrl: oreco,
      href: 'https://www.oreco.fr/',
    },
    {
      name: 'Tonnelerie Desfrieches',
      imageUrl: tonnellerie,
      href: 'https://www.tonnellerie-desfrieches.com/',
    },
  ]
  const t = useTranslations('homePage')

  return (
    <div className="container relative">
      <div className="mx-auto lg:gap-20 gap-12 flex flex-col max-w-7xl md:px-6 px-0 lg:px-8">
        <SectionTitle
          headTitle={t('partner.headtitle')}
          title={t('partner.title')}
          content={t('partner.subtitle')}
          position="center"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 border-l border-t border-primary  z-10 relative">
          {partners.map((partner) => (
            <Link 
              href={partner.href}
              key={uuidv4()}
              className="flex flex-col gap-3 items-center justify-center bg-gray-300/5 p-8 sm:p-10 border-r border-b border-primary"
            >
              <Image
                alt={partner.name}
                src={partner.imageUrl}
                width={158}
                height={150}
                className="md:h-40 h-20 w-auto object-contain"
              />
              <p>{partner.name}</p>
            </Link>
          ))}
        </div>
        <Image
          src={paillettes}
          alt="partners"
          className="absolute  w-auto object-contain h-[600px] right-0 -top-40 lg:flex hidden -z-10"
        />
      </div>
    </div>
  )
}
