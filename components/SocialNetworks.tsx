import Image from 'next/image'
import Link from 'next/link'
import x from '@/public/img/svg/x.svg'
import facebook from '@/public/img/svg/facebook.svg'
import instagram from '@/public/img/svg/instagram.svg'
import linkedin from '@/public/img/svg/linkedin.svg'
import youtube from '@/public/img/svg/youtube.svg'
import xWhite from '@/public/img/svg/x-white.svg'
import facebookWhite from '@/public/img/svg/facebook-white.svg'
import instagramWhite from '@/public/img/svg/instagram-white.svg'
import linkedinWhite from '@/public/img/svg/linkedin-white.svg'
import youtubeWhite from '@/public/img/svg/youtube-white.svg'

interface Props {
  lightMode?: boolean
}

export default function SocialNetworks(props: Props) {
  const lightMode = props.lightMode
  const socialNetworks = [
    // {
    //     title: "Twitter",
    //     link: "/",
    //     icon: lightMode ? xWhite : x
    // },
    // {
    //     title: "Instagram",
    //     link: "/",
    //     icon: lightMode ? instagramWhite : instagram
    // },
    // {
    //     title: "Youtube",
    //     link: "/",
    //     icon: lightMode ? youtubeWhite : youtube
    // },
    // {
    //     title: "Facebook",
    //     link: "/",
    //     icon: lightMode ? facebookWhite : facebook
    // },
    {
      title: 'LinkedIn',
      link: 'https://fr.linkedin.com/in/jean-baptiste-comoy-74034246',
      icon: lightMode ? "/img/svg/linkedin-white.svg" : "/img/svg/linkedin.svg",
    },
  ]

  return (
    <div className="flex flex-wrap gap-6 md:gap-8">
      {socialNetworks.map((item, index: number) => {
        const href = item.link || '#'
        return (
          <Link key={index} href={href} target="_blank">
            {item.icon && (
              <Image
                src={item.icon}
                alt={item.title}
                width={40}
                height={40}
                className={'h-[32px] w-[24px] object-contain'}
              />
            )}
          </Link>
        )
      })}
    </div>
  )
}
