import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AiOutlineShoppingCart, AiOutlineCloseCircle, AiOutlinePlusCircle, AiOutlineMinusCircle } from "react-icons/ai";
import { BsFillBagCheckFill, BsFillBagXFill } from "react-icons/bs";
import { MdAccountCircle } from "react-icons/md";

const Navbar = ({ cart, addToCart, removeFromCart, clearCart, subTotal }) => {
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
        <div className="flex flex-col md:flex-row md:justify-start justify-center items-center p-1 shadow-xl sticky top-0 bg-white">
            <div className="logo mr-3">
                <Link href={'/'}>
                    <Image loading="eager" src="/logo.png" alt="logo" width={225} height={40} />
                </Link>
            </div>
            <div className="nav">
                <ul className="flex items-center space-x-6 font-bold md:text-md">
                    <Link href={'/hoodies'}><li className="text-slate-800 hover:text-slate-950">Hoodies</li></Link>
                    <Link href={'/tshirts'}><li className="text-slate-800 hover:text-slate-950">T-Shirts</li></Link>
                    <Link href={'/mugs'}><li className="text-slate-800 hover:text-slate-950">Mugs</li></Link>
                    <Link href={'/stickers'}><li className="text-slate-800 hover:text-slate-950">Stickers</li></Link>
                </ul>
            </div>
            <div className="absolute right-0 top-3 mx-5 flex">
                <Link href={"/login"}>
                    <MdAccountCircle className="text-xl md:text-3xl mx-2" />
                </Link>
                <AiOutlineShoppingCart onClick={toggleCart} className="cursor-pointer text-xl md:text-3xl" />
            </div>
            <div ref={ref} className={`w-72 h-screen sideCart overflow-y-scroll absolute top-0 right-0 bg-slate-50 py-10 px-8 transform transition-transform ${Object.keys(cart).length !== 0 ? 'translate-x-0' : 'translate-x-full'}`}>
                <h2 className="font-bold text-xl text-center">Shopping Cart</h2>
                <span onClick={toggleCart} className="absolute top-4 right-5 cursor-pointer text-xl md:text-2xl">
                    <AiOutlineCloseCircle />
                </span>
                <ol className="list-decimal font-semibold">
                    {Object.keys(cart).length === 0 &&
                        <div className="my-4 font-normal text-center">
                            Your cart is empty!
                        </div>
                    }
                    {Object.keys(cart).map((k) => {
                        return <li key={k}>
                            <div className="item flex my-5">
                                <div className="w-2/3 font-semibold">{`${cart[k].name} (${cart[k].size.toUpperCase()}/${cart[k].variant.toUpperCase()})`}</div>
                                <div className="w-1/3 font-semibold flex items-center justify-center text-lg">
                                    <AiOutlineMinusCircle onClick={() => { removeFromCart(k, 1, cart[k].price, cart[k].name, cart[k].size, cart[k].variant) }} className="text-xl mx-2 cursor-pointer" />
                                    {cart[k].qty}
                                    <AiOutlinePlusCircle onClick={() => { addToCart(k, 1, cart[k].price, cart[k].name, cart[k].size, cart[k].variant) }} className="text-xl mx-2 cursor-pointer" />
                                </div>
                            </div>
                        </li>
                    })}
                </ol>
                <div className="total font-bold my-6">Subtotal: ₹{subTotal}</div>
                <div className="flex justify-between">
                    <Link href={"/checkout"}>
                        <button className="h-12 cursor-pointer flex mr-2 text-white bg-slate-900 border-0 py-2 px-4 focus:outline-none hover:bg-slate-950 rounded text-lg">
                            < BsFillBagCheckFill className="text-xl mt-0.5 mr-2" />
                            Checkout
                        </button>
                    </Link>
                    <button onClick={clearCart} className="h-12 cursor-pointer flex text-white bg-slate-900 border-0 py-2 px-4 focus:outline-none hover:bg-slate-950 rounded text-lg">
                        < BsFillBagXFill className="text-xl mt-0.5 mr-2" />
                        Clear
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
