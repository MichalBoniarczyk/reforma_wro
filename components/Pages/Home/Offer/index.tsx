import { useTranslations } from "next-intl";
import Image from "next/image";
import Content from "./Content";

const HomePageOffer = () => {
    const t = useTranslations("homePage.offer");

    const data = [
        {
            title: t('offer5.title'),
            image: 'img-11.webp'
        },
        {
            title: t('offer1.title'),
            image: 'img-8.webp'
        },
        {
            title: t('offer3.title'),
            image: 'img-12.webp'
        }
    ]

    return (

        <section className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {
                data.map((item, index) => (
                    <div key={index} className="py-4 bg-white text-center px-0 md:px-2 relative h-[220px]">
                        <Content title={item.title} />
                        <div className="absolute inset-0 bg-black/40 z-1"></div>
                        <Image src={`/images/${item.image}`} alt={item.title} layout="fill" objectFit="cover" className="absolute inset-0 w-full h-full object-cover z-0" />
                    </div>
                ))
            }
        </section>
    )
}

export default HomePageOffer;