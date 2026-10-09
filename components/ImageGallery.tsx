'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'
import { ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from '@heroicons/react/24/outline'

export interface GalleryImage {
  url: string
  alt: string
  width: string | number | null
  height: string | number | null
}

interface ImageGalleryProps {
  images: GalleryImage[]
  locale: string
  primaryClassName: string
  secondaryClassName: string
}

export default function ImageGallery({ images, locale, primaryClassName, secondaryClassName }: ImageGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const isFr = locale === 'fr'
  const count = images.length

  const previous = () => setOpenIndex((i) => (i === null ? i : (i - 1 + count) % count))
  const next = () => setOpenIndex((i) => (i === null ? i : (i + 1) % count))

  useEffect(() => {
    if (openIndex === null || count < 2) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') previous()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex, count])

  if (count === 0) return null
  const current = openIndex !== null ? images[openIndex] : null

  return (
    <>
      {images.map((image, index) => (
        <button
          key={image.url}
          type="button"
          onClick={() => setOpenIndex(index)}
          className="cursor-zoom-in text-left"
          aria-label={isFr ? `Agrandir l'image : ${image.alt}` : `Enlarge image: ${image.alt}`}
        >
          <Image
            alt={image.alt}
            src={image.url}
            className={index === 0 ? primaryClassName : secondaryClassName}
            width={Number(image.width) || 500}
            height={Number(image.height) || 500}
          />
        </button>
      ))}

      <Dialog open={openIndex !== null} onClose={() => setOpenIndex(null)} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/85" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel
            className="relative flex h-full w-full items-center justify-center"
            onClick={(e) => e.target === e.currentTarget && setOpenIndex(null)}
          >
            {current && (
              <Image
                key={current.url}
                alt={current.alt}
                src={current.url}
                width={Number(current.width) || 1200}
                height={Number(current.height) || 1200}
                className="max-h-[85vh] w-auto max-w-full rounded object-contain"
                sizes="100vw"
              />
            )}

            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              className="absolute right-0 top-0 rounded-full bg-black/50 p-2 text-white hover:bg-black/80"
              aria-label={isFr ? 'Fermer' : 'Close'}
            >
              <XMarkIcon className="size-7" />
            </button>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={previous}
                  className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/80"
                  aria-label={isFr ? 'Image précédente' : 'Previous image'}
                >
                  <ChevronLeftIcon className="size-8" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/80"
                  aria-label={isFr ? 'Image suivante' : 'Next image'}
                >
                  <ChevronRightIcon className="size-8" />
                </button>
                <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-sm text-white">
                  {openIndex! + 1} / {count}
                </p>
              </>
            )}
          </DialogPanel>
        </div>
      </Dialog>
    </>
  )
}
