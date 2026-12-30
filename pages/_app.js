import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "@/styles/globals.css";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
    const router = useRouter();
    const [cart, setCart] = useState({});
    const [subTotal, setSubTotal] = useState(0);

    useEffect(() => {
        try {
            if (localStorage.getItem("cart")) {
                setCart(JSON.parse(localStorage.getItem("cart")));
                saveCart(JSON.parse(localStorage.getItem("cart")));
            }
        }
        catch (error) {
            console.error(error);
            localStorage.clear();
        }
    }, []);

    const saveCart = (myCart) => {
        localStorage.setItem("cart", JSON.stringify(myCart));
        let subT = 0;
        let keys = Object.keys(myCart);
        for (let i = 0; i < keys.length; i++) {
            subT += myCart[keys[i]].price * myCart[keys[i]].qty;
        }
        setSubTotal(subT);
    };

    const addToCart = (itemCode, qty, price, name, size, variant) => {
        let newCart = cart;
        if (itemCode in cart) {
            newCart[itemCode].qty = cart[itemCode].qty + qty;
        }
        else {
            newCart[itemCode] = {
                qty: 1, price, name, size, variant
            };
        }
        setCart(newCart);
        saveCart(newCart);
    };

    const removeFromCart = (itemCode, qty, price, name, size, variant) => {
        let newCart = cart;
        if (itemCode in cart) {
            newCart[itemCode].qty = cart[itemCode].qty - qty;
        }
        if (newCart[itemCode].qty <= 0) {
            delete newCart[itemCode];
        }
        setCart(newCart);
        saveCart(newCart);
    };

    const clearCart = () => {
        setCart({});
        saveCart({});
    };

    const buyNow = (itemCode, qty, price, name, size, variant) => {
        let newCart = { itemCode: { qty: 1, price, name, size, variant } };
        setCart(newCart);
        saveCart(newCart);
        router.push("/checkout");
    };

    return (
        <>
            <Navbar key={subTotal} cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} clearCart={clearCart} subTotal={subTotal} />
            <Component cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} clearCart={clearCart} buyNow={buyNow} subTotal={subTotal} {...pageProps} />
            <Footer />
        </>
    );
};
