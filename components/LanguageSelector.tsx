'use client'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import arrowDropDownWhite from '@/public/img/svg/arrow-drop-down-white.svg'
import arrowDropDown from '@/public/img/svg/arrow-drop-down.svg'
import Link from 'next/link'
import { usePathname } from '@/i18n/navigation'
import { getTranslatedPath, withLocalePrefix } from '@/helpers/helpers'

interface LanguageSelectorProps {
  style?: any
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ style }) => {
  const currentLocale = useLocale()
  const pathname = usePathname()

  const headerStyle = () => {
    switch (style) {
      case 'light':
        return 'text-white'
      case 'dark':
        return 'text-black'
      default:
        return 'text-black'
    }
  }

  const arrowDropDownSource = () => {
    switch (style) {
      case 'light':
        return arrowDropDownWhite
      case 'dark':
        return arrowDropDown
      default:
        return arrowDropDownWhite
    }
  }

  const locales = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' }
  ]

  return (
    <div className="relative group">
      <div
        className={`flex flex-row gap-2 items-center cursor-pointer group-hover:rounded-t px-3 py-4`}
      >
        <span className={`font-dm-sans-36 text-black mt-px text-lg ${headerStyle()} `}>
          {currentLocale.toUpperCase()}
        </span>
        <Image
          src={arrowDropDownSource()}
          alt="arrow icon"
          width={10}
          height={5}
          className="object-contain group-hover:hidden w-[10px] h-[5px]"
        />
        <Image
          src={arrowDropDownSource()}
          alt="arrow icon"
          width={10}
          height={5}
          className="object-contain hidden group-hover:block w-[10px] h-[5px]"
        />
      </div>
      <div
        className={`origin-top-right absolute w-full h-fit right-0 z-50 hidden group-hover:flex flex-col gap-2 transition-all duration-500 group-hover:rounded px-3 py-4 !bg-[#fff] shadow `}
      >
        {locales.map((locale) => {
          const isActive = locale.code.toUpperCase() === currentLocale.toUpperCase()
          const translatedPath = getTranslatedPath(
            pathname, 
            locale.code as 'fr' | 'en', 
            currentLocale as 'fr' | 'en'
          )
          
          return (
            <Link
              key={locale.code}
              href={withLocalePrefix(translatedPath, locale.code as 'fr' | 'en')}
              className={
                `cursor-pointer font-dm-sans-36 hover:font-semibold text-lg text-black block ` +
                (isActive ? ' text-primary' : '')
              }
            >
              {locale.label}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
