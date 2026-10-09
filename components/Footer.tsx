import Image from 'next/image'
import { PhoneIcon, MapPinIcon, EnvelopeIcon } from '@heroicons/react/24/outline'
import { Link } from '@/i18n/navigation'
import { v4 as uuidv4 } from 'uuid'
import SocialNetworks from './SocialNetworks'
import { useTranslations } from 'next-intl'

export const Footer = () => {
  const navItems = ['home', 'teams', 'services', 'realisations', 'products']

  const t = useTranslations()

  const titleComponent = (title: string) => {
    return (
      <h4 className="text-secondary md:text-left text-center lg:mx-0 mx-auto mb-4 text-20 border-b border-b-primary pb-4 w-fit">
        {title}
      </h4>
    )
  }

  return (
    <footer className="w-full bg-wheat py-14  relative overflow-hidden">
      <div className="bg-footer bg-cover opacity-5 w-full h-full absolute"></div>
      <div className=" grid lg:grid-cols-4 md:grid-cols-2 items-center container">
        <Image
          src="/img/logo-dark.png"
          alt="Cask Force"
          width={500}
          height={500}
          className="h-full max-h-[300px] lg:max-h-[500px] w-full object-contain"
        />
        <div className="grid lg:grid-cols-3 md:grid-cols-1 gap-10 w-full lg:col-span-3  col-span-1 relative z-10 justify-center">
          <div>
            {titleComponent('Contact')}
            <ul className="flex flex-col justify-center lg:items-start items-center gap-2">
              <li className="flex gap-5 items-start">
                <MapPinIcon width={28} color="#11313E" />
                <Link
                  href="https://www.google.fr/maps/place/13+Rue+Montesquieu,+16100+Cognac/@45.6849058,-0.334218,17z/data=!3m1!4b1!4m6!3m5!1s0x4800f365f0fb78cd:0xc85711473d743e53!8m2!3d45.6849021!4d-0.3316377!16s%2Fg%2F11cpq7x6yf?hl=fr&entry=ttu&g_ep=EgoyMDI0MTAxNi4wIKXMDSoASAFQAw%3D%3D"
                  className="text-brown"
                  target="_blank"
                >
                  13 Rue Montesquieu 16100 Cognac
                </Link>
              </li>
              <li className="flex gap-5 items-start">
                <EnvelopeIcon width={28} color="#11313E" />
                <Link href="mailto:contact@caskforce.fr" className="text-brown">
                  contact@caskforce.fr
                </Link>
              </li>
              <li className="flex gap-5 items-start">
                <PhoneIcon width={28} color="#11313E" />
                <Link href="tel:+0620455049" className="text-brown">
                  06 20 45 50 49
                </Link>
              </li>
            </ul>
          </div>
          <div>
            {titleComponent('Cask Force')}
            <ul className="flex flex-col gap-2 text-brown justify-center lg:items-start items-center ">
              {navItems.map((item) => (
                <Link key={uuidv4()} href={t(`navigations.${item}.href`)} className="z-10 relative">
                  {t(`navigations.${item}.label`)}
                </Link>
              ))}
              <Link key={uuidv4()} href={t('navigations.contact.href')} className="z-10 relative">
                {t('navigations.contact.label')}
              </Link>
              <Link key={uuidv4()} href={t('navigations.mentions.href')} className="z-10 relative">
                {t('navigations.mentions.label')}
              </Link>
            </ul>
          </div>
          <div className=" pr-0 flex flex-col items-center lg:items-start">
            {titleComponent(t('common.follow-us'))}
            <SocialNetworks />
          </div>
        </div>
      </div>
    </footer>
  )
}
