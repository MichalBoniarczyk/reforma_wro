import BookButton from "@/components/UI/Button/Book";
import { RESERVATION_PATH } from "@/utils/consts/paths";
import Image from "next/image";

const BookContainer = () => {
    return (
            <div className="flex items-center border-y-20 border-y-green-900">
                <Image
                    src="/images/img-3.webp"
                    alt="Masażysta Wrocław"
                    width={600}
                    height={220}
                    className=""
                /> 
                <div className="mx-auto">
                    <BookButton urlBook={RESERVATION_PATH} />
                </div>
            </div>   
    )
}

export default BookContainer;