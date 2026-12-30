import Link from "next/link";
import { AiOutlinePlusCircle, AiOutlineMinusCircle } from "react-icons/ai";
import { BsFillBagCheckFill, BsFillBagXFill } from "react-icons/bs";

const Checkout = ({ cart, addToCart, removeFromCart, subTotal }) => {
    return (
        <div className="md:mx-10 mx-5">
            <h1 className="font-bold text-3xl my-8 text-center">Checkout</h1>
            <h2 className="font-semibold text-xl">1. Delivery Details</h2>
            <div className="mx-auto flex my-2">
                <div className="px-2 w-1/2">
                    <div className="mb-4">
                        <label htmlFor="name" className="leading-7 text-sm text-slate-600">Name</label>
                        <input type="text" id="name" name="name" className="w-full bg-white rounded border border-slate-300 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 text-base outline-none text-slate-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
                    </div>
                </div>
                <div className="px-2 w-1/2">
                    <div className="mb-4">
                        <label htmlFor="email" className="leading-7 text-sm text-slate-600">Email</label>
                        <input type="email" id="email" name="email" className="w-full bg-white rounded border border-slate-300 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 text-base outline-none text-slate-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
                    </div>
                </div>
            </div>
            <div className="px-2 w-full">
                <div className="mb-4">
                    <label htmlFor="address" className="leading-7 text-sm text-slate-600">Address</label>
                    <textarea name="address" id="address" rows="2" className="w-full bg-white rounded border border-slate-300 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 text-base outline-none text-slate-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
                </div>
            </div>
            <div className="mx-auto flex my-2">
                <div className="px-2 w-1/2">
                    <div className="mb-4">
                        <label htmlFor="phone" className="leading-7 text-sm text-slate-600">Phone Number</label>
                        <input type="phone" id="phone" name="phone" className="w-full bg-white rounded border border-slate-300 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 text-base outline-none text-slate-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
                    </div>
                </div>
                <div className="px-2 w-1/2">
                    <div className="mb-4">
                        <label htmlFor="state" className="leading-7 text-sm text-slate-600">State</label>
                        <input type="text" id="state" name="state" className="w-full bg-white rounded border border-slate-300 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 text-base outline-none text-slate-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
                    </div>
                </div>
            </div>
            <div className="mx-auto flex my-2">
                <div className="px-2 w-1/2">
                    <div className="mb-4">
                        <label htmlFor="city" className="leading-7 text-sm text-slate-600">City</label>
                        <input type="text" id="city" name="city" className="w-full bg-white rounded border border-slate-300 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 text-base outline-none text-slate-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
                    </div>
                </div>
                <div className="px-2 w-1/2">
                    <div className="mb-4">
                        <label htmlFor="pincode" className="leading-7 text-sm text-slate-600">PIN Code</label>
                        <input type="text" id="pincode" name="pincode" className="w-full bg-white rounded border border-slate-300 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 text-base outline-none text-slate-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
                    </div>
                </div>
            </div>
            <h2 className="font-semibold text-xl">2. Review Cart Items & Pay</h2>
            <div className="sideCart px-6">
                <ol className="list-decimal font-semibold">
                    {Object.keys(cart).length === 0 &&
                        <div className="my-4 font-normal text-center">
                            Your cart is empty!
                        </div>
                    }
                    {Object.keys(cart).map((k) => {
                        return <li key={k}>
                            <div className="item flex my-5">
                                <div className="font-semibold">{`${cart[k].name} (${cart[k].size.toUpperCase()}/${cart[k].variant.toUpperCase()})`}</div>
                                <div className="w-1/3 font-semibold flex items-center justify-center text-lg">
                                    <AiOutlineMinusCircle onClick={() => { removeFromCart(k, 1, cart[k].price, cart[k].name, cart[k].size, cart[k].variant) }} className="text-xl mx-2 cursor-pointer" />
                                    {cart[k].qty}
                                    <AiOutlinePlusCircle onClick={() => { addToCart(k, 1, cart[k].price, cart[k].name, cart[k].size, cart[k].variant) }} className="text-xl mx-2 cursor-pointer" />
                                </div>
                            </div>
                        </li>
                    })}
                </ol>
                <span className="total font-bold">Subtotal: ₹{subTotal}</span>
                <div className="my-8">
                    <Link href={"/checkout"}>
                        <button className="h-12 cursor-pointer flex mr-2 text-white bg-slate-900 border-0 py-2 px-4 focus:outline-none hover:bg-slate-950 rounded text-lg">
                            < BsFillBagCheckFill className="text-xl mt-0.5 mr-2" />
                            Pay ₹{subTotal}
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Checkout;
