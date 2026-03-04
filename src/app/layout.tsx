import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider/ThemeProvider";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://fonmarket26.ru'),
  title: {
    default: "Фонмаркет - Ремонт телефонов, ноутбуков и планшетов в Ставрополе | Срочный сервисный центр",
    template: "%s | Фонмаркет Ставрополь"
  },
  description: "🏆 Фонмаркет - сервисный центр №1 в Ставрополе. ✅ Срочный ремонт телефонов (iPhone, Android), ноутбуков, планшетов, ПК. Бесплатная диагностика, гарантия до 1 года, оригинальные запчасти. Звоните: +7 (928) 321-77-62. Ремонт от 15 минут!",
  keywords: "ремонт телефонов ставрополь, ремонт iphone ставрополь, сервисный центр ставрополь, ремонт ноутбуков ставрополь, ремонт планшетов ставрополь, замена экрана iphone, замена батареи ставрополь, ремонт компьютеров ставрополь, сервисный центр фонмаркет, ремонт macbook ставрополь, починить телефон ставрополь, срочный ремонт смартфонов, ремонт техники apple ставрополь, ремонт samsung ставрополь, ремонт xiaomi ставрополь, ремонт электроники ставрополь, сервисный центр кулакова 29а, починить ноут ставрополь, ремонт хуавей ставрополь, ремонт хонор ставрополь, ремонт poco ставрополь, ремонт redmi ставрополь, замена стекла на телефоне ставрополь, ремонт айпадов ставрополь, ремонт часов apple watch ставрополь, чистка от пыли ноутбука ставрополь, замена термопасты ставрополь, переустановка windows ставрополь, ремонт материнской платы ставрополь, пайка плат ставрополь, восстановление данных ставрополь, ремонт после залития водой ставрополь, сервисный центр рядом со мной, ремонт телефонов цены ставрополь, недорогой ремонт телефонов ставрополь, ремонт телефонов с гарантией, лучший сервисный центр ставрополь, отзывы сервисный центр ставрополь, качественный ремонт пк, быстрый ремонт телефонов, мастер по ремонту телефонов ставрополь",
  authors: [{ name: "Фонмаркет Ставрополь" }, { name: "Зайцев Сергей Владимирович" }],
  creator: "Фонмаркет",
  publisher: "Фонмаркет Ставрополь",
  category: "technology, local business, repair service",
  classification: "Сервисный центр, Ремонт электроники, IT Услуги",
  generator: "Next.js",
  applicationName: "Фонмаркет",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: 'https://fonmarket26.ru',
    languages: {
      'ru-RU': 'https://fonmarket26.ru',
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: "/general/logofonmbl.webp", sizes: "any" },
      { url: "/general/logofonmbl.webp", type: "image/webp" }
    ],
    shortcut: ["/general/logofonmbl.webp"],
    apple: [
      { url: "/general/logofonmbl.webp", sizes: "180x180", type: "image/webp" }
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/general/logofonmbl.webp',
        color: '#84cc16',
      },
    ],
  },
  manifest: '/manifest.json', // Placeholder if you add one later
  openGraph: {
    title: "Фонмаркет - Ремонт телефонов и техники в Ставрополе",
    description: "Надежный сервисный центр в Ставрополе. ✅ Срочный ремонт iPhone, Android, ПК, ноутбуков. Бесплатная диагностика. Честные цены и гарантия. 📞 +7 (928) 321-77-62",
    url: "https://fonmarket26.ru",
    siteName: "Сервисный центр Фонмаркет",
    images: [
      {
        url: "/general/logofon.webp",
        width: 1200,
        height: 630,
        alt: "Сервисный центр Фонмаркет - Ремонт техники в Ставрополе",
      },
      {
        url: "/general/logofonmbl.webp",
        width: 800,
        height: 800,
        alt: "Фонмаркет Логотип Мобильный",
      }
    ],
    locale: "ru_RU",
    type: "website",
    countryName: "Russia",
    emails: ["info@fonmarket26.ru"], // Example
    phoneNumbers: ["+79283217762"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Фонмаркет - Срочный ремонт техники в Ставрополе",
    description: "Качественный ремонт телефонов, планшетов, ПК и ноутбуков в Ставрополе. Оригинальные запчасти и гарантия до 1 года! Заходите или звоните.",
    images: ["/general/logofon.webp"],
    creator: "@fonmarket26",
  },
  verification: {
    google: "yoursiteverificationcode", // Replace with actual if available
    yandex: "yoursiteverificationcode", // Replace with actual if available
    other: {
      "mailru-verification": ["yourcode"],
    },
  },
  appleWebApp: {
    title: "Фонмаркет",
    statusBarStyle: "black-translucent",
    startupImage: [
      "/general/logofonmbl.webp",
    ],
  },
  other: {
    "geo.placename": "Ставрополь, Ставропольский край, Россия",
    "geo.position": "45.061860;41.925009",
    "geo.region": "RU-STA",
    "ICBM": "45.061860, 41.925009",
    "business:contact_data:street_address": "проспект Кулакова, 29а",
    "business:contact_data:locality": "Ставрополь",
    "business:contact_data:postal_code": "355000",
    "business:contact_data:country_name": "Россия",
    "contact": "+7 (928) 321-77-62",
    "language": "Russian",
    "distribution": "Global",
    "rating": "General",
    "theme-color": "#050505",
    "apple-mobile-web-app-capable": "yes",
    "mobile-web-app-capable": "yes",
    "subject": "Ремонт электроники и мобильной техники",
    "audience": "all",
    "topic": "Ремонт телефонов ноутбуков планшетов компьютеров Apple Samsung Xiaomi Honor Huawei",
    "custom-seo-tag-1": "Ремонт телефонов Ставрополь",
    "custom-seo-tag-2": "Замена дисплея Ставрополь",
    "custom-seo-tag-3": "Замена аккумулятора iPhone Ставрополь",
    "custom-seo-tag-4": "Ремонт материнских плат Ставрополь",
    "custom-seo-tag-5": "Сервисный центр Apple Ставрополь",
    "custom-seo-tag-6": "Ремонт Android Ставрополь",
    "custom-seo-tag-7": "Чистка ноутбуков Ставрополь",
    "custom-seo-tag-8": "Срочный ремонт телефонов 15 минут",
    "custom-seo-tag-9": "Восстановление данных с телефона",
    "custom-seo-tag-10": "Переклейка стекла дисплея Ставрополь",
    "yandex-verification": "max",
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Фонмаркет",
  "image": "https://fonmarket26.ru/general/logofon.webp",
  "@id": "https://fonmarket26.ru",
  "url": "https://fonmarket26.ru",
  "telephone": "+79283217762",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "проспект Кулакова, 29а",
    "addressLocality": "Ставрополь",
    "postalCode": "355000",
    "addressCountry": "RU"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 45.061860,
    "longitude": 41.925009
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "10:00",
    "closes": "20:00"
  },
  "priceRange": "₽₽"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${montserrat.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
