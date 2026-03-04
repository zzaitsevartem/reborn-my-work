"use client";

import { useState } from "react";

const reviews = [
    {
        id: 1,
        name: "Ольга Кайдашова",
        date: "2GIS",
        text: "Всё отлично! Огромное спасибо мастеру за то, что починил ноутбук! ❤ Причем сделал это за какие-то час-полтора",
        rating: 5,
    },
    {
        id: 2,
        name: "Кирилл Камардин",
        date: "Yandex",
        text: "Отличный мастер! Безмерно благодарен. В воскресенье понадобился ремонт ноутбука, обогнал пол района, везде либо закрыто либо не делают. Обратился сюда и всё сделали быстро и качественно (и не дорого 🌞). Огромное спасибо !",
        rating: 5,
    },
    {
        id: 3,
        name: "Даша Гордеева",
        date: "2GIS",
        text: "Всем рекомендую такого мастера как Сергей",
        rating: 5,
    },
    {
        id: 4,
        name: "Александра С.",
        date: "Yandex",
        text: "Спасибо большое Сергею за оперативную и хорошую работу по замене дисплея на айфоне. Принесла телефон и тут же при мне все поменял, заменил и ещё и пленку наклеил. Очень вежливый, внимательный и отзывчивый мастер!",
        rating: 5,
    },
    {
        id: 5,
        name: "Иван Сурмило",
        date: "2GIS",
        text: "Принес айфон на замену экрана и батареи, мастер сделал все на высшем уровне, очень приятный в общении",
        rating: 5,
    },
    {
        id: 6,
        name: "Татьяна Рыкова",
        date: "Yandex",
        text: "Отличный сервис! Помогли разобраться с неполадками телефона в какие-то просто рекордные сроки! Общение с мастером, уровень сервиса - все супер. Большое спасибо!",
        rating: 5,
    },
    {
        id: 7,
        name: "Дарья Емельяненко",
        date: "2GIS",
        text: "Все быстро сделал, очень качественно. Спасибо!",
        rating: 5,
    },
    {
        id: 8,
        name: "Илья Муромец",
        date: "Yandex",
        text: "Сергей реально знает своё дело, доходчиво объясняет, предлагает варианты решения проблемы. Цену за работу не гнёт. Однозначно рекомендую.",
        rating: 5,
    },
    {
        id: 9,
        name: "Иринка",
        date: "2GIS",
        text: "Большая благодарность Сергею! Мастер-волшебник - быстро, качественно. Очень доступная консультация.",
        rating: 5,
    },
    {
        id: 10,
        name: "Анастасия Медянцева",
        date: "Yandex",
        text: "Оперативно и недорого восстановили телефон после падения на кафель (не включался). Собиралась уже идти за новым)) Осталась довольна, спасибо!",
        rating: 5,
    },
    {
        id: 11,
        name: "Татьяна 5665",
        date: "2GIS",
        text: "Быстро и качественно решили проблему с компьютером !!!",
        rating: 5,
    },
    {
        id: 12,
        name: "Евгений Л.",
        date: "Yandex",
        text: "Отличный сервис. Разбился экран планшета. Мастер Сергей весело, умело и быстро собрал из двух один. За что ему большое спасибо.",
        rating: 5,
    },
    {
        id: 13,
        name: "Павел Ткачёв",
        date: "2GIS",
        text: "Очень хороший мастер. Я удивился когда к нему зашли мелкие ребята из соседнего двора как к другу который им помогает",
        rating: 5,
    },
    {
        id: 14,
        name: "Соколов Михаил",
        date: "Yandex",
        text: "Сломалась клавиатура на ноутбуке. Мастер выполнил работу качественно, без нареканий и в срок. Доволен результатом!",
        rating: 5,
    },
    {
        id: 15,
        name: "Валентина Биткина",
        date: "2GIS",
        text: "Сергей много лет помогает с ремонтом телефонов и техники. Большое спасибо мастеру! Рекомендую!!!",
        rating: 5,
    },
    {
        id: 16,
        name: "татьяна н.",
        date: "Yandex",
        text: "Спасибо большое Сергею, всегда поможет, объяснит, что и как с техникой. Цены адекватные, всегда вежливый, лишнего не навязывает.",
        rating: 5,
    },
    {
        id: 17,
        name: "Аннушка Мтс",
        date: "2GIS",
        text: "Обратилась по замене защитной плёнки. Поменяли, быстро, не дорого. Дали кучу полезных советов",
        rating: 5,
    },
    {
        id: 18,
        name: "Людмила",
        date: "Yandex",
        text: "Спасибо! Вам Сергей! Супер мастер в своей сфере! Мне очень помогли! Рекомендую всем!",
        rating: 5,
    },
    {
        id: 19,
        name: "Svetlana .",
        date: "2GIS",
        text: "Шикарный сервис, помогут с любимыми устройствами! Ремонт, замена, поклейка стёкол. Спасибо Сергею за оперативную помощь!",
        rating: 5,
    },
    {
        id: 20,
        name: "Николай Коденко",
        date: "Yandex",
        text: "Отличная мастерская. Ответственно подходит к работе. Быстро диагностику сделал. Обращаюсь не первый раз. РЕКОМЕНДУЮ.",
        rating: 5,
    },
    {
        id: 21,
        name: "Евгений Зиников",
        date: "2GIS",
        text: "Обратился к Сергею помочь перенести информацию со старого телефона на новый. Сделал быстро, провёл консультацию. Спасибо 🤝.",
        rating: 5,
    },
    {
        id: 22,
        name: "Сергей Б.",
        date: "Yandex",
        text: "Прекрасный персонал. Очень внимательные и грамотные специалисты. Помогают с полуслова. Наилучшие рекомендации.",
        rating: 5,
    },
    {
        id: 23,
        name: "Нина",
        date: "2GIS",
        text: "Поймала вирус на телефон, быстро помогли разобраться, всё разъяснили и решили проблему, спасибо большое",
        rating: 5,
    },
    {
        id: 24,
        name: "Irinazinikova1963",
        date: "Yandex",
        text: "Большая благодарность Сергею! Мастер-волшебник - быстро, качественно. Очень доступная консультация.",
        rating: 5,
    },
    {
        id: 25,
        name: "Михаил Заиченко",
        date: "2GIS",
        text: "Отличный мастер, остался очень доволен работой и ценой",
        rating: 5,
    },
    {
        id: 26,
        name: "Екатерина Киселева",
        date: "Yandex",
        text: "Обращаюсь не первый раз, всё нравится. Работу выполняют качественно и быстро, лучшие у нас на районе ❤️",
        rating: 5,
    },
    {
        id: 27,
        name: "Евгения Беспалова",
        date: "2GIS",
        text: "Сергей спасибо! Оперативно и качественно!",
        rating: 5,
    },
    {
        id: 28,
        name: "Екатерина П",
        date: "Yandex",
        text: "Ноутбук долго загружался и зависал. Сергей посоветовал поменять жёсткий диск. Теперь ноут летает. Цена и качество порадовали.",
        rating: 5,
    },
    {
        id: 29,
        name: "ANN",
        date: "Yandex",
        text: "Спасибо Сергею за вторую жизнь для моего ноутбука. За небольшую стоимость перебрал, заменил детали, работает как новенький. Гарантия год.",
        rating: 5,
    },
    {
        id: 30,
        name: "Илья Хорохордин",
        date: "Yandex",
        text: "Провели диагностику и чистку контактов зарядного гнезда, телефон заработал. Денег не взяли. Настоящие знатоки своего дела!",
        rating: 5,
    }
];

