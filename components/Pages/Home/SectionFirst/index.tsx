'use client';

import { useTranslations } from "next-intl";
import HomePageOffer from "../Offer";
import LinkHome from "@/components/UI/LinkHome";
import { LinksStyleType } from "@/utils/enums/links";
import { OFFER_PATH } from "@/utils/consts/paths";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { clsx } from "clsx";
import { faAngleDoubleLeft, faAngleDoubleRight } from "@fortawesome/free-solid-svg-icons";
import RevealOnScroll from "@/components/Features/RevealOnScroll";

const SectionFirst = () => {
  const t = useTranslations("homePage.sectionFirst");

  return (
    <section className="py-8 px-4 md:px-8 lg:px-12 bg-green-50 border-b border-green-800">
      <div className="bg-green-800 py-12 px-8 rounded-2xl">
        <RevealOnScroll delay={0}>
          <h2 className="text-center text-2xl md:text-5xl font-bold mb-3 md:mb-5 text-white">
            {t('title')}
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={80}>
          <hr className="border-zinc-300 my-4 w-full md:w-[80%] mx-auto" />
        </RevealOnScroll>

        <RevealOnScroll delay={160}>
          <p className="py-2 w-full md:w-[80%] mx-auto text-left md:text-center leading-relaxed tracking-wide text-white">
            {t('description')}
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={240}>
          <p className="py-4 w-full md:w-[80%] mx-auto text-left md:text-center leading-relaxed tracking-wide text-white">
            {t('description2')}
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={320}>
          <p className="py-4 w-full md:w-[80%] mx-auto text-left md:text-center leading-relaxed tracking-wide md:text-lg font-semibold text-white">
            {t('description3')}
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={380}>
          <HomePageOffer />
        </RevealOnScroll>

        <RevealOnScroll delay={460}>
          <LinkHome href={OFFER_PATH} arialLabel={t('buttonAriaLabel')} type={LinksStyleType.green} wrapperStyle="mt-8 md:mt-12">
            <FontAwesomeIcon icon={faAngleDoubleRight} className={clsx("text-black-tertiary w-3 h-3")} />
            {t('buttonLabel')}
            <FontAwesomeIcon icon={faAngleDoubleLeft} className={clsx("text-black-tertiary w-3 h-3")} />
          </LinkHome>
        </RevealOnScroll>        
      </div>
    </section>
  );
};

export default SectionFirst;