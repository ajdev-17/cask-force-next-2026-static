import HistoryImg from '@/public/img/team-3.png'
import Image from 'next/image'
import { CustomButton } from './ui/Button'
import { SectionTitle } from './ui/SectionTitle'
import { useTranslations } from 'next-intl'
export const History: React.FC = () => {
  const t = useTranslations('homePage')
  const tNav = useTranslations('navigations')
  return (
    <div className="grid lg:grid-cols-2 gap-10 items-center ">
      <div>
        <SectionTitle
          title={t('history.title')}
          position="left"
          headTitle={t('history.subtitle')}
          style="secondary"
        />
        <p className="text-black text-base mt-4 mb-8">{t('history.description')}</p>
        <CustomButton href={tNav('teams.href')} />
      </div>
      <div className="relative lg:-right-10  flex items-start justify-center">
        <Image
          src={HistoryImg}
          alt="L'équipe Cask Force à Cognac"
          className="md:h-[500px] h-full  object-contain w-[1000px]"
        />
      </div>
    </div>
  )
}
