import Image from 'next/image'
import { SectionTitle } from './ui/SectionTitle'
import { SectionProps } from '@/next-types'

export const SectionImgText: React.FC<SectionProps> = ({
  imagePos,
  title,
  subtitle,
  content,
  img,
  anchor = '#',
  legend,
  titleAs,
}) => {
  return (
    <div id={anchor} className="container md:pt-20 pt-2 pb-10 grid lg:grid-cols-2 gap-10">
      <div className={`order-1 ${imagePos === 'left' ? 'lg:order-2' : ''}`}>
        <SectionTitle title={title} headTitle={subtitle} position="left" size={'text-30'} titleAs={titleAs} />
        <div className="text-15 pt-3 !leading-6" dangerouslySetInnerHTML={{ __html: content }} />
      </div>
      <div className="w-full grid order-1 place-content-center">
        <Image src={img.src} alt={img.alt} className={' max-h-[500px] rounded object-cover '} />
        <p className="pt-1 text-10">{legend}</p>
      </div>
    </div>
  )
}
