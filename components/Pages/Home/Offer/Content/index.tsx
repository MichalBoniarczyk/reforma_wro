import { useTranslations } from "next-intl"

type Props = {
    subtitle?: string;
    title: string;
}

const Content = ({subtitle = '', title}: Props) => {
    const t = useTranslations('HomePage.mainBanners');

    return (
        <div className="relative top-18 z-10 text-center max-w-4xl mx-auto px-4">
            <h2 className="md:text-xl font-bold text-white tracking-wide uppercase border-b border-white/50 pb-1 w-fit mx-auto">
                {title}
            </h2>
        </div>
    )
}

export default Content;