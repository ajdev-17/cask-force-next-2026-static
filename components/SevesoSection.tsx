import HistoryImg from '@/public/img/team-bg.png'
import Image from 'next/image'
import { CustomButton } from './ui/Button'
import { SectionTitle } from './ui/SectionTitle'
import { useTranslations } from 'next-intl'

export const SevesoSection: React.FC = () => {
  const t = useTranslations('homePage')
  return (
    <div className="grid container lg:grid-cols-1 gap-10 items-center ">
      <div>
        <SectionTitle
          title={t('seveso.title')}
          headTitle={t('seveso.headTitle')}
          position="center"
          style="white"
        />
       <div className="md:px-20">
       <p className="text-white text-base text-center mt-4 mb-8">
      {t.rich('seveso.description-1', {
        b: (chunks) => <strong className="font-bold">{chunks}</strong>,
      })}
    </p>
       <p className="text-white text-base text-center mt-4 mb-8">
      {t.rich('seveso.description-2', {
        b: (chunks) => <strong className="font-bold">{chunks}</strong>,
      })}
    </p>
       <p className="text-white text-base text-center mt-4 mb-8">
      {t.rich('seveso.description-3', {
        b: (chunks) => <strong className="font-bold">{chunks}</strong>,
      })}
    </p>
    </div>
      
      </div>
      {/* <div className="relative lg:-right-10  flex items-start justify-center">
        <Image
          src={HistoryImg}
          alt="L'équipe Cask Force à Cognac"
          className="md:h-[500px] h-full  object-contain w-[1000px]"
        />
      </div> */}
    </div>
  )
}
