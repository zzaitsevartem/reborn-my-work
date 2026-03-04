"use client";

import { useState } from "react";
import Link from "next/link";

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errors, setErrors] = useState<{ name?: string, phone?: string, message?: string }>({});

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const formElements = e.target as HTMLFormElement;
        const name = (formElements.elements.namedItem('name') as HTMLInputElement).value.trim();
        const phone = (formElements.elements.namedItem('phone') as HTMLInputElement).value.trim();
        const message = (formElements.elements.namedItem('message') as HTMLTextAreaElement).value.trim();


        const newErrors: { name?: string, phone?: string, message?: string } = {};
        if (name.length < 2) newErrors.name = "Имя должно содержать минимум 2 символа";


        const phoneRegex = /^(\+?7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
        if (!phoneRegex.test(phone)) newErrors.phone = "Введите корректный номер телефона РФ";

        if (message.length < 5) newErrors.message = "Сообщение должно содержать минимум 5 символов";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        setIsSubmitting(true);

        try {
            const currentDate = new Date().toISOString();
            const res = await fetch('/api/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: currentDate, name, phone, message, date: currentDate })
            });

            if (res.ok) {
                setSuccess(true);
                formElements.reset();
                setTimeout(() => setSuccess(false), 5000);
            } else {
                alert("Ошибка соединения с сервером. Попробуйте еще раз.");
            }
        } catch (error) {
            console.error(error);
            alert("Не удалось отправить заявку. Пожалуйста, попробуйте позже или свяжитесь с нами напрямую.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contacts" className="py-24 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-purple/[0.03] to-transparent" />
            <div className="max-w-[1200px] mx-auto px-5 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-5">
                            Свяжитесь с <span className="text-gradient">нами</span>
                        </h2>
                        <p className="text-text-secondary text-lg leading-relaxed mb-10 max-w-[480px]">
                            Оставьте заявку, и наш менеджер свяжется с вами в течение 5 минут для уточнения деталей.
                            Или напишите нам в мессенджеры для мгновенного ответа.
                        </p>

                        <div className="flex flex-col gap-4">
                            <a
                                href="https://wa.me/+79283217762"
                                target="_blank"
                                rel="noreferrer"
                                className="glass flex items-center gap-4 p-4 rounded-2xl hover:bg-[#25d366]/10 hover:border-[#25d366]/30 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-[#25d366]/15 flex items-center justify-center text-[#25d366] shrink-0">
                                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                </div>
                                <div>
                                    <span className="block font-semibold group-hover:text-[#25d366] transition-colors">WhatsApp</span>
                                    <span className="text-sm text-text-muted">+7 (928) 321-77-62</span>
                                </div>
                            </a>

                            <a
                                href="https://t.me/zzaitsevartem"
                                target="_blank"
                                rel="noreferrer"
                                className="glass flex items-center gap-4 p-4 rounded-2xl hover:bg-[#2AABEE]/10 hover:border-[#2AABEE]/30 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-[#2AABEE]/15 flex items-center justify-center text-[#2AABEE] shrink-0">
                                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                                    </svg>
                                </div>
                                <div>
                                    <span className="block font-semibold group-hover:text-[#2AABEE] transition-colors">Telegram</span>
                                    <span className="text-sm text-text-muted">@fonmarket</span>
                                </div>
                            </a>

                            <a
                                href="https://max.ru/u/f9LHodD0cOK5H8S8C5gKp6sQrzCejQTibCWZox29wi8IbQZeKRDaKX7JGCo"
                                target="_blank"
                                rel="noreferrer"
                                className="glass flex items-center gap-4 p-4 rounded-2xl hover:bg-[#FF8C00]/10 hover:border-[#FF8C00]/30 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-[#FF8C00]/15 flex items-center justify-center text-[#FF8C00] shrink-0">
                                    <img src="/general/MAX.svg" alt="MAX" className="w-7 h-7" />
                                </div>
                                <div>
                                    <span className="block font-semibold group-hover:text-[#FF8C00] transition-colors">MAX</span>
                                    <span className="text-sm text-text-muted">Профиль на MAX</span>
                                </div>
                            </a>
                        </div>
                    </div>

                    <div className="glass-strong rounded-3xl p-8 md:p-10 min-h-[560px] flex flex-col justify-center transition-all duration-500 overflow-hidden">
                        {success ? (
                            <div className="flex flex-col items-center justify-center text-center animate-pulse-glow py-12">
                                <div className="w-24 h-24 rounded-full bg-accent-lime/20 flex items-center justify-center text-accent-lime text-5xl mb-8 shadow-[0_0_30px_rgba(132,204,22,0.4)]">
                                    ✓
                                </div>
                                <h3 className="text-3xl font-bold mb-4">Спасибо за заявку!</h3>
                                <p className="text-text-secondary text-lg max-w-[300px]">Мы уже получили ваше сообщение и свяжемся с вами в ближайшее время.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
                                <h3 className="text-xl font-bold mb-2">Заполните форму</h3>

                                <div>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            placeholder="Ваше имя"
                                            className={`w-full px-5 py-4 rounded-xl border ${errors.name ? 'border-red-500 bg-red-500/5' : 'bg-[var(--theme-input-bg)] border-[var(--theme-input-border)]'} text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-cyan/50 focus:bg-[var(--theme-glass-hover)] transition-all duration-300`}
                                            onChange={() => setErrors(prev => ({ ...prev, name: undefined }))}
                                        />
                                    </div>
                                    {errors.name && <p className="text-red-500 text-sm mt-1.5 ml-1">{errors.name}</p>}
                                </div>

                                <div>
                                    <div className="relative">
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            placeholder="Ваш телефон"
                                            className={`w-full px-5 py-4 rounded-xl border ${errors.phone ? 'border-red-500 bg-red-500/5' : 'bg-[var(--theme-input-bg)] border-[var(--theme-input-border)]'} text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-cyan/50 focus:bg-[var(--theme-glass-hover)] transition-all duration-300`}
                                            onChange={() => setErrors(prev => ({ ...prev, phone: undefined }))}
                                        />
                                    </div>
                                    {errors.phone && <p className="text-red-500 text-sm mt-1.5 ml-1">{errors.phone}</p>}
                                </div>

                                <div>
                                    <div className="relative">
                                        <textarea
                                            id="message"
                                            name="message"
                                            placeholder="Кратко опишите проблему"
                                            rows={3}
                                            className={`w-full px-5 py-4 rounded-xl border ${errors.message ? 'border-red-500 bg-red-500/5' : 'bg-[var(--theme-input-bg)] border-[var(--theme-input-border)]'} text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-cyan/50 focus:bg-[var(--theme-glass-hover)] transition-all duration-300 resize-none`}
                                            onChange={() => setErrors(prev => ({ ...prev, message: undefined }))}
                                        />
                                    </div>
                                    {errors.message && <p className="text-red-500 text-sm mt-1.5 ml-1">{errors.message}</p>}
                                </div>

                                <label className="flex items-start gap-3 text-sm text-text-secondary cursor-pointer mt-1">
                                    <input
                                        type="checkbox"
                                        id="consent"
                                        required
                                        className="mt-0.5 w-4 h-4 rounded accent-accent-cyan cursor-pointer"
                                    />
                                    <span>
                                        Согласен с{" "}
                                        <Link href="/privacy" className="text-gradient hover:opacity-80 transition-opacity">
                                            политикой конфиденциальности
                                        </Link>
                                    </span>
                                </label>

                                <button
                                    type="submit"
                                    className="btn-gradient py-4 rounded-xl text-base font-bold disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Отправка..." : "Отправить заявку"}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
