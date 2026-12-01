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

const description = `${site.fullName} — бокс в ${site.cityIn}, территория бетонного завода. ${site.landmark}. Кузов фургонов и грузовиков, Volkswagen Touareg и текущий ремонт. ${site.hours}.`;

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: `${site.fullName} — ${site.tagline.toLowerCase()} в ${site.cityIn}`,
    template: `%s · ${site.name} · ${site.city}`,
  },
  description,
  robots: { index: true, follow: true },
  verification: { yandex: site.yandexVerification },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: site.fullName,
    title: `${site.fullName} — ${site.tagline.toLowerCase()} в ${site.cityIn}`,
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
