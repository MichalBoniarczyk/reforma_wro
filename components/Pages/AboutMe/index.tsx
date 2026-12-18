import Opinions from "@/components/Features/Opinions";
import HeaderBannerPage from "@/components/UI/HeaderPage";
import { useTranslations } from "next-intl";
import Image from "next/image";
import AboutMeSchema from "./Schema";
import BookButton from "@/components/UI/Button/Book";
import { RESERVATION_PATH } from "@/utils/consts/paths";
import BookContainer from "@/components/Features/BookContainer";

const AboutMePage = () => {
    const t = useTranslations('aboutMePage');

    return (
        <>
            <AboutMeSchema title={t('title')} description={t('description1')} />
            <HeaderBannerPage title={t('title')} imagePath="/images/img-3.webp" />
            <section className="py-4 md:py-12 w-full px-6 md:px-12 bg-green-50">
                <section className="grid grid-cols-1 md:grid-cols-[40%_60%] gap-4 items-center md:w-[90%] mx-auto">
                    <div className="flex flex-col gap-2">
                        <Image src="/images/img-2.webp" alt="Masażysta Wrocław" width={620} height={820} className="hidden sm:block" />
                        <Image src="/images/img-7.webp" alt="Masażysta Wrocław" width={620} height={820}  />
                    </div>
                    <article className="px-4 md:px-8">
                        <h2 className="font-semibold text-4xl text-black">{t('subtitle')}</h2>
                        <p className="py-4 text-black text-md md:text-lg font-news leading-relaxed">
                            {t('description1')}
                        </p>
                        <p className="py-4 text-black text-md md:text-lg font-news leading-relaxed">
                            {t('description2')}
                        </p>
                        <p className="py-4 text-black text-md md:text-lg font-news leading-relaxed">
                            {t('description3')}
                        </p>
                        <p className="py-4 text-black text-md md:text-lg font-news leading-relaxed">
                            {t('description4')}
                        </p>
                    </article>
                </section>
            </section>

            <hr className="border-green-800" />
            <Opinions />
            <BookContainer />
        </>    
    )
}

export default AboutMePage;