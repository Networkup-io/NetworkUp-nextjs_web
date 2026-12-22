import React from "react";
import { creditUsageItems } from "@/data/pricingPlans";

interface HowCreditsWorkCardProps {
    variant?: "light" | "dark";
}

/**
 * Shared breakdown card showing credit consumption per platform action.
 */
export default function HowCreditsWorkCard({ variant = "light" }: HowCreditsWorkCardProps) {
    const isDark = variant === "dark";

    return (
        <div
            className={`max-w-7xl mx-auto mt-10 p-6 sm:p-8 ${
                isDark
                    ? "rounded-[1.75rem] bg-white/5 border border-zinc-200/30 shadow-[0_4px_25px_-5px_rgba(0,0,0,0.01)]"
                    : "rounded-[2.25rem] bg-[#fafff6] border-2 border-[#b4b4b4]/70 shadow-[0_4px_25px_-5px_rgba(0,0,0,0.01)]"
            }`}
        >
            <h3
                className={`text-lg sm:text-xl font-bold tracking-tight mb-5 ${
                    isDark ? "text-white" : "text-[#0f172a]"
                }`}
            >
                How credits work
            </h3>

            <ul className="space-y-3.5">
                {creditUsageItems.map((item) => (
                    <li
                        key={item.label}
                        className="flex items-center justify-between gap-4 text-sm sm:text-base"
                    >
                        <span className={isDark ? "text-[#D8F9A8]/80 font-medium" : "text-[#475569] font-medium"}>
                            {item.label}
                        </span>
                        <span
                            className={`font-semibold tabular-nums ${
                                item.isFree
                                    ? isDark
                                        ? "text-[#76e11b] font-bold"
                                        : "text-emerald-700 font-bold"
                                    : isDark
                                        ? "text-white"
                                        : "text-[#0f172a]"
                            }`}
                        >
                            {item.value}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
