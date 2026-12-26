import Image from "next/image"
import Link from "next/link"
import { AiOutlineShoppingCart } from "react-icons/ai";

const Navbar = () => {
    return (
        <div className="flex flex-col md:flex-row md:justify-start justify-center items-center my-1 shadow-xl">
            <div className="logo mr-3">
                <Link href={'/'}>
                    <Image loading="eager" src="/logo.png" alt="logo" width={225} height={40} />
                </Link>
            </div>
            <div className="nav">
                <ul className="flex items-center space-x-6 font-bold md:text-md">
                    <Link href={'/hoodies'}><li>Hoodies</li></Link>
                    <Link href={'/tshirts'}><li>T-Shirts</li></Link>
                    <Link href={'/mugs'}><li>Mugs</li></Link>
                    <Link href={'/stickers'}><li>Stickers</li></Link>
                </ul>
            </div>
            <div className="cart absolute right-0 top-3 mx-5">
                <Link href={'/checkout'}>
                    < AiOutlineShoppingCart className="text-xl md:text-3xl" />
                </Link>
            </div>
        </div>
    )
}

export default Navbar
