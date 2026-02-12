import Image from "next/image";
import logoImage from '@/public/img/logo.png'

export default function Loader(){
    return (
        <div className="w-full h-screen fixed bg-gray-900 z-[9999999] left-0 top-0 flex items-center justify-center">
            <Image alt={"Loader icon"} src={logoImage} width={80} height={80} className={" loader-spin "} />
        </div>
    )

}