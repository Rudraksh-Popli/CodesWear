import Image from "next/image";
import Link from "next/link";

const Login = () => {
    return (
        <>
            <section>
                <div className="flex flex-col items-center justify-center px-5 py-16 mx-auto">
                    <div className="flex items-center mb-6">
                        <Image width={100} height={100} src="/codeswearcircle.png" alt="logo" />
                    </div>
                    <div className="bg-slate-50 w-full rounded-sm shadow-lg border p-8 max-w-md">
                        <form action="#">
                            <h5 className="text-xl text-center font-medium mb-6">Login to your account</h5>
                            <div className="mb-4">
                                <label htmlFor="email" className="block mb-2.5 text-sm font-medium">Your Email Address</label>
                                <input type="email" id="email" className="border text-sm rounded-sm block w-full px-3 py-2.5 shadow-xs" placeholder="example@company.com" required />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="password" className="block mb-2.5 text-sm font-medium">Your Password</label>
                                <input type="password" id="password" className="border text-sm rounded-sm block w-full px-3 py-2.5 shadow-xs" placeholder="•••••••••" required />
                            </div>
                            <div className="flex items-center justify-between my-6">
                                <div className="flex items-center">
                                    <input id="checkbox-remember" type="checkbox" value="" className="w-4 h-4 border rounded-xs" />
                                    <label htmlFor="checkbox-remember" className="ms-2 text-sm font-medium select-none">Remember Me</label>
                                </div>
                                <Link href={"/forgot"} className="text-sm font-medium hover:underline">Forgot Password?</Link>
                            </div>
                            <button type="submit" className="bg-slate-900 text-white hover:bg-slate-950 box-border border shadow-xs font-medium leading-5 rounded-lg text-sm px-4 py-2.5 focus:outline-none w-full mb-3">Login</button>
                            <div className="text-sm font-medium">
                                Don&apos;t have an account? <Link href={"/signup"} className="hover:underline">Sign up here.</Link>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Login;
