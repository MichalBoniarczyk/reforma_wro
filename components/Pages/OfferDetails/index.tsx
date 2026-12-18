import HeaderBannerPage from "@/components/UI/HeaderPage";
import { useTranslations } from "next-intl";
import OfferSchema from "./Schema";
import QandA from "@/components/Layout/QandA";
import Breadcrumb from "@/components/Features/Breadcrumb";
import { notFound } from "next/navigation";
import BookButton from "@/components/UI/Button/Book";
import { RESERVATION_PATH } from "@/utils/consts/paths";

type Props = {
    category: string;
}

const OfferDetailsPage = ({category}: Props) => {
    const t = useTranslations('offerPage');

    const data = [
        {
            title: t('data.massage1.title'),
            description: t('data.massage1.description'),
            slug: '/masaz-przeciwbolowy-plecow',
            imageSrc: "/images/offer/img-1.webp",
            aboutTitle: t('data.massage1.aboutTitle'),
            "forWHoTitle": t('data.massage1.forWhoTitle'),
            "forWhoList": {
                "first": t('data.massage1.forWhoList.first'),
                "second": t('data.massage1.forWhoList.second'),
                "third": t('data.massage1.forWhoList.third')
            }
        },
        {
            title: t('data.massage2.title'),
            description: t('data.massage2.description'),
            slug: '/masaz-tkanek-glebokich',
            imageSrc: "/images/offer/img-2.webp",
            aboutTitle: t('data.massage2.aboutTitle'),
            "forWHoTitle": t('data.massage2.forWhoTitle'),
            "forWhoList": {
                "first": t('data.massage2.forWhoList.first'),
                "second": t('data.massage2.forWhoList.second'),
                "third": t('data.massage2.forWhoList.third'),
                "fourth": t('data.massage2.forWhoList.fourth')
            }
        },
        {
            title: t('data.massage3.title'),
            description: t('data.massage3.description'),
            slug: '/masaz-kompleksowy',
            imageSrc: "/images/offer/img-3.webp",
            aboutTitle: t('data.massage3.aboutTitle'),
            "forWHoTitle": t('data.massage3.forWhoTitle'),
            "forWhoList": {
                "first": t('data.massage3.forWhoList.first'),
                "second": t('data.massage3.forWhoList.second'),
                "third": t('data.massage3.forWhoList.third')
            }
        },
        {
            title: t('data.massage4.title'),
            description: t('data.massage4.description'),
            slug: '/masaz-relaksacyjny',
            imageSrc: "/images/offer/img-7.webp",
            aboutTitle: t('data.massage4.aboutTitle'),
            "forWHoTitle": t('data.massage4.forWhoTitle'),
            "forWhoList": {
                "first": t('data.massage4.forWhoList.first'),
                "second": t('data.massage4.forWhoList.second'),
                "third": t('data.massage4.forWhoList.third')
            }
        },
        {
            title: t('data.massage5.title'),
            description: t('data.massage5.description'),
            slug: '/masaz-klasyczny',
            imageSrc: "/images/offer/img-8.webp",
            aboutTitle: t('data.massage5.aboutTitle'),
            "forWhoTitle": t('data.massage5.forWhoTitle'),
            "forWhoList": {
                "first": t('data.massage5.forWhoList.first'),
                "second": t('data.massage5.forWhoList.second'),
                "third": t('data.massage5.forWhoList.third')
            }
        },
        {
            title: t('data.massage6.title'),
            description: t('data.massage6.description'),
            slug: '/masaz-sportowy',
            imageSrc: "/images/offer/img-4.webp",
            aboutTitle: t('data.massage6.aboutTitle'),
            "forWhoTitle": t('data.massage6.forWhoTitle'),
            "forWhoList": {
                "first": t('data.massage6.forWhoList.first'),
                "second": t('data.massage6.forWhoList.second'),
                "third": t('data.massage6.forWhoList.third')
            }
        }
    ].find(item => item.slug === `/${category}`);

    if (!data) {
        notFound();
    }

    return (
        <>
            <OfferSchema title={data.title} description={data.description} />
            <HeaderBannerPage title={data.title} imagePath={data.imageSrc} />
            <Breadcrumb />
            <section className="py-4 md:py-12 w-full px-4 md:px-12 bg-green-50">
                <section className="md:w-[90%] mx-auto">                
                <section className="py-4 md:py-12 w-full md:w-[90%] mx-auto px-4 md:px-0">
                    <h2 className="text-2xl font-semibold mb-4 text-black">{data.aboutTitle}</h2>
                    <p className="text-black">{data.description}</p>
                    <h2 className="text-xl md:text-2xl font-semibold mt-8 mb-4 text-black">{data.forWHoTitle}</h2>
                    <ul className="list-disc list-inside space-y-2 text-black">
                        <li>{data.forWhoList.first}</li>
                        <li>{data.forWhoList.second}</li>
                        <li>{data.forWhoList.third}</li>
                        {data.forWhoList.fourth && <li>{data.forWhoList.fourth}</li>}
                    </ul>
                </section>
                <div className="py-6 md:pt-18 md:pb-22 flex items-center justify-center bg-green-100">
                    <BookButton urlBook={RESERVATION_PATH} />
                </div>     
            <section className="w-full px-4 md:px-0 py-6 md:py-12 bg-white-100">
                <div className="md:w-[80%] md:mx-auto">
                        <QandA />
                    </div>
                </section>
                </section>
            </section>
        </>
    )
}

export default OfferDetailsPage;    