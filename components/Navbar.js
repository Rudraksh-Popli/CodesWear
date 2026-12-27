import { useRef } from "react";
import Image from "next/image"
import Link from "next/link"
import { AiOutlineShoppingCart, AiOutlineCloseCircle, AiOutlinePlusCircle, AiOutlineMinusCircle } from "react-icons/ai";
import { BsFillBagCheckFill, BsFillBagXFill } from "react-icons/bs";

const Navbar = () => {
    const ref = useRef();
    const toggleCart = () => {
        if (ref.current.classList.contains('translate-x-full')) {
            ref.current.classList.remove('translate-x-full');
            ref.current.classList.add('translate-x-0');
        }
        else if (!(ref.current.classList.contains('translate-x-full'))) {
            ref.current.classList.remove('translate-x-0');
            ref.current.classList.add('translate-x-full');
        }
    };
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
            <div onClick={toggleCart} className="cursor-pointer cart absolute right-0 top-3 mx-5">
                < AiOutlineShoppingCart className="text-xl md:text-3xl" />
            </div>
            <div ref={ref} className="w-96 h-full sideCart absolute top-0 right-0 bg-slate-50 py-10 px-8 transform transition-transform translate-x-full">
                <h2 className="font-bold text-xl text-center">Shopping Cart</h2>
                <span onClick={toggleCart} className="absolute top-4 right-5 cursor-pointer text-xl md:text-2xl">
                    <AiOutlineCloseCircle />
                </span>
                <ol className="list-decimal font-semibold">
                    <li>
                        <div className="item flex my-5">
                            <div className="w-2/3 font-semibold">HOODIE - Wear The Code</div>
                            <div className="w-1/3 font-semibold flex items-center justify-center text-lg">
                                <AiOutlineMinusCircle className="text-xl mx-2 cursor-pointer" />
                                1
                                <AiOutlinePlusCircle className="text-xl mx-2 cursor-pointer" />
                            </div>
                        </div>
                    </li>
                    <li>
                        <div className="item flex my-5">
                            <div className="w-2/3 font-semibold">T-SHIRT - Wear The Code</div>
                            <div className="w-1/3 font-semibold flex items-center justify-center text-lg">
                                <AiOutlineMinusCircle className="text-xl mx-2 cursor-pointer" />
                                1
                                <AiOutlinePlusCircle className="text-xl mx-2 cursor-pointer" />
                            </div>
                        </div>
                    </li>
                    <li>
                        <div className="item flex my-5">
                            <div className="w-2/3 font-semibold">MUG - Wear The Code</div>
                            <div className="w-1/3 font-semibold flex items-center justify-center text-lg">
                                <AiOutlineMinusCircle className="text-xl mx-2 cursor-pointer" />
                                1
                                <AiOutlinePlusCircle className="text-xl mx-2 cursor-pointer" />
                            </div>
                        </div>
                    </li>
                    <li>
                        <div className="item flex my-5">
                            <div className="w-2/3 font-semibold">STICKER - Wear The Code</div>
                            <div className="w-1/3 font-semibold flex items-center justify-center text-lg">
                                <AiOutlineMinusCircle className="text-xl mx-2 cursor-pointer" />
                                1
                                <AiOutlinePlusCircle className="text-xl mx-2 cursor-pointer" />
                            </div>
                        </div>
                    </li>
                </ol>
                <div className="flex justify-center">
                    <button className="h-12 cursor-pointer flex mr-2 text-white bg-slate-900 border-0 py-2 px-4 focus:outline-none hover:bg-slate-950 rounded text-lg">
                        < BsFillBagCheckFill className="text-xl mt-0.5 mr-2" />
                        Checkout
                    </button>
                    <button className="h-12 cursor-pointer flex text-white bg-slate-900 border-0 py-2 px-4 focus:outline-none hover:bg-slate-950 rounded text-lg">
                        < BsFillBagXFill className="text-xl mt-0.5 mr-2" />
                        Clear Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Navbar;
