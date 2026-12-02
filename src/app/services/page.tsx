import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { directions, worksFor } from "@/data/directions";
import { getServiceBySlug } from "@/data/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Услуги автосервиса в Мытищах | АРМ Плюс" },
  description:
    "Услуги АРМ Плюс в Мытищах: ремонт коммерческого транспорта, ремонт легковых, малярная мастерская от 2 500 ₽/час. Смета до разборки.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <PageIntro
        eyebrow={site.city}
        title="Услуги трёх направлений"
        description="Ремонт коммерческого транспорта, ремонт легковых и малярная мастерская. У фиксированных работ указана цена."
      />
      <div className="mt-14 space-y-16">
        {directions.map((direction) => {
          const featured = direction.featuredSlug
            ? getServiceBySlug(direction.featuredSlug)
            : undefined;
          const works = worksFor(direction);
          return (
            <section key={direction.slug}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-brand-gold uppercase">
                    {direction.nav}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-brand-white">
                    {direction.title}
                  </h2>
                </div>
                <Link
                  href={`/${direction.slug}`}
                  className="text-sm font-semibold text-brand-gold hover:text-brand-amber"
                >
                  Страница направления →
                </Link>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-brand-silver">
                {direction.summary}
              </p>
              {direction.priceLabel ? (
                <p className="mt-3 text-sm font-semibold text-brand-gold">
                  {direction.priceLabel}
                </p>
              ) : null}
              {featured ? (
                <Link
                  href={`/services/${featured.slug}`}
                  className="mt-6 block rounded-2xl border border-brand-gold/30 p-5 transition-colors hover:border-brand-gold"
                >
                  <p className="text-xs font-semibold tracking-[0.14em] text-brand-gold uppercase">
                    Отдельная очередь
                  </p>
                  <p className="mt-2 text-lg font-semibold text-brand-white">
                    {featured.title}
                  </p>
                  <p className="mt-1 text-sm text-brand-silver">
                    {featured.summary}
                  </p>
                  {featured.priceLabel ? (
                    <p className="mt-2 text-sm font-semibold text-brand-gold">
                      {featured.priceLabel}
                    </p>
                  ) : null}
                </Link>
              ) : null}
              {works.length > 0 ? (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {works.map((work) => (
                    <li key={work.slug}>
                      <Link
                        href={`/services/${work.slug}`}
                        className="block rounded-xl border border-brand-silver/15 px-4 py-3 text-sm text-brand-white transition-colors hover:border-brand-gold/40 hover:text-brand-gold"
                      >
                        {work.title}
                        {work.priceLabel ? (
                          <span className="mt-1 block text-xs font-medium text-brand-silver">
                            {work.priceLabel}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}
