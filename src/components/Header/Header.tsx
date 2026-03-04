"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider/ThemeProvider";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--theme-bg-secondary)] border-b border-[var(--theme-divider)] py-2 md:py-3 shadow-lg shadow-black/5 transition-all duration-300">
            <div className="max-w-[1200px] mx-auto px-5 flex items-center justify-between">
                <Link href="/" className="relative z-10 flex items-center">
                    <Image
                        src="/general/logofon.webp"
                        alt="Логотип Фонмаркет"
                        width={170}
                        height={100}
                        className="hidden md:block object-contain logo-dynamic"
                        priority
                        style={theme === 'dark' ? { filter: "brightness(0) invert(1)" } : { filter: "brightness(0)" }}
                    />
                    <Image
                        src="/general/logofonmbl.webp"
                        alt="Логотип Фонмаркет"
                        width={45}
                        height={35}
                        className="block md:hidden object-contain"
                        priority
                    />
                </Link>

                <div className="flex items-center gap-4">


                    <button
                        className="md:hidden relative z-10 w-8 h-6 flex flex-col justify-between"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={`block w-full h-0.5 bg-[var(--theme-text-primary)] rounded transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-[10px]" : ""}`} />
                        <span className={`block w-full h-0.5 bg-[var(--theme-text-primary)] rounded transition-all duration-300 ${isMenuOpen ? "opacity-0 scale-0" : ""}`} />
                        <span className={`block w-full h-0.5 bg-[var(--theme-text-primary)] rounded transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-[10px]" : ""}`} />
                    </button>

                    <nav className={`md:flex items-center gap-8 ${isMenuOpen ? "fixed inset-0 bg-[var(--theme-overlay-strong)] backdrop-blur-xl flex flex-col items-center justify-center gap-8 z-[5]" : "hidden"}`}>
                        <Link
                            href="/services"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-[var(--theme-text-secondary)] hover:text-[var(--theme-text-primary)] transition-colors duration-300 text-lg md:text-sm font-medium"
                        >
                            Услуги
                        </Link>
                        <Link
                            href="/privacy"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-[var(--theme-text-secondary)] hover:text-[var(--theme-text-primary)] transition-colors duration-300 text-lg md:text-sm font-medium"
                        >
                            Политика
                        </Link>
                        <a
                            href="tel:+79283217762"
                            className="btn-gradient px-6 py-2.5 rounded-xl text-sm font-semibold"
                        >
                            Связаться
                        </a>
                        <button
                            onClick={toggleTheme}
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-text-secondary hover:text-accent-cyan hover:bg-[var(--theme-glass-bg)] transition-colors z-10"
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? (
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                                </svg>
                            )}
                        </button>
                    </nav>

                </div>
            </div>
        </header>
    );
}
