"use client";

import Link from "next/link";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative pt-16 pb-8 border-t border-[var(--theme-divider)]">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-cyan/40 to-transparent" />

            <div className="max-w-[1200px] mx-auto px-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    <div>
                        <Link href="/" className="text-2xl font-extrabold text-gradient inline-block mb-4">
                            ФОНМАРКЕТ
                        </Link>
                        <p className="text-text-secondary text-sm leading-relaxed mb-5">
                            Сервисный центр №1 в Ставрополе. Качественный ремонт мобильной электроники с гарантией.
                        </p>
                        <div className="flex flex-col gap-2.5">
                            <p className="flex items-center gap-2 text-sm text-text-secondary">
                                <svg className="w-4 h-4 text-accent-cyan shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                </svg>
                                Россия, г. Ставрополь, ул. Кулакова 29а
                            </p>
                            <a href="tel:+79283217762" className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent-cyan transition-colors">
                                <svg className="w-4 h-4 text-accent-cyan shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                </svg>
                                +7 (928) 321-77-62
                            </a>
                        </div>

                        <div className="flex gap-3 mt-5">
                            <a href="https://t.me/+79188613561" target="_blank" rel="noreferrer" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-text-secondary hover:text-[#2AABEE] hover:bg-[#2AABEE]/10 transition-all duration-300" title="Telegram">
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                                </svg>
                            </a>
                            <a href="https://wa.me/+79283217762" target="_blank" rel="noreferrer" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-text-secondary hover:text-[#25d366] hover:bg-[#25d366]/10 transition-all duration-300" title="WhatsApp">
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                            </a>
                            <a href="https://max.ru/u/f9LHodD0cOK5H8S8C5gKp6sQrzCejQTibCWZox29wi8IbQZeKRDaKX7JGCo" target="_blank" rel="noreferrer" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-text-secondary hover:text-[#FF8C00] hover:bg-[#FF8C00]/10 transition-all duration-300" title="MAX">
                                <img src="/general/MAX.svg" alt="MAX" className="w-6 h-6" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-text-primary mb-5">Навигация</h3>
                        <ul className="flex flex-col gap-3">
                            <li>
                                <button onClick={scrollToTop} className="text-sm text-text-secondary hover:text-accent-cyan transition-colors">
                                    Главная
                                </button>
                            </li>
                            <li>
                                <Link href="/services" className="text-sm text-text-secondary hover:text-accent-cyan transition-colors">
                                    Услуги и цены
                                </Link>
                            </li>
                            <li>
                                <a href="tel:+79283217762" className="text-sm text-text-secondary hover:text-accent-cyan transition-colors">
                                    Контакты
                                </a>
                            </li>
                            <li>
                                <Link href="/privacy" className="text-sm text-text-secondary hover:text-accent-cyan transition-colors">
                                    Политика конфиденциальности
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <div className="w-full h-[250px] rounded-2xl overflow-hidden glass">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d704.5449208231915!2d41.92500973195983!3d45.061860069861595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40f90746e74dcab1%3A0xbdc5049f6b549084!2z0KTQvtC90LzQsNGA0LrQtdGCIC0g0KDQtdC80L7QvdGCINGC0LXQu9C10YTQvtC90L7QsiDQuCDQsdGL0YLQvtCy0L7QuSDRgtC10YXQvdC40LrQuA!5e0!3m2!1sru!2sru!4v1748099931787!5m2!1sru!2sru"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Google Maps"
                            />
                        </div>
                    </div>
                </div>

                <div className="border-t border-[var(--theme-divider)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-text-muted text-center md:text-left">
                        © {new Date().getFullYear()} ФОНМАРКЕТ. Все права защищены. <br />
                        ИП Зайцев Сергей Владимирович ОГРНИП 323265100130932
                    </p>
                    <a
                        href="https://zzaitsevartem.github.io/black/"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-xs text-text-muted hover:text-accent-cyan transition-all duration-300 group"
                    >
                        <span>Made with</span>
                        <span className="text-red-500 group-hover:scale-125 transition-transform duration-300 inline-block">❤</span>
                        <span>GloZart</span>
                    </a>
                </div>
            </div>
        </footer>
    );
}
