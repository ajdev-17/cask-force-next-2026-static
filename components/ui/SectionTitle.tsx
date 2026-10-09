import { SectionTitleProps } from '@/next-types'

export const SectionTitle: React.FC<SectionTitleProps> = (params) => {
  const headTitle = params.headTitle
  const title = params.title
  const content = params.content
  const style = params.style || 'secondary'
  const position = params.position || 'center'
  const size = params.size || 'lg:text-60 md:text-40 text-30'
  const TitleTag = params.titleAs || 'h2'

  const titleClassName = () => {
    switch (style) {
      case 'primary':
        return 'text-primary'
      case 'secondary':
        return 'text-secondary'
      case 'white':
        return 'text-white'
      default:
        return 'text-primary'
    }
  }

  const headTitleClassName = () => {
    switch (style) {
      case 'primary':
        return 'text-secondary'
      case 'secondary':
        return 'text-primary'
      case 'white':
        return 'text-primary_light'
      default:
        return 'text-secondary'
    }
  }

  const positionClassName = () => {
    switch (position) {
      case 'left':
        return 'text-left items-start'
      case 'right':
        return 'text-right items-end'
      default:
        return 'text-center items-center'
    }
  }

  return (
    <div className={`flex flex-col gap-2 ${positionClassName()}`}>
      {headTitle && (
        <p className={`text-18 md:w-2/3 w-full italic font-regular font-spectra ${headTitleClassName()}`}>{headTitle}</p>
      )}
      <TitleTag className={`uppercase font-bold hyphens-auto w-full ${titleClassName()} ${size}`} >{title}</TitleTag>
      {content && <p className={`text-15 text-black/70 md:max-w-[50%] w-full `}>{content}</p>}
    </div>
  )
}
