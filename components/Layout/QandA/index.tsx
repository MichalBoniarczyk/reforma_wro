import Dropdown from "@/components/Features/Dropdown"
import { useTranslations } from "next-intl";

const QandA = () => {
    const t = useTranslations('qna');

    const data = [
        {
            question: t('first.question'),
            answer: t('first.answer'),
            isDefaultOpened: true
        },
        {
            question: t('second.question'),
            answer: t('second.answer'),
            isDefaultOpened: false
        },
        {
            question: t('third.question'),
            answer: t('third.answer'),
            isDefaultOpened: false
        },
        {
            question: t('fourth.question'),
            answer: t('fourth.answer'),
            isDefaultOpened: false
        },
        {
            question: t('fifth.question'),
            answer: t('fifth.answer'),
            isDefaultOpened: false
        }
    ]

    return (
        <>
            <h3 className="py-4 text-lg md:text-3xl text-center mb-2 uppercase font-bold">{t('title')}</h3>
            <hr className="border-t border-gray-300 mb-4 md:mb-8 mt-0" />
            <section className="w-full flex flex-col gap-2">
                {
                    data.map((item) => (
                        <Dropdown
                            key={item.question}
                            isDefaultOpened={item.isDefaultOpened}
                            childrenTitle={
                                <h5 className="text-sm font-semibold py-2 text-white">{item.question}</h5>
                            }
                            childrenBody={
                                <p className="p-4">
                                    {item.answer}
                                </p>
                            }
                        />
                    ))
                }
            </section>
        </>
    )
}

export default QandA;