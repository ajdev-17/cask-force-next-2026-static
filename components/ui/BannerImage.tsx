import Image from "next/image";
import { CustomButton } from "./Button";
import { BannerImageProps } from "@/next-types";

export default function BannerImage(props: BannerImageProps) {
    const {image, title, subtitle, hrefBtn, titleBtn, rounded} = props

    return (

        <div className={" w-full lg:h-[630px] h-[400px]  overflow-hidden relative " + (rounded ? "rounded": "")}>
        {image && <Image
          src={image}
          alt="image barrel"
          className="w-full h-full object-cover absolute top-0 left-0"
          width={800}
          height={400}
          />}
        <div className="absolute inset-0 z-2 h-full w-full object-cover object-center bg-black/20"></div>
        <div className="flex flex-col z-10  relative justify-end h-full items-start md:p-10 p-4 pb-10 ">
          <p className="text-white !text-24">{title}</p>
          <p className="italic text-primary_light text-15 pb-2">{subtitle}</p>
          <CustomButton href={hrefBtn} title={titleBtn} />
        </div>
      </div>
    )
}