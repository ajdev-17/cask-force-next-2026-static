'use client'
import arrowRight from '@/public/img/svg/arrow-right.svg'
import arrowLeft from '@/public/img/svg/arrow-left.svg'
import { useCallback, useEffect, useRef, useState } from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react'
// import ProductCard
import { ProductCard } from './ProductCard'
// import required modules
import { Pagination } from 'swiper/modules'
// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'
import Image from 'next/image'
import { ProductCardProps } from '@/next-types'

export const SwiperProducts = ({ products }: { products: ProductCardProps[] }) => {
  const swiperRef = useRef<any>(null)
  const [showNavigation, setShowNavigation] = useState(false)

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
    <div>
      <Swiper
        modules={[Pagination]}
        slidesPerView={1}
        spaceBetween={30}
        pagination={{
          dynamicBullets: true,
        }}
        navigation={true}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
        }}
        className="mySwiper lg:mt-20 mt-10"
        ref={swiperRef}
        onSlideChange={updateNavigationVisibility}
      >
        {Array.isArray(products) &&
          products.map((item) => (
            <SwiperSlide key={item.id}>
              <ProductCard {...item} />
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
    </div>
  )
}
