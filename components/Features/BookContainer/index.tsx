import BookButton from "@/components/UI/Button/Book";
import { RESERVATION_PATH } from "@/utils/consts/paths";
import Image from "next/image";

const BookContainer = () => {
    return (
            <div className="flex flex-col md:flex-row border-y-12 border-y-green-100 py-8 bg-green-100 md:py-0">
                <Image
                    src="/images/img-3.webp"
                    alt="Masażysta Wrocław"
                    className="md:p-8 bg-green-100"
                    width={600}
                    height={220}
                /> 
                <div className="flex flex-col items-center justify-center w-full bg-green-100 py-4 md:py-0">
                    <h3 className="text-xl font-semibold text-black mb-2">Doskwierają Ci bóle pleców?</h3>
                    <h3 className="text-3xl font-semibold text-black mb-2">Pragniesz ulgi i odprężenia?</h3>
                    <BookButton urlBook={RESERVATION_PATH} />
                </div>
            </div>   
    )
}

export default BookContainer;