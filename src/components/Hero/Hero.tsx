"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Hero() {
    const [isOpen, setIsOpen] = useState(true);

    useEffect(() => {
        const checkTime = () => {
            const hour = new Date().getHours();
            setIsOpen(hour >= 10 && hour < 19);
        };
        checkTime();
        const interval = setInterval(checkTime, 60000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-accent-cyan/10 blur-[120px] animate-float" />
            <div className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-accent-lime/8 blur-[150px] animate-float-delayed" />
            <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] rounded-full bg-accent-purple/6 blur-[100px] animate-pulse-glow" />

            <div className="max-w-[1200px] mx-auto px-5 relative z-10 w-full">
                <div className="max-w-[720px]">
                    <div className={`inline-flex items-center gap-3 glass rounded-full px-5 py-2.5 mb-8 ${!isOpen ? "border-red-500/30" : "border-accent-lime/20"}`}>
                        <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${isOpen ? "bg-accent-lime shadow-[0_0_10px_rgba(132,204,22,0.6)]" : "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]"}`} />
                        <span className="text-sm text-text-secondary">
                            {isOpen ? "Работаем с 10:00 до 19:00" : "Сейчас закрыто (Работаем с 10:00 до 19:00)"}
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
                        Ремонт техники <br />
                        в Ставрополе <br />
                        <span className="text-gradient">с гарантией</span>
                    </h1>

                    <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-10 max-w-[560px]">
                        Профессиональный ремонт телефонов, планшетов и ноутбуков. Возвращаем вашу любимую электронику к жизни быстро и качественно.
                    </p>

                    <div className="flex flex-wrap gap-4 mb-16">
                        <a
                            href="tel:+79283217762"
                            className="btn-gradient px-8 py-4 rounded-2xl text-base font-bold"
                        >
                            Вызвать мастера
                        </a>
                        <Link
                            href="/services"
                            className="glass hover:bg-[var(--theme-glass-hover)] px-8 py-4 rounded-2xl text-base font-semibold text-text-primary transition-all duration-300"
                        >
                            Наши услуги
                        </Link>
                    </div>

                    <div className="flex flex-wrap gap-6 md:gap-0">
                        {[
                            { value: "1000+", label: "Довольных клиентов" },
                            { value: "15 мин", label: "Среднее время диагностики" },
                            { value: "1 год", label: "Гарантия на работу" },
                        ].map((stat, i) => (
                            <div key={i} className="flex items-center gap-6">
                                {i > 0 && <div className="hidden md:block w-px h-12 bg-[var(--theme-divider)] mr-6" />}
                                <div>
                                    <div className="text-2xl md:text-3xl font-bold text-gradient">{stat.value}</div>
                                    <div className="text-sm text-text-muted mt-1">{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
