import Link from "next/link"

type Props = {
    urlBook: string;
}

const BookButton = ({ urlBook = '' }: Props) => {

    return (
        <Link href={urlBook} target="_blank" className="w-full md:w-fit md:mx-auto bg-green-800 text-white text-2xl px-12 py-4 hover:bg-green-900 transition duration-700 font-bold uppercase tracking-wider text-center" aria-label="Umów się na sesję">
            Umów się na sesję
        </Link>
    )
}

export default BookButton;