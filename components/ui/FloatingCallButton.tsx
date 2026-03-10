"use client";

import { Phone } from "lucide-react";
import { useState } from "react";

const PHONE_NUMBER = "+918799142717";
const PHONE_DISPLAY = "+91 87991 42717";
const WA_MESSAGE = encodeURIComponent("Hi, I want to get consultation for study abroad.");
const WA_LINK = `https://wa.me/918799142717?text=${WA_MESSAGE}`;

export default function FloatingButtons() {
    const [callLabel, setCallLabel] = useState(false);
    const [waLabel, setWaLabel] = useState(false);

    return (
        <div className="fixed bottom-6 right-5 z-[999] flex flex-col items-end gap-3">
            {/* WhatsApp Button */}
            <div className="flex items-center gap-2 justify-end">
                {/* Label */}
                <div
                    className={`bg-white text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg border border-slate-100 transition-all duration-300 whitespace-nowrap ${waLabel
                            ? "opacity-100 translate-x-0 pointer-events-auto"
                            : "opacity-0 translate-x-3 pointer-events-none"
                        }`}
                >
                    <span className="text-green-500 mr-1">●</span> Chat on WhatsApp
                </div>

                {/* Button */}
                <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setWaLabel(true)}
                    onMouseLeave={() => setWaLabel(false)}
                    onFocus={() => setWaLabel(true)}
                    onBlur={() => setWaLabel(false)}
                    aria-label="Chat on WhatsApp"
                    className="relative flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-xl transition-all duration-200 hover:scale-110 active:scale-95"
                    style={{ width: "52px", height: "52px" }}
                >
                    {/* Pulse ring */}
                    <span
                        className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25"
                        aria-hidden="true"
                    />
                    {/* WhatsApp SVG icon */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 32 32"
                        className="relative z-10 w-6 h-6 fill-white"
                        aria-hidden="true"
                    >
                        <path d="M16 0C7.163 0 0 7.163 0 16c0 2.824.74 5.476 2.035 7.773L0 32l8.418-2.008A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.26 13.26 0 01-6.75-1.846l-.482-.286-4.995 1.192 1.218-4.872-.316-.503A13.237 13.237 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.266-9.978c-.396-.198-2.344-1.156-2.708-1.287-.363-.132-.627-.198-.89.198-.264.396-1.023 1.287-1.254 1.551-.23.264-.462.297-.858.099-.396-.198-1.673-.617-3.187-1.966-1.178-1.05-1.974-2.346-2.206-2.742-.23-.396-.024-.61.174-.807.179-.178.396-.462.594-.693.198-.231.264-.396.396-.66.132-.264.066-.495-.033-.693-.099-.198-.89-2.146-1.22-2.94-.32-.77-.649-.666-.89-.678-.23-.011-.495-.013-.759-.013-.264 0-.693.099-.1056.495-.363.396-1.386 1.353-1.386 3.3s1.419 3.83 1.617 4.093c.199.264 2.793 4.265 6.768 5.98.946.408 1.685.651 2.261.834.95.302 1.815.26 2.499.157.762-.113 2.344-.957 2.676-1.882.33-.924.33-1.716.23-1.882-.099-.165-.363-.264-.759-.462z" />
                    </svg>
                </a>
            </div>

            {/* Call Button */}
            <div className="flex items-center gap-2 justify-end">
                {/* Label */}
                <div
                    className={`bg-white text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg border border-slate-100 transition-all duration-300 whitespace-nowrap ${callLabel
                            ? "opacity-100 translate-x-0 pointer-events-auto"
                            : "opacity-0 translate-x-3 pointer-events-none"
                        }`}
                >
                    <span className="text-emerald-500 mr-1">●</span> {PHONE_DISPLAY}
                </div>

                {/* Button */}
                <a
                    href={`tel:${PHONE_NUMBER}`}
                    onMouseEnter={() => setCallLabel(true)}
                    onMouseLeave={() => setCallLabel(false)}
                    onFocus={() => setCallLabel(true)}
                    onBlur={() => setCallLabel(false)}
                    aria-label={`Call us at ${PHONE_DISPLAY}`}
                    className="relative flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-xl transition-all duration-200 hover:scale-110 active:scale-95 call-btn-glow"
                    style={{ width: "52px", height: "52px" }}
                >
                    {/* Pulse ring */}
                    <span
                        className="absolute inset-[-6px] rounded-full border-2 border-blue-400/40 animate-pulse"
                        aria-hidden="true"
                    />
                    <Phone size={20} className="relative z-10" aria-hidden="true" />
                </a>
            </div>
        </div>
    );
}
