'use client'
import arrowRight from '@/public/img/svg/arrow-right.svg'
import arrowLeft from '@/public/img/svg/arrow-left.svg'
import { useCallback, useEffect, useRef, useState } from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react'
// import required modules
import { Pagination } from 'swiper/modules'
// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'
import Image from 'next/image'
import { CardRealisation } from './CardRealisation'
import { useTranslations } from 'next-intl'
import { RealisationItem } from '@/next-types'

export const SwiperRealisation = ({ products }: { products: RealisationItem[] }) => {
  const swiperRef = useRef<any>(null)
  const t = useTranslations()
  const [showNavigation, setShowNavigation] = useState(false)
  const [realisations, setRealisations] = useState([]) // Ajoutez l'état pour les données
  const [loading, setLoading] = useState(true) // Pour gérer l'état de chargement

  const updateNavigationVisibility = useCallback(() => {
    if (swiperRef.current) {
      const bulletsLength = swiperRef.current.swiper.pagination.bullets?.length || 0
      setShowNavigation(bulletsLength > 1)
    }
  }, [])

  useEffect(() => {
    updateNavigationVisibility()

    const handleResize = () => {
      updateNavigationVisibility()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [updateNavigationVisibility])

  const handlePrev = useCallback(() => {
    if (!swiperRef.current) return
    swiperRef.current.swiper.slidePrev()
  }, [])

  const handleNext = useCallback(() => {
    if (!swiperRef.current) return
    swiperRef.current.swiper.slideNext()
  }, [])

  return (
    <Swiper
      modules={[Pagination]}
      slidesPerView={1}
      breakpoints={{
        900: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        1440: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      }}
      spaceBetween={30}
      pagination={{
        dynamicBullets: true,
      }}
      className="mySwiper lg:mt-20 mt-10"
      ref={swiperRef}
      onSlideChange={updateNavigationVisibility}
    >
      {Array.isArray(products) &&
        products.map((item: any) => (
          <SwiperSlide key={item.id}>
            <CardRealisation {...item} />
          </SwiperSlide>
        ))}

      {showNavigation && (
        <div className="flex justify-center gap-24 mt-10">
          <button
            className="next-arrow flex justify-center items-center w-8 h-8 !text-primary_dark border-2 border-primary_dark rounded-full z-10"
            onClick={handlePrev}
          >
            <Image src={arrowLeft} alt="left arrow" width={9} />
          </button>
          <button
            className="prev-arrow flex justify-center items-center w-8 h-8 !text-primary_dark border-2 border-primary_dark rounded-full z-10"
            onClick={handleNext}
          >
            <Image src={arrowRight} alt="right arrow" width={9} />
          </button>
        </div>
      )}
    </Swiper>
  )
}
