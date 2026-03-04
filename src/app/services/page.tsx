"use client";

import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import Contact from "@/components/Contact/Contact";

export default function ServicesPage() {
    const allServices = [
        {
            title: "Замена экрана",
            price: "от 1500 ₽",
            description: "Оригинальные дисплеи и качественные аналоги. Время ремонта от 30 минут.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                </svg>
            ),
        },
        {
            title: "Замена аккумулятора",
            price: "от 900 ₽",
            description: "Ваш телефон снова будет держать заряд как новый. Используем АКБ повышенной емкости.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M3.75 18h15A2.25 2.25 0 0021 15.75v-6a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 001.5 9.75v6A2.25 2.25 0 003.75 18z" />
                </svg>
            ),
        },
        {
            title: "Ремонт после воды",
            price: "от 2000 ₽",
            description: "Профессиональная чистка в ультразвуковой ванне и пайка под микроскопом.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                </svg>
            ),
        },
        {
            title: "Ремонт разъемов",
            price: "от 1200 ₽",
            description: "Замена гнезд зарядки, аудио-выходов и слотов для сим-карт.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1012.728 0M12 3v9" />
                </svg>
            ),
        },
        {
            title: "Сложный BGA ремонт",
            price: "от 3500 ₽",
            description: "Перепайка контроллеров питания, аудиокодеков и восстановление памяти.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
                </svg>
            ),
        },
        {
            title: "Восстановление данных",
            price: "от 1000 ₽",
            description: "Достанем фото и контакты даже с безнадежно сломанных устройств.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
                </svg>
            ),
        },
        {
            title: "Замена корпуса",
            price: "от 1800 ₽",
            description: "Ваш гаджет будет выглядеть как только что из магазина.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
            ),
        },
        {
            title: "Чистка и профилактика",
            price: "от 500 ₽",
            description: "Очистка сеток динамиков, разъемов и внутреннего пространства от пыли.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
                </svg>
            ),
        },
        {
            title: "Прошивка / ПО",
            price: "от 1000 ₽",
            description: "Установка приложений, обход блокировок и восстановление системы.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085" />
                </svg>
            ),
        },
    ];

    return (
        <div className="min-h-screen">
            <Header />

            <main>
                <section className="pt-32 pb-16 text-center relative">
                    <div className="absolute top-0 right-[-10%] w-[400px] h-[400px] rounded-full bg-accent-cyan/5 blur-[120px]" />
                    <div className="max-w-[1200px] mx-auto px-5 relative z-10">
                        <h1 className="text-5xl md:text-6xl font-extrabold mb-5">
                            Наши <span className="text-gradient">Услуги</span>
                        </h1>
                        <p className="text-text-secondary text-lg max-w-[550px] mx-auto">
                            Профессиональный ремонт мобильной электроники.
                            Собственный склад запчастей и гарантия на все виды работ до 1 года.
                        </p>
                    </div>
                </section>

                <section className="max-w-[1200px] mx-auto px-5 pb-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {allServices.map((service, idx) => (
                            <div key={idx} className="glass rounded-2xl p-7 group hover:bg-[var(--theme-glass-hover)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(6,182,212,0.1)]">
                                <div className="w-14 h-14 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan mb-5 group-hover:bg-accent-cyan/20 transition-colors duration-300">
                                    {service.icon}
                                </div>
                                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                                <p className="text-text-secondary text-sm leading-relaxed mb-4">{service.description}</p>
                                <div className="text-accent-lime font-bold text-lg">{service.price}</div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="py-16 text-center">
                    <div className="max-w-[1200px] mx-auto px-5">
                        <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Нужна консультация мастера?</h2>
                        <a
                            href="tel:+79283217762"
                            className="btn-gradient inline-block px-10 py-4 rounded-2xl text-base font-bold"
                        >
                            Записаться на диагностику
                        </a>
                    </div>
                </section>
            </main>

            <Contact />
            <Footer />
        </div>
    );
}
