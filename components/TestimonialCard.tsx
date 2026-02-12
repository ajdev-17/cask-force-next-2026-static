import Image from 'next/image'
import QuoteImage from '@/public/img/quote.svg'
import avisBarrelImage from '@/public/img/avis-barrel.png'
import { useTranslations } from 'next-intl'

export const  TestimonialCard =  (props: any) => {
  const name = props.name
  const date = props.date
  const content = props.content
  const t =  useTranslations()

  return (
    <div className={'grid md:grid-cols-2 grid-cols-1 rounded overflow-hidden items-center'}>
      <div>
        <div>
          <div className="flex items-end gap-2">
            <Image
              className="w-[88px] h-auto object-contain rounded"
              width={100}
              height={100}
              src={QuoteImage}
              alt="image barrel"
            />
            <p className='text-30 text-secondary font-semibold'>{t("homePage.testimonials.title-carousel")}</p>
          </div>
          <p className="text-black text-15 pt-4 ">{content}</p>
        </div>
        <div className="pt-10">
          <span className="text-primary text-24 ">{name}</span>
          <h4 className="text-15 text-black italic pt-3">{date}</h4>
        </div>
      </div>
      <div className=" items-center  md:flex hidden justify-center">
        <Image
          className="h-full w-[500px] object-contain rounded-b-lg"
          width={500}
          height={500}
          src={avisBarrelImage}
          alt="image barrel"
        />
      </div>
    </div>
  )
}
