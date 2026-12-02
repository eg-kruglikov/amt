import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { YandexMetrika } from "@/components/YandexMetrika";
import { getBaseUrl } from "@/lib/baseUrl";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Автосервис в Мытищах — ремонт и малярка | АРМ+";
const description =
  "АРМ Плюс в Мытищах: ремонт коммерческого транспорта, ремонт легковых и малярная мастерская. Смету называем до разборки. Челюскинская, ежедневно 9:00–19:00.";

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    absolute: title,
  },
  description,
  robots: { index: true, follow: true },
  verification: { yandex: site.yandexVerification },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: site.fullName,
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-brand-obsidian font-sans text-brand-white">
        <LocalBusinessJsonLd />
        <YandexMetrika />
        <noscript>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://mc.yandex.ru/watch/${site.metrikaId}`}
              style={{ position: "absolute", left: "-9999px" }}
              alt=""
            />
          </div>
        </noscript>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
