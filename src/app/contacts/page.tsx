import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Адрес автосервиса в Мытищах — Челюскинская | АРМ+" },
  description: `${site.fullName}, ${site.city}: ${site.addressLine}. ${site.landmark}. ${site.phoneDisplay}, ${site.hours.toLowerCase()}.`,
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <PageIntro
        eyebrow={site.city}
        title="Адрес автосервиса в Мытищах"
        description={`${site.landmark}. ${site.addressLine}, ${site.hours.toLowerCase()}.`}
      />

      <div className="mt-12 space-y-8 rounded-3xl border border-brand-silver/15 bg-black/20 p-8">
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-brand-silver uppercase">
            Адрес
          </h2>
          <p className="mt-2 text-lg text-brand-white">{site.addressLine}</p>
          <p className="mt-1 text-sm text-brand-silver">
            {site.city}, {site.region}
          </p>
          <p className="mt-2 text-sm text-brand-silver">{site.landmark}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-brand-silver uppercase">
            Телефон
          </h2>
          <a
            href={`tel:${site.phoneTel}`}
            className="mt-2 inline-block text-2xl font-semibold text-brand-gold hover:text-brand-amber"
          >
            {site.phoneDisplay}
          </a>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-brand-silver uppercase">
            Время работы
          </h2>
          <p className="mt-2 text-lg text-brand-white">{site.hours}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-brand-silver uppercase">
            Что назвать по телефону
          </h2>
          <p className="mt-2 text-base leading-relaxed text-brand-silver">
            Марку. Для Touareg — поколение GP, NF, FL или CR. Для коммерческого
            транспорта — Transit, Ducato, Sprinter, Crafter или близкую модель.
            Что случилось и удобный день. Если нужна покраска, скажите, какая
            панель битая.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 border-t border-brand-silver/10 pt-8">
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-black hover:bg-brand-amber"
          >
            Открыть на Яндекс Картах
          </a>
          <Link
            href="/services"
            className="inline-flex rounded-full border border-brand-silver/35 px-6 py-3 text-sm font-semibold text-brand-white hover:border-brand-gold hover:text-brand-gold"
          >
            Все работы
          </Link>
        </div>
      </div>
    </div>
  );
}
