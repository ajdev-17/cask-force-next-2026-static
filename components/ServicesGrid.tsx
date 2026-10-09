import { v4 as uuidv4 } from 'uuid'
// images
import tonneau from '@/public/img/tonneau_card_service.png'
import glasse from '@/public/img/glasse_card_service.png'
import box from '@/public/img/box_card_service.png'
import grape from '@/public/img/grape_card_service.png'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

const ServicesGrid = () => {
  const t = useTranslations('')
  const services = [
    {
      title: t('homePage.services.repair.title'),
      img: tonneau,
      href: t('homePage.services.repair.href') + '#repair',
    },
    {
      title: t('homePage.services.buySell.title'),
      img: glasse,
      href: t('homePage.services.buySell.href') + '#buy',
    },
    {
      title: t('homePage.services.delivery.title'),
      img: box,
      href: t('homePage.services.delivery.href') + '#delivery',
    },
    {
      title: t('homePage.services.consulting.title'),
      img: grape,
      href: t('homePage.services.consulting.href') + '#consulting',
    },
  ]

  return (
    <div className="grid gap-4 xl:grid-cols-4 lg:grid-cols-2 md:grid-cols-2 grid-cols-1 pb-11">
      {services.map((service) => (
        <Link
          key={uuidv4()}
          href={service.href}
          className={
            'w-full bg-wheat rounded items-center pl-6 py-2 gap-4 justify-between grid grid-cols-3'
          }
        >
          <div className={'col-span-2 h-full flex flex-col justify-center'}>
            <p className={'uppercase text-secondary !text-22 mb-2 hyphens-auto '}>{service.title}</p>
            <span className={'uppercase !text-primary text-18'}>{t('common.show-more')}</span>
          </div>
          <div className=" md:h-[180px] h-[160px] flex w-full justify-end  ">
            <Image className="w-full h-full object-contain" src={service.img} alt={service.title} />
          </div>
        </Link>
      ))}
    </div>
  )
}

export default ServicesGrid
