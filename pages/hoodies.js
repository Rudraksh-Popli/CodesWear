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
                        {Object.keys(products).map((item) => {
                            return (
                                <div key={products[item]._id} className="lg:w-1/5 md:w-1/2 p-4 w-full shadow-lg m-4">
                                    <Link href={`/product/${products[item].slug}`}>
                                        <Image loading="eager" alt={products[item].title} className="m-auto md:mx-0" width={1080} height={1440} src={products[item].image} />
                                        <div className="mt-4 text-center">
                                            <h3 className="text-gray-500 text-xs tracking-widest title-font mb-1">HOODIE</h3>
                                            <h2 className="text-gray-900 title-font text-lg font-medium">{products[item].title}</h2>
                                            <p className="mt-1">₹{products[item].price}</p>
                                            <p className="mt-1">
                                                {products[item].size.includes("s") && <span>S </span>}
                                                {products[item].size.includes("m") && <span>M </span>}
                                                {products[item].size.includes("l") && <span>L </span>}
                                                {products[item].size.includes("xl") && <span>XL </span>}
                                                {products[item].size.includes("xxl") && <span>XXL</span>}
                                            </p>
                                            <p className="mt-1">
                                                {products[item].color.includes("black") && <span>
                                                    <button className="border-2 border-gray-300 ml-1 bg-black rounded-full w-6 h-6 focus:outline-none"></button>
                                                </span>}
                                                {products[item].color.includes("red") && <span>
                                                    <button className="border-2 border-gray-300 ml-1 bg-red-700 rounded-full w-6 h-6 focus:outline-none"></button>
                                                </span>}
                                                {products[item].color.includes("blue") && <span>
                                                    <button className="border-2 border-gray-300 ml-1 bg-blue-700 rounded-full w-6 h-6 focus:outline-none"></button>
                                                </span>}
                                                {products[item].color.includes("green") && <span>
                                                    <button className="border-2 border-gray-300 ml-1 bg-green-700 rounded-full w-6 h-6 focus:outline-none"></button>
                                                </span>}
                                                {products[item].color.includes("yellow") && <span>
                                                    <button className="border-2 border-gray-300 ml-1 bg-yellow-700 rounded-full w-6 h-6 focus:outline-none"></button>
                                                </span>}
                                                {products[item].color.includes("purple") && <span>
                                                    <button className="border-2 border-gray-300 ml-1 bg-purple-700 rounded-full w-6 h-6 focus:outline-none"></button>
                                                </span>}
                                            </p>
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
    let products = await Product.find({ category: "hoodie", availableQuantity: { $gt: 0 } });
    let hoodies = {};
    for (let item of products) {
        if (item.title in hoodies) {
            if (!hoodies[item.title].color.includes(item.color)) {
                hoodies[item.title].color.push(item.color);
            }
            if (!hoodies[item.title].size.includes(item.size)) {
                hoodies[item.title].size.push(item.size);
            }
        }
        else {
            hoodies[item.title] = JSON.parse(JSON.stringify(item));
            hoodies[item.title].color = [item.color];
            hoodies[item.title].size = [item.size];
        }
    }
    return {
        props: { products: JSON.parse(JSON.stringify(hoodies)) },
    }
}

export default Hoodies;
