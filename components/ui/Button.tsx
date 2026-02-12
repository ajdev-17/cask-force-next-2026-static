import { ButtonProps } from '@/next-types'
import { cn } from '@/utils/cn'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

export const CustomButton: React.FC<ButtonProps> = (params) => {
  const href = params.href
  const t = useTranslations()
  const style = params.style || 'primary'
  const title = params.title || t('common.show-more')
  const uppercase = params.uppercase || true
  const target = params.target

  const colorClassName = () => {
    switch (style) {
      case 'primary':
        return 'bg-primary hover:bg-primary_dark text-white hover:text-wheat'
      case 'secondary':
        return 'bg-secondary hover:bg-secondary_dark text-white hover:text-wheat'
      case 'border':
        return 'border-y !border-x-0 border-primary !bg-[#f2e3cd] !shadow-none !rounded-none  text-brown-dark-2 hover:text-primary'
      default:
        return 'bg-primary hover:bg-primary_dark text-white hover:text-wheat'
    }
  }

  if (!href) return null

  return (
    <Link
      href={href}
      target={target}
      className={'  ' + cn('btn-custom', colorClassName(), uppercase ? 'uppercase' : '')}
      rel="noopener noreferrer"
    >
      {title}
    </Link>
  )
}
