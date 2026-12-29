import Image from "next/image";
import Link from "next/link";
import Product from "@/models/Product";
import mongoose from "mongoose";

const Hoodies = ({ products }) => {
    return (
        <>
            <section className="text-gray-600 body-font">
                <div className="container px-5 py-16 mx-auto">
                    <div className="flex flex-wrap -m-4 justify-evenly">
                        {products.map((item) => {
                            return (
                                <div key={item._id} className="lg:w-1/5 md:w-1/2 p-4 w-full shadow-lg m-4">
                                    <Link href={`/product/${item.slug}`}>
                                        <Image loading="eager" alt={item.title} className="m-auto md:mx-0" width={1080} height={1440} src={item.image} />
                                        <div className="mt-4 text-center">
                                            <h3 className="text-gray-500 text-xs tracking-widest title-font mb-1">HOODIE</h3>
                                            <h2 className="text-gray-900 title-font text-lg font-medium">{item.title}</h2>
                                            <p className="mt-1">₹{item.price}</p>
                                            <p className="mt-1">S M L XL XXL</p>
                                        </div>
                                    </Link>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>
        </>
    );
}

export async function getServerSideProps(context) {
    if (!mongoose.connections[0].readyState) {
        await mongoose.connect(process.env.MONGO_URI);
    }
    let products = await Product.find({ category: "hoodie" });
    return {
        props: { products: JSON.parse(JSON.stringify(products)) },
    }
}

export default Hoodies;
