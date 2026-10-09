'use client'
import Image from 'next/image'
import { useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { v4 as uuidv4 } from 'uuid'
// import Link from 'next/link'
import logoLight from '@/public/img/logo.png'
import logoDark from '@/public/img/logo-dark.png'
// import { Button } from './ui/Button'
import { NavigationProps } from '@/next-types'
import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import SocialNetworks from './SocialNetworks'
import { LanguageSelector } from './LanguageSelector'
import { LanguageSelectorMobile } from './LanguageSelectorMobile'

export const Navigation = (props: NavigationProps) => {
  const locale = useLocale()
  const t = useTranslations()
  const style = props.style || 'light'
  const border = props.border || false
  const position = props.position || 'absolute'
  const logo = style == 'light' ? logoLight : logoDark
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const styleClassName = () => {
    switch (style) {
      case 'light':
        return 'text-white'
      case 'dark':
        return 'text-black'
      default:
        return 'text-white'
    }
  }

  const positionClassName = () => {
    switch (position) {
      case 'absolute':
        return 'absolute left-0 inset-x-0 top-0 z-50'
      case 'sticky':
        return 'sticky top-0 z-50'
      case 'relative':
        return 'relative inset-x-0 top-0 z-50'
      default:
        return 'relative inset-x-0 top-0 z-50'
    }
  }

  const borderClassName = () => {
    switch (border) {
      case true:
        return 'border-b border-wheat'
      default:
        return ''
    }
  }
  const navItems = ['home', 'teams', 'services', 'realisations', 'products']

  return (
    <header className={styleClassName() + ' ' + positionClassName()}>
      <nav
        aria-label="Global"
        className={'flex items-center justify-between container gap-4 py-2 ' + borderClassName()}
      >
        <div className="flex lg:flex-1">
          <Link href="/">
            <span className="sr-only">Logo de Cask Force</span>
            <Image
              width={300}
              height={300}
              alt=""
              src={logo}
              className=" md:h-[100px] h-[90px] xl:h-[120px] w-auto object-contain"
            />
          </Link>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className={
              ' inline-flex items-center justify-center rounded-md  hover:text-primary focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary ' +
              (style == 'light' ? 'text-white' : 'text-secondary')
            }
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="h-8 w-8" />
          </button>
        </div>
        <div className="hidden items-center lg:flex lg:gap-x-6 md:gap-x-3 font-spectra ">
          {navItems.map((item) => {
            let pathnameSplitted = pathname.split('/')
            let removeSlash = t(`navigations.${item}.href`).replace('/', '')
            let isActive = false
            if (item === 'home') {
              isActive = pathname === '/' || pathname == '/en'
            } else {
              isActive = pathnameSplitted.includes(removeSlash)
            }

            return (
              <Link
                key={uuidv4()}
                href={item === 'home' ? '/' : t(`navigations.${item}.href`)}
                className={
                  'uppercase text-md font-medium leading-6  ' +
                  (isActive ? '!text-primary' : styleClassName())
                }
              >
                {t(`navigations.${item}.label`)}
              </Link>
            )
          })}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <Link
              href={t(`navigations.contact.href`)}
              className={
                'btn-custom text-md uppercase bg-primary hover:bg-primary_dark text-white hover:text-wheat'
              }
            >
              {t('navigations.contact.label')}
            </Link>
          </div>
          <LanguageSelector style={style} />
        </div>
      </nav>
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-white/10">
          <div className="flex items-center justify-between">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Cask Force</span>
              <Image width={100} height={100} alt="Cask Force" src={logoLight} className="h-full w-auto" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-400"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/25">
              <div className="space-y-2 py-6 flex flex-col">
                {navItems.map((item) => {
                   let pathnameSplitted = pathname.split('/')
                   let removeSlash = t(`navigations.${item}.href`).replace('/', '')
                    let isActive = false
                    if (item === 'home') {
                      isActive = pathname === '/' || pathname == '/en'
                    } else {
                      isActive = pathnameSplitted.includes(removeSlash)
                    }
                  return(

                    <Link
                    onClick={() => setMobileMenuOpen(false)}
                    key={uuidv4()}
                    href={item === 'home' ? '/' : t(`navigations.${item}.href`)}
                    className={("text-sm font-semibold leading-6 text-white ") +   (isActive ? '!text-primary' : styleClassName())}
                    >
                    {t(`navigations.${item}.label`)}
                  </Link>
                  )
                })
                }
                <Link
                onClick={() => setMobileMenuOpen(false)}
                  key={uuidv4()}
                  href={t('navigations.contact.href')}
                  className={"text-sm font-semibold leading-6 text-white " +   (pathname.includes(t('navigations.contact.href'))  ? '!text-primary' : styleClassName())}
                >
                  {t('navigations.contact.label')}
                </Link>
                <Link
                onClick={() => setMobileMenuOpen(false)}
                  key={uuidv4()}
                  href={t('navigations.mentions.href')}
                  className={"text-sm font-semibold leading-6 text-white " +     (pathname.includes(t('navigations.mentions.href'))? '!text-primary' : styleClassName())}
                >
                  {t('navigations.mentions.label')}
                </Link>
                <LanguageSelectorMobile style={'dark'} />
              </div>
              <div className="py-6">
                <Link
                  href={t(`navigations.contact.href`)}
                  className={
                    'btn-custom  bg-primary hover:bg-primary_dark text-white hover:text-wheat'
                  }
                >
                  {t('navigations.contact.label')}
                </Link>
              </div>
              <div className="py-6">
                <div className=" pr-0 flex flex-col items-start">
                  <h4 className="text-sm font-semibold leading-6 text-white">
                    {t('common.follow-us')}
                  </h4>
                  <SocialNetworks lightMode />
                </div>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}
