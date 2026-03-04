import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export const metadata = {
    title: "Политика конфиденциальности - Фонмаркет",
    description: "Политика конфиденциальности сервисного центра Фонмаркет.",
};

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen">
            <Header />

            <div className="max-w-[800px] mx-auto px-5 pt-32 pb-16">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-10">
                    Политика <span className="text-gradient">конфиденциальности</span>
                </h1>

                <div className="glass-strong rounded-3xl p-8 md:p-10 space-y-6 text-text-secondary leading-relaxed">
                    <p className="text-text-muted text-sm">Последнее обновление: {new Date().toLocaleDateString('ru-RU')}</p>

                    <div>
                        <h2 className="text-xl font-bold text-text-primary mb-3">1. Общие положения</h2>
                        <p>
                            Настоящая политика конфиденциальности определяет порядок обработки персональных данных и меры по
                            обеспечению безопасности персональных данных, предпринимаемые ИП Зайцев Сергей Владимирович
                            (далее — Оператор).
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-text-primary mb-3">2. Какие данные мы собираем</h2>
                        <p className="mb-3">Мы собираем следующие персональные данные:</p>
                        <ul className="list-disc list-inside space-y-1 ml-2">
                            <li>Имя;</li>
                            <li>Контактный телефон;</li>
                            <li>Любая другая информация, которую вы добровольно предоставляете в поле &quot;Сообщение&quot;.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-text-primary mb-3">3. Цели сбора данных</h2>
                        <p>
                            Мы используем ваши данные исключительно для связи с вами, уточнения деталей ремонта вашей техники
                            и оказания заявленных услуг сервисного центра «Фонмаркет».
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-text-primary mb-3">4. Защита информации</h2>
                        <p>
                            Оператор принимает все необходимые организационные и технические меры для защиты персональных
                            данных Пользователя от неправомерного или случайного доступа, уничтожения, изменения,
                            блокирования, копирования, распространения, а также от иных неправомерных действий
                            третьих лиц.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-text-primary mb-3">5. Заполнение контактной формы</h2>
                        <p>
                            Оставляя заявку в контактной форме на сайте, вы даете свое согласие на обработку персональных данных
                            в соответствии с положениями Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных».
                        </p>
                    </div>

                    <div className="pt-4">
                        <Link
                            href="/"
                            className="btn-gradient inline-block px-8 py-3 rounded-xl text-sm font-bold"
                        >
                            ← Вернуться на главную
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
