export interface NavigationProps {
  style?: 'light' | 'dark'
  border?: boolean
  position?: 'absolute' | 'sticky' | 'relative'
}

export interface RealisationsGridProps {
  showDivider?: boolean
  showButton?: boolean
  titleAs?: 'h1' | 'h2'
}

export interface MediaItem {
  id: number
  url: string
  alt: string
  width: string | null
  height: string | null
  filename: string
}

export interface ProductCardProps {
  id: number
  title: string
  content: string
  slugify: string
  media: MediaItem
  media_secondary?: MediaItem | null
  quantity?: string
  price?: string | null
  createdAt?: string
}

export type RealisationItem = ProductCardProps

import type { StaticImageData } from 'next/image'

export interface BannerImageProps {
  image?: string | StaticImageData
  title?: string
  subtitle?: string
  hrefBtn?: string
  titleBtn?: string
  rounded?: boolean
}

export interface SectionProps {
  imagePos?: 'left' | 'right'
  title: string
  subtitle: string
  content: string
  img: { src: any; alt: string }
  anchor?: string
  legend?: string
  titleAs?: 'h1' | 'h2'
}

export interface ButtonProps {
  href?: string
  title?: string
  style?: 'primary' | 'secondary' | 'border'
  uppercase?: boolean
  target?: string
}

export interface SectionTitleProps {
  headTitle?: string
  title?: string
  content?: string
  style?: 'primary' | 'secondary' | 'white'
  position?: 'left' | 'right' | 'center'
  size?: string
  titleAs?: 'h1' | 'h2'
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description: string
  imageUrl: any
}

export interface InputProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  type?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
}

export interface PageParamsProps {
  params: Promise<{ slug: string }>
}
