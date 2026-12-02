import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { directions } from "@/data/directions";
import { frequentPrices, orderSteps } from "@/data/order";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="relative isolate w-full min-h-[min(88vh,40rem)] overflow-hidden border-b border-brand-silver/10 sm:min-h-[min(90vh,44rem)]">
        {/* unoptimized: без /_next/image — иначе после замены hero.webp с тем же именем часто отдаётся старый кэш */}
        <Image
          src="/images/hero/hero.webp"
          alt={`${site.fullName} — ${site.tagline.toLowerCase()} в ${site.cityIn}`}
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
          unoptimized
        />
        {/* Затемнение для читаемости текста: слева плотнее, справа фото просвечивает */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-obsidian via-brand-obsidian/88 to-brand-obsidian/35 sm:via-brand-obsidian/80 sm:to-brand-obsidian/25"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-obsidian/90 via-transparent to-black/40"
          aria-hidden
        />
        <div className="relative z-10 mx-auto flex min-h-[min(88vh,40rem)] w-full max-w-6xl flex-col justify-center px-4 py-16 sm:min-h-[min(90vh,44rem)] sm:px-6 sm:py-20 lg:py-24">
          <div className="max-w-xl space-y-6 drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)]">
            <p className="text-sm tracking-[0.22em] text-brand-silver uppercase">
              {site.city} · {site.region}
            </p>
            <p className="text-sm font-medium text-brand-gold/95 sm:text-base">
              {site.fullName}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-brand-white sm:text-5xl lg:text-[2.75rem] lg:leading-[1.12] xl:text-5xl xl:leading-tight 2xl:text-6xl 2xl:leading-tight">
              Автосервис в Мытищах
            </h1>
            <p className="text-lg leading-relaxed text-brand-silver sm:text-xl sm:leading-relaxed">
              Ремонт легковых автомобилей, коммерческого транспорта, а также
              кузовной ремонт.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="#napravleniya"
                className="inline-flex items-center justify-center rounded-full bg-brand-gold px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-brand-amber"
              >
                С чем приехали
              </Link>
              <Link
                href="/contacts"
                className="inline-flex items-center justify-center rounded-full border border-white/35 bg-black/20 px-7 py-3.5 text-sm font-semibold text-brand-white backdrop-blur-sm transition-colors hover:border-brand-gold hover:text-brand-gold"
              >
                Запись и контакты
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-brand-silver/10">
        <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-3">
          <li>
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-silver uppercase">
              Время
            </p>
            <p className="mt-1 text-base font-medium text-brand-white">
              {site.hours}
            </p>
          </li>
          <li>
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-silver uppercase">
              Как добраться
            </p>
            <p className="mt-1 text-base font-medium text-brand-white">
              {site.landmark}
            </p>
          </li>
          <li>
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-silver uppercase">
              Смета
            </p>
            <p className="mt-1 text-base font-medium text-brand-white">
              До начала разборки
            </p>
          </li>
        </ul>
      </section>

      <section
        id="napravleniya"
        className="mx-auto max-w-6xl scroll-mt-24 space-y-10 px-4 py-16 sm:px-6"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-2xl font-semibold text-brand-white md:text-3xl">
            С чем приехали
          </h2>
          <Link
            href="/services"
            className="text-sm font-semibold text-brand-gold hover:text-brand-amber"
          >
            Все услуги →
          </Link>
        </div>
        <ul className="grid gap-6 lg:grid-cols-3">
          {directions.map((d) => (
            <li key={d.slug}>
              <Link
                href={`/${d.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-brand-silver/15 bg-black/20 p-6 transition-colors hover:border-brand-gold/40"
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-brand-gold uppercase">
                  {d.nav}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-brand-white group-hover:text-brand-gold">
                  {d.cardTitle}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-silver">
                  {d.summary}
                </p>
                <span className="mt-5 text-xs font-medium tracking-wide text-brand-amber uppercase">
                  Подробнее
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-brand-silver/10">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-brand-white md:text-3xl">
                Цены, которые спрашивают чаще всего
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-silver">
                По ним обычно сравнивают сервис. Остальное зависит от машины
                и называется после осмотра.
              </p>
            </div>
            <Link
              href="/kak-prohodit"
              className="text-sm font-semibold text-brand-gold hover:text-brand-amber"
            >
              Как проходит ремонт →
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {frequentPrices.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block h-full rounded-2xl border border-brand-silver/15 bg-black/20 p-5 transition-colors hover:border-brand-gold/40"
                >
                  <p className="text-sm text-brand-silver">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-brand-gold">
                    {item.price}
                  </p>
                  <p className="mt-2 text-sm text-brand-silver">{item.note}</p>
                </Link>
              </li>
            ))}
          </ul>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {orderSteps.map((step, index) => (
              <li key={step.title}>
                <p className="text-sm font-semibold text-brand-gold">
                  {index + 1}. {step.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-brand-silver">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-brand-silver/10 bg-black/20">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="rounded-3xl border border-brand-gold/25 bg-brand-gold/5 px-8 py-10 text-center md:px-14">
            <h2 className="text-2xl font-semibold text-brand-white md:text-3xl">
              Записаться в {site.cityIn}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-brand-silver">
              {site.hours}. {site.addressLine}. {site.landmark}.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={`tel:${site.phoneTel}`}
                className="inline-flex rounded-full bg-brand-gold px-8 py-3 text-sm font-semibold text-black hover:bg-brand-amber"
              >
                {site.phoneDisplay}
              </a>
              <Link
                href="/contacts"
                className="inline-flex rounded-full border border-brand-white/30 px-8 py-3 text-sm font-semibold text-brand-white hover:border-brand-gold hover:text-brand-gold"
              >
                Контакты
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
