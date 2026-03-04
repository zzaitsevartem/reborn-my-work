import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Features from "@/components/Features/Features";
import Reviews from "@/components/Reviews/Reviews";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";
import Link from "next/link";

function Services() {
  const servicesList = [
    { title: "Замена экрана", price: "от 1500 ₽" },
    { title: "Замена аккумулятора", price: "от 900 ₽" },
    { title: "Ремонт после воды", price: "от 2000 ₽" },
    { title: "Ремонт разъема питания", price: "от 1200 ₽" },
    { title: "Сложный BGA ремонт", price: "от 3500 ₽" },
    { title: "Восстановление данных", price: "от 1000 ₽" },
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-[1200px] mx-auto px-5 flex flex-col gap-16">
        <div className="text-center max-w-[600px] mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Популярные <span className="text-gradient">услуги</span>
          </h2>
          <p className="text-text-secondary text-lg">
            Точные цены уточняйте у мастера после бесплатной диагностики
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[900px] mx-auto w-full">
          {servicesList.map((srv, idx) => (
            <div key={idx} className="glass rounded-2xl flex items-center justify-between p-6 hover:bg-[var(--theme-glass-hover)] hover:-translate-y-0.5 transition-all duration-300">
              <span className="font-semibold text-text-primary">{srv.title}</span>
              <div className="flex-1 border-b border-dashed border-[var(--theme-divider)] mx-4 relative top-1" />
              <span className="font-bold text-accent-cyan text-lg">{srv.price}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link
            href="/services"
            className="btn-gradient px-10 py-4 rounded-2xl text-base font-bold"
          >
            Посмотреть список всех услуг
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <Features />
      <Services />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
