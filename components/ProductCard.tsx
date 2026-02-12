import Image from 'next/image'
import { ProductCardProps } from '@/next-types'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

export const ProductCard: React.FC<ProductCardProps> = (props) => {
  const title = props.title
  const t =  useTranslations()
  const img = props.media
  const slug = props.slugify
  const href = `${t("navigations.products.href")}/${slug}`
  const content = props.content

  if (!href) return null

  return (
    <Link href={href} className={'rounded '}>
      <div className=" rounded relative w-full">
        <Image
          className="w-full h-[400px] object-cover rounded"
          src={img.url}
          alt={img.alt}
          width={400}
          height={700}
        />
      </div>
      <div className="flex py-4 flex-col  gap-1 ">
        <h4 className="text-20 text-brown-dark-2 uppercase">{title}</h4>
        <div className="w-[100px] h-[1px] bg-primary my-2"></div>
        <p className="text-brown text-15 line-clamp-2 italic">{content}</p>
      </div>
    </Link>
  )
}
