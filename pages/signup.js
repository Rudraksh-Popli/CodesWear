import Image from "next/image";
import Link from "next/link";

const Signup = () => {
    return (
        <>
            <section>
                <div className="flex flex-col items-center justify-center px-5 py-16 mx-auto">
                    <div className="flex items-center mb-6">
                        <Image width={100} height={100} src="/codeswearcircle.png" alt="logo" />
                    </div>
                    <div className="bg-slate-50 w-full rounded-sm shadow-lg border p-8 max-w-md">
                        <form action="#">
                            <h5 className="text-xl text-center font-medium mb-6">Sign up for an account</h5>
                            <div className="mb-4">
                                <label htmlFor="name" className="block mb-2.5 text-sm font-medium">Your Name</label>
                                <input type="text" id="name" className="border text-sm rounded-sm block w-full px-3 py-2.5 shadow-xs" placeholder="John Doe" required />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="email" className="block mb-2.5 text-sm font-medium">Your Email Address</label>
                                <input type="email" id="email" className="border text-sm rounded-sm block w-full px-3 py-2.5 shadow-xs" placeholder="example@company.com" required />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="password" className="block mb-2.5 text-sm font-medium">Your Password</label>
                                <input type="password" id="password" className="border text-sm rounded-sm block w-full px-3 py-2.5 shadow-xs" placeholder="•••••••••" required />
                            </div>
                            <button type="submit" className="bg-slate-900 text-white hover:bg-slate-950 box-border border shadow-xs font-medium leading-5 rounded-lg text-sm px-4 py-2.5 focus:outline-none w-full mb-3">Sign Up</button>
                            <div className="text-sm font-medium">
                                Already have an account? <Link href={"/login"} className="hover:underline">Log in here.</Link>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Signup;
