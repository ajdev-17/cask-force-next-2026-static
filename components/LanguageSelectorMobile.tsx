'use client'
import { useLocale } from 'next-intl'
import Link from 'next/link'
import { usePathname } from '@/i18n/navigation'
import { getTranslatedPath, withLocalePrefix } from '@/helpers/helpers'

interface LanguageSelectorMobileProps {
  style?: any
}

export const LanguageSelectorMobile: React.FC<LanguageSelectorMobileProps> = ({ style }) => {
  const currentLocale = useLocale()
  const pathname = usePathname()

  const headerStyle = () => {
    switch (style) {
      case 'light':
        return 'text-white'
      case 'dark':
        return 'text-white'
      default:
        return 'text-dark'
    }
  }

  const locales = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' }
  ]

  return (
    <div className={'flex justify-start gap-3 items-center'}>
      {locales.map((locale, index) => {
        const isActive = locale.code.toUpperCase() === currentLocale.toUpperCase()
        const translatedPath = getTranslatedPath(
          pathname,
          locale.code as 'fr' | 'en',
          currentLocale as 'fr' | 'en'
        )
        
        return (
          <>
            <Link
              key={locale.code}
              href={withLocalePrefix(translatedPath, locale.code as 'fr' | 'en')}
              className={
                `cursor-pointer font-dm-sans-36 hover:font-semibold text-lg ${headerStyle()}` +
                (isActive ? ' !text-primary' : '')
              }
            >
              {locale.label}
            </Link>
            {index !== locales.length - 1 && <span className="mx-1 text-white">|</span>}
          </>
        )
      })}
    </div>
  )
}
