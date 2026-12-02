import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { directions } from "@/data/directions";
import { frequentPrices, orderSteps } from "@/data/order";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Как проходит ремонт в Мытищах | АРМ+" },
  description:
    "Как проходит заказ в АРМ Плюс: звонок, осмотр, цена до разборки. Если объём вырос — звонят и ждут согласия. Мытищи, Челюскинская.",
  alternates: { canonical: "/kak-prohodit" },
  openGraph: {
    title: "Как проходит ремонт в Мытищах | АРМ+",
    description:
      "Звонок, осмотр, цена до разборки. Дополнительная работа — после звонка и согласия. АРМ Плюс, Мытищи.",
  },
};

export default function OrderPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <PageIntro
        eyebrow={`${site.fullName} · ${site.city}`}
        title="Как проходит ремонт"
        description="От звонка до выдачи один порядок для коммерческого транспорта, легковых и малярки. Цену называют до разборки."
      />

      <ol className="mt-14 space-y-8">
        {orderSteps.map((step, index) => (
          <li key={step.title} className="flex gap-5">
            <span className="mt-1 text-sm font-semibold text-brand-gold">
              {index + 1}
            </span>
            <div>
              <h2 className="text-xl font-semibold text-brand-white">{step.title}</h2>
              <p className="mt-2 text-base leading-relaxed text-brand-silver">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-14">
        <h2 className="text-xl font-semibold text-brand-white">
          Цены, которые спрашивают чаще всего
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-brand-silver">
          По ним обычно сравнивают сервис. Остальные работы зависят от машины,
          их называют после осмотра.
        </p>
        <ul className="mt-6 space-y-3">
          {frequentPrices.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex flex-col gap-1 rounded-2xl border border-brand-silver/15 px-5 py-4 transition-colors hover:border-brand-gold/40 sm:flex-row sm:items-center sm:justify-between"
              >
                <span>
                  <span className="block font-semibold text-brand-white">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-sm text-brand-silver">
                    {item.note}
                  </span>
                </span>
                <span className="font-semibold text-brand-gold">{item.price}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-semibold text-brand-white">Куда везти машину</h2>
        <ul className="mt-4 space-y-3">
          {directions.map((d) => (
            <li key={d.slug}>
              <Link
                href={`/${d.slug}`}
                className="block rounded-2xl border border-brand-silver/15 px-5 py-4 hover:border-brand-gold/40"
              >
                <span className="font-semibold text-brand-white">{d.title}</span>
                <span className="mt-1 block text-sm text-brand-silver">{d.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-14 flex flex-wrap gap-4">
        <a
          href={`tel:${site.phoneTel}`}
          className="inline-flex rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-black hover:bg-brand-amber"
        >
          {site.phoneDisplay}
        </a>
        <Link
          href="/contacts"
          className="inline-flex rounded-full border border-brand-silver/35 px-6 py-3 text-sm font-semibold text-brand-white hover:border-brand-gold hover:text-brand-gold"
        >
          Адрес и что сказать
        </Link>
      </div>
    </article>
  );
}
