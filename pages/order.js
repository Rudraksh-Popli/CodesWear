import Image from "next/image";

const Order = ({ subTotal }) => {
    return (
        <>
            <section className="text-slate-600 body-font overflow-hidden">
                <div className="container px-5 py-24 mx-auto">
                    <div className="lg:w-4/5 mx-auto flex flex-wrap">
                        <div className="lg:w-1/2 w-full lg:pr-10 lg:py-6 mb-6 lg:mb-0">
                            <h2 className="text-sm title-font text-slate-500 tracking-widest">CodesWear</h2>
                            <h1 className="text-slate-900 text-3xl title-font font-medium mb-4">Order ID: #89777</h1>
                            <p className="leading-relaxed mb-4">Your order has been placed successfully.</p>
                            <div className="flex">
                                <div className="w-2/4 border-gray-300 py-2 text-lg px-1 text-left">Item Description</div>
                                <div className="w-1/4 border-gray-300 py-2 text-lg px-1 text-center">Quantity</div>
                                <div className="w-1/4 border-gray-300 py-2 text-lg px-1 text-right">Item Total</div>
                            </div>
                            <div className="flex border-t border-slate-200 py-2">
                                <span className="w-2/4 text-slate-500 text-left">T-Shirt - Wear The Code (XL)</span>
                                <span className="w-1/4 text-slate-900 text-center">1</span>
                                <span className="w-1/4 text-slate-900 text-right">₹499</span>
                            </div>
                            <div className="flex border-t border-slate-200 py-2">
                                <span className="w-2/4 text-slate-500 text-left">Hoodie - Wear The Code (XL)</span>
                                <span className="w-1/4 text-slate-900 text-center">1</span>
                                <span className="w-1/4 text-slate-900 text-right">₹499</span>
                            </div>
                            <div className="flex border-t border-slate-200 py-2">
                                <span className="w-2/4 text-slate-500 text-left">Mug - Wear The Code</span>
                                <span className="w-1/4 text-slate-900 text-center">1</span>
                                <span className="w-1/4 text-slate-900 text-right">₹499</span>
                            </div>
                            <div className="flex border-t border-slate-200 py-2">
                                <span className="w-2/4 text-slate-500 text-left">Sticker - Wear The Code</span>
                                <span className="w-1/4 text-slate-900 text-center">1</span>
                                <span className="w-1/4 text-slate-900 text-right">₹499</span>
                            </div>
                            <div className="flex flex-col mt-6">
                                <span className="title-font font-medium text-2xl text-slate-900">Subtotal: ₹{subTotal}</span>
                                <div className="my-8">
                                    <button className="flex text-white bg-slate-900 border-0 py-2 px-6 focus:outline-none hover:bg-slate-950 rounded">Track Order</button>
                                </div>
                            </div>
                        </div>
                        <Image loading="eager" width={400} height={400} alt="ecommerce" className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded" src="https://dummyimage.com/400x400" />
                    </div>
                </div>
            </section>
        </>
    );
}

export default Order;
