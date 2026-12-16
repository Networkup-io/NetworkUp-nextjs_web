
import Image from "next/image";
import Link from "next/link";

export default function Section1() {
    return (
        <section className="bg-[#fafcf7] w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
                <div className="w-full lg:w-[45%] bg-transparent p-4 lg:p-10 flex justify-center">
                    <Image
                        src="/aboutus/AboutUs.webp"
                        alt="Building Relationship Image"
                        width={600}
                        height={400}
                        preload
                        className="w-full h-auto max-w-[600px]"
                        sizes="(max-width: 1024px) 100vw, 600px"
                    />
                </div>
                <div className="w-full lg:w-[45%] p-5">
                    <div className="flex flex-col items-start gap-y-4">
                        <span className="text-[#a3ff12] uppercase text-md font-bold">About Us ——</span>
                        <div className="flex flex-col text-left">
                            <h2 className="text-black text-4xl sm:text-6xl font-bold ">We build tools that</h2>
                            <p className="text-black text-4xl sm:text-6xl font-bold ">help people <span className="text-[#a3ff12]">connect</span>, </p>
                            <p className="text-black text-4xl sm:text-6xl font-bold ">conversations that</p>
                            <p className="text-[#a3ff12] text-4xl sm:text-6xl font-bold ">create opportunities.</p>
                        </div>
                        <hr className="border-2 border-[#a3ff12]/30 w-full" />
                        <h4 className="text-[#254300] w-full text-left text-lg md:text-xl leading-wide">At NetworkUp.io, we're on a mission to make LinkedIn outreach smarter, safer, and more effective. Built by the team behind WhiterApps, we combine deep product expertise with a passion for helping businesses grow through meaningful connections.</h4>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 my-8">
                        <Link href="https://app.networkup.io/#/login" title="Start Free Trial with NetworkUp" className="inline-flex items-center justify-center bg-gradient-to-b from-[#bcff8b] to-[#7ceb24] text-black font-bold border-2 border-transparent hover:border-[#71EB34] px-6 py-3 rounded-xl transition-all duration-150">Start Free Trial</Link>
                        <Link href="https://calendly.com/networkup-io/30min" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-transparent text-black font-bold border-2 border-transparent hover:border-[#71EB34] hover:text-[#71EB34] px-6 py-3 rounded-xl transition-all duration-150">Book a Demo</Link>
                    </div>
                </div>
            </div>
        </section>
    )
}