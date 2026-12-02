import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { ServiceCover } from "@/components/ServiceCover";
import {
  directions,
  getDirection,
  worksFor,
  type Direction,
} from "@/data/directions";
import { getServiceBySlug } from "@/data/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return directions.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const direction = getDirection(slug);
  if (!direction) return { title: "Направление" };
  return {
    title: { absolute: direction.seoTitle },
    description: direction.seoDescription,
    openGraph: {
      title: direction.seoTitle,
      description: direction.seoDescription,
    },
    alternates: { canonical: `/${direction.slug}` },
  };
}

export default async function DirectionPage({ params }: Props) {
  const { slug } = await params;
  const direction = getDirection(slug);
  if (!direction) notFound();

  const featured = direction.featuredSlug
    ? getServiceBySlug(direction.featuredSlug)
    : undefined;
  const works = worksFor(direction);
  const others = directions.filter((d) => d.slug !== direction.slug);
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: direction.answers.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <article className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <nav className="text-sm text-brand-silver">
        <Link href="/" className="hover:text-brand-gold">
          Главная
        </Link>
        <span className="mx-2 text-brand-silver/50">/</span>
        <span className="text-brand-white">{direction.nav}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
        <DirectionMedia direction={direction} />
        <div className="space-y-6">
          <PageIntro
            align="left"
            eyebrow={`${site.fullName} · ${site.city}`}
            title={direction.title}
            description={direction.summary}
          />
          {direction.classNote ? (
            <p className="text-sm leading-relaxed text-brand-silver">
              {direction.classNote}
            </p>
          ) : null}
          <ul className="space-y-3 rounded-2xl border border-brand-silver/15 bg-black/20 p-6">
            {direction.points.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-brand-silver">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {direction.priceLabel ? (
            <p className="text-sm text-brand-silver">
              Работы{" "}
              <span className="font-semibold text-brand-gold">
                {direction.priceLabel}
              </span>
            </p>
          ) : null}
        </div>
      </div>

      <section className="mt-14 grid gap-8 border-t border-brand-silver/10 pt-10 md:grid-cols-3">
        {direction.answers.map((item) => (
          <div key={item.question}>
            <h2 className="text-lg font-semibold text-brand-white">{item.question}</h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-silver">{item.answer}</p>
          </div>
        ))}
      </section>

      <div className="mt-14 max-w-3xl space-y-4">
        {direction.body.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed text-brand-silver">
            {paragraph}
          </p>
        ))}
      </div>

      {featured ? (
        <section className="mt-14">
          <h2 className="text-2xl font-semibold text-brand-white">
            Очередь на Volkswagen Touareg
          </h2>
          <Link
            href={`/services/${featured.slug}`}
            className="group mt-6 grid overflow-hidden rounded-2xl border border-brand-gold/30 bg-black/20 transition-colors hover:border-brand-gold md:grid-cols-2"
          >
            <ServiceCover
              service={featured}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="flex flex-col gap-3 p-6">
              <h3 className="text-xl font-semibold text-brand-white group-hover:text-brand-gold">
                {featured.title}
              </h3>
              <p className="text-sm leading-relaxed text-brand-silver">
                {featured.summary}
              </p>
              {featured.priceLabel ? (
                <p className="text-sm font-semibold text-brand-gold">
                  {featured.priceLabel}
                </p>
              ) : null}
              <span className="text-xs font-semibold tracking-wide text-brand-amber uppercase">
                Открыть очередь Touareg
              </span>
            </div>
          </Link>
        </section>
      ) : null}

      {works.length > 0 ? (
        <section className="mt-14">
          <h2 className="text-2xl font-semibold text-brand-white">
            {direction.worksHeading}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {works.map((work) => (
              <li key={work.slug}>
                <Link
                  href={`/services/${work.slug}`}
                  className="group flex h-full flex-col gap-2 rounded-2xl border border-brand-silver/15 bg-black/20 p-5 transition-colors hover:border-brand-gold/40"
                >
                  <h3 className="text-lg font-semibold text-brand-white group-hover:text-brand-gold">
                    {work.title}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-brand-silver">
                    {work.summary}
                  </p>
                  {work.priceLabel ? (
                    <p className="text-sm font-semibold text-brand-gold">
                      {work.priceLabel}
                    </p>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <aside className="mt-14 rounded-3xl border border-brand-gold/25 bg-brand-gold/5 px-6 py-8 sm:px-8">
        <p className="text-base leading-relaxed text-brand-white">
          {site.estimateRule}
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={`tel:${site.phoneTel}`}
            className="inline-flex rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-black hover:bg-brand-amber"
          >
            {site.phoneDisplay}
          </a>
          <Link
            href="/kak-prohodit"
            className="inline-flex rounded-full border border-brand-silver/35 px-6 py-3 text-sm font-semibold text-brand-white hover:border-brand-gold hover:text-brand-gold"
          >
            Как проходит ремонт
          </Link>
        </div>
      </aside>

      <section className="mt-14">
        <h2 className="text-sm font-semibold tracking-[0.16em] text-brand-silver uppercase">
          В этом же цехе
        </h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/${item.slug}`}
                className="block rounded-2xl border border-brand-silver/15 px-5 py-4 transition-colors hover:border-brand-gold/40"
              >
                <p className="font-semibold text-brand-white">{item.nav}</p>
                <p className="mt-1 text-sm text-brand-silver">{item.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function DirectionMedia({ direction }: { direction: Direction }) {
  if (direction.image) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-3xl border border-brand-silver/20">
        <Image
          src={direction.image}
          alt={direction.imageAlt ?? direction.title}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          unoptimized
        />
      </div>
    );
  }

  const names = ["Transit", "Ducato", "Sprinter", "Crafter"];
  return (
    <div className="flex aspect-video flex-col justify-between rounded-3xl border border-brand-silver/20 bg-black/30 p-6 sm:p-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-brand-silver uppercase">
        Лёгкий коммерческий класс
      </p>
      <ul className="grid grid-cols-2 gap-3">
        {names.map((name) => (
          <li
            key={name}
            className="rounded-xl border border-brand-gold/30 px-3 py-3 text-sm font-semibold text-brand-white"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
