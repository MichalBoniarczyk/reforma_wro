import HeaderBannerPage from "@/components/UI/HeaderPage";
import { useTranslations } from "next-intl";
import ContactSchema from "./Schema";
import QandA from "@/components/Layout/QandA";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { EMAIL_ADDRESS, PHONE_NUMBER } from "@/utils/consts/contact";

const ContactPage = () => {
    const t = useTranslations('contactPage');

    return (
        <>
            <ContactSchema />
            <HeaderBannerPage title={t('title')} imagePath="/images/img-5.webp" />
            <section className="py-4 md:py-12 w-full px-6 md:px-12 bg-green-50">
                <section className="md:w-[90%] mx-auto">
                    <article>
                        <p className=" text-gray-700  text-md md:text-lg font-news leading-relaxed">
                            {t('description')}
                        </p>
                        <ul className="space-y-2 text-lg mt-4">
                            <li>
                                <FontAwesomeIcon icon={faPhone} className="mr-2 text-sm text-black" />
                                <a href={`tel:${PHONE_NUMBER}`} className="text-black hover:underline semi-bold">{PHONE_NUMBER}</a>
                            </li>
                            <li>
                                <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-sm text-black" />
                                <a href={`mailto:${EMAIL_ADDRESS}`} className="text-black hover:underline semi-bold">{EMAIL_ADDRESS}</a>
                            </li>
                        </ul>                    
                    </article>
                </section>
            </section>
            <section className="w-full px-8 md:px-0 py-6 md:py-12 bg-white-100">
                <div className="md:w-[80%] md:mx-auto">
                     <QandA />
                </div>
            </section>
        </>    
    )
}

export default ContactPage;