export default function Reviews() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextReview = () => setCurrentIndex((prev) => (prev + 1) % reviews.length);
    const prevReview = () => setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

    return (
        <section className="py-24 relative">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
                        Отзывы наших <span className="text-gradient">клиентов</span>
                    </h2>
                    <p className="text-text-secondary text-lg">
                        Более 150 положительных отзывов на Яндекс Картах и 2GIS
                    </p>
                </div>

                <div className="flex items-center gap-4 md:gap-6">
                    <button
                        onClick={prevReview}
                        className="glass w-12 h-12 shrink-0 rounded-full flex items-center justify-center text-text-primary hover:bg-[var(--theme-glass-hover)] transition-all duration-300"
                        aria-label="Previous review"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                    </button>

                    <div className="flex-1 overflow-hidden rounded-3xl">
                        <div
                            className="flex transition-transform duration-500 ease-out"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {reviews.map((review) => (
                                <div key={review.id} className="w-full shrink-0 px-1">
                                    <div className="glass-strong rounded-3xl p-8 md:p-10">
                                        <div className="flex flex-wrap items-center gap-4 mb-6">
                                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-lime flex items-center justify-center text-xl font-bold text-bg-primary">
                                                {review.name.charAt(0)}
                                            </div>
                                            <div className="flex-1 min-w-[120px]">
                                                <h4 className="font-bold text-text-primary">{review.name}</h4>
                                                <span className="text-sm text-text-muted">{review.date}</span>
                                            </div>
                                            <div className="text-amber-400 text-lg tracking-wider">
                                                {"★".repeat(review.rating)}
                                            </div>
                                        </div>
                                        <p className="text-text-secondary leading-relaxed text-base italic">
                                            &ldquo;{review.text}&rdquo;
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={nextReview}
                        className="glass w-12 h-12 shrink-0 rounded-full flex items-center justify-center text-text-primary hover:bg-[var(--theme-glass-hover)] transition-all duration-300"
                        aria-label="Next review"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                    </button>
                </div>

                <div className="flex justify-center gap-2.5 mt-8">
                    {reviews.map((_, idx) => (
                        <button
                            key={idx}
                            className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? "w-8 bg-accent-cyan" : "w-2 bg-[var(--theme-glass-border-strong)] hover:bg-[var(--theme-glass-hover)]"}`}
                            onClick={() => setCurrentIndex(idx)}
                            aria-label={`Go to slide ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
