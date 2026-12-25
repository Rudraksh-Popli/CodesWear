import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export default function Home() {
    return (
        <>
            <Head>
                <title>CodesWear - Wear the code</title>
                <meta name="description" content="CodesWear - Wear the code" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            Hey, this is CodesWear
            <div className="mx-4">This is me</div>
            <div className="mx-4 bg-slate-500">This is me</div>
            <div className="bg-green-800 mx-60">This is me</div>
        </>
    );
}
