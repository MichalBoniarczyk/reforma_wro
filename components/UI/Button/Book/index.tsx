import Link from "next/link"

type Props = {
    urlBook: string;
}

const BookButton = ({ urlBook = '' }: Props) => {

    return (
        <Link href={urlBook} target="_blank" className="mt-8 mx-auto bg-green-800 text-white text-2xl px-12 py-4 rounded-full hover:bg-green-900 transition duration-700 w-fit font-bold uppercase tracking-wider" aria-label="Umów się na sesję">
            Umów się na sesję
        </Link>
    )
}

export default BookButton;