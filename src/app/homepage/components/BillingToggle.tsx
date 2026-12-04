"use client";

import React from "react";

interface BillingToggleProps {
    id: string;
    isYearly: boolean;
    onToggle: () => void;
    variant?: "light" | "dark";
}

/**
 * Accessible Monthly/Yearly billing switch with mathematically centered thumb alignment across viewports and font scales.
 */
export default function BillingToggle({
    id,
    isYearly,
    onToggle,
    variant = "light",
}: BillingToggleProps) {
    const trackClasses =
        variant === "dark"
            ? isYearly
                ? "bg-[#76e11b]"
                : "bg-[#c7f701]/60"
            : "bg-[#e5ffc4] border border-[#678c32]";

    const thumbColor = variant === "dark" ? "bg-white" : "bg-[#678c32]";

    return (
        <label
            htmlFor={id}
            className="relative inline-flex items-center w-[3.25rem] h-[1.75rem] cursor-pointer shrink-0 select-none"
        >
            <span className="sr-only">Toggle between monthly and yearly billing</span>
            <input
                type="checkbox"
                id={id}
                role="switch"
                aria-label="Toggle between monthly and yearly billing"
                checked={isYearly}
                onChange={onToggle}
                className="sr-only peer"
            />
            <span
                aria-hidden="true"
                className={`relative block w-full h-full rounded-full transition-colors duration-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[#0056b3] peer-focus-visible:outline-offset-2 ${trackClasses}`}
            >
                <span
                    className={`absolute top-1/2 -translate-y-1/2 h-[1.25rem] w-[1.25rem] rounded-full transition-[left] duration-300 ${
                        isYearly ? "left-[calc(100%-1.4375rem)]" : "left-[0.1875rem]"
                    } ${thumbColor}`}
                />
            </span>
        </label>
    );
}
