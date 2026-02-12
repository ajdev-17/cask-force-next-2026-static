import Image from 'next/image'
import { cn } from '@/utils/cn'
import avisBottomImage from '@/public/img/avis-bottom.png'
import { Link } from '@/i18n/navigation'
import { ProductCardProps } from '@/next-types'
import { useTranslations } from 'next-intl'

export const CardRealisation: React.FC<ProductCardProps> = (props) => {
  const title = props.title
  const t = useTranslations()
  const img = props.media
  const date = props.createdAt
  const slug = props.slugify
  const href = `${t('navigations.realisations.href')}/${slug}`

  return (
    <Link
      href={href}
      className={'w-full inline-block h-auto rounded border-brown overflow-hidden border'}
    >
      <div className=" w-full h-auto rounded ">
        <Image
          className="w-full h-[400px] object-cover  rounded-t-lg"
          src={img.url}
          alt={img.alt}
          width={Number(img.width) || 800}
          height={Number(img.height) || 600}
        />
      </div>
      <div className={'relative z-10 p-6 min-h-[130px] h-full '}>
        <p className={cn(' !text-brown text-15 italic mb-2 ')}>
          {date && new Date(date).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
        <h3 className={cn('uppercase !text-secondary text-20')}>{title}</h3>
        <Image
          className="w-full h-full absolute bottom-0 left-0 object-cover"
          src={avisBottomImage}
          alt="image barrel"
        />
      </div>
    </Link>
  )
}
