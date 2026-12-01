import { ArrowRightIcon, SmartphoneNfc } from "lucide-react";
import Link from "next/link";

export default function Section1() {
    return (
        <section className="w-full bg-white">
            <div className="w-full max-w-5xl mx-auto px-4 sm:px-8 pt-12 pb-10 sm:pt-16 sm:pb-14 flex flex-col items-center justify-center text-center">
                <div className="inline-flex items-center justify-center gap-x-2 uppercase tracking-wider text-xs font-semibold text-[#191C1E] px-4 py-1.5 rounded-full bg-[#E0E3E5]/80">
                    <SmartphoneNfc size={16} className="stroke-[#406900] shrink-0" />
                    <span>LinkedIn Outreach Automation</span>
                </div>

                <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.12] text-[#191C1E] w-full max-w-[820px]">
                    Reach the right people with outreach that feels <span className="text-[#316B00]">personal.</span>
                </h1>

                <p className="mt-5 text-sm sm:text-base md:text-lg text-[#414A34] leading-relaxed w-full max-w-[680px]">
                    NetworkUp helps you create personalized connection requests, dynamic follow-ups, and automate repetitive tasks. Manage every interaction from one unified workspace while keeping your pipeline full.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
                    <Link
                        href="https://app.networkup.io/#/login"
                        title="Start Free Trial with NetworkUp LinkedIn Outreach"
                        aria-label="Start Free Trial with NetworkUp LinkedIn Outreach"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-b from-[#BBFF89] to-[#7CEB2A] text-[#191C1E] rounded-xl py-3.5 px-7 text-base sm:text-lg font-bold shadow-xs hover:bg-[#71EB34] hover:-translate-y-0.5 transition-all"
                    >
                        <span>Start Free Trial</span>
                        <ArrowRightIcon size={18} className="shrink-0" />
                    </Link>
                    <Link
                        href="/subscription"
                        title="See How NetworkUp Outreach Works"
                        aria-label="See How NetworkUp Outreach Works"
                        className="w-full sm:w-auto inline-flex items-center justify-center bg-white text-[#191C1E] rounded-xl py-3.5 px-7 text-base sm:text-lg font-semibold border border-[#c0caae] hover:border-[#191C1E] hover:-translate-y-0.5 transition-all shadow-2xs"
                    >
                        See How Outreach Works
                    </Link>
                </div>
            </div>
        </section>
    )
}