import { ReactNode } from 'react'
import { Navigation } from '@/components/Navigation'

export default function ProductsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigation style="light" />
      <main>{children}</main>
    </>
  )
}
