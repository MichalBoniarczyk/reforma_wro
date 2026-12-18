import BookButton from "@/components/UI/Button/Book";
import { RESERVATION_PATH } from "@/utils/consts/paths";
import Image from "next/image";

const BookContainer = () => {
    return (
            <div className="h-[30vh] flex items-center justify-center relative my-24">
                <div className="absolute inset-0 bg-black/60 z-1"></div>
                <Image
                    src="/images/img-3.webp"
                    alt="Masażysta Wrocław"
                    fill
                    objectFit="cover"
                    className=""
                />
                <div className="absolute z-10">
                    <BookButton urlBook={RESERVATION_PATH} />
                </div>
            </div>   
    )
}

export default BookContainer;