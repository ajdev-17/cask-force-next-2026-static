'use client'
import arrowRight from '@/public/img/svg/arrow-right.svg'
import arrowLeft from '@/public/img/svg/arrow-left.svg'
import avisBottomImage from '@/public/img/avis-bottom.png'
import { TestimonialCard } from './TestimonialCard'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import { v4 as uuidv4 } from 'uuid'

import Image from 'next/image'
import { useTranslations } from 'next-intl'

export const SwiperTestimonials = () => {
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
  const t = useTranslations('homePage')

  const items = [
    {
      id: uuidv4(),
      name: t('testimonials.1.name'),
      date: t('testimonials.1.date'),
      content: t('testimonials.1.content'),
    },
    {
      id: uuidv4(),
      name: t('testimonials.2.name'),
      date: t('testimonials.2.date'),
      content: t('testimonials.2.content'),
    },
    {
      id: uuidv4(),
      name: t('testimonials.3.name'),
      date: t('testimonials.3.date'),
      content: t('testimonials.3.content'),
    },
  ]

  return (
    <div className="bg-wheat w-full relative md:py-10 md:px-10 p-6 rounded   overflow-hidden">
      <Swiper
        modules={[Pagination]}
        slidesPerView={1}
        spaceBetween={30}
        pagination={{
          dynamicBullets: true,
        }}
        className="mySwiper"
        ref={swiperRef}
        id="testimonialSwiper"
        onSlideChange={updateNavigationVisibility}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id}>
            <TestimonialCard {...item} />
          </SwiperSlide>
        ))}
        {showNavigation && (
          <div className="flex justify-center gap-24 mt-10 relative z-40">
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
      <Image
        src={avisBottomImage}
        alt="right arrow"
        className="absolute bottom-0 z-1 left-0 w-full object-contain"
      />
    </div>
  )
}
