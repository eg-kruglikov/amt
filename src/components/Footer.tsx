import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-brand-silver/15 bg-black/25">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <div className="space-y-3">
          <Image
            src="/images/logo/logo.webp"
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-28 w-28"
          />
          <p className="text-sm leading-relaxed text-brand-silver">
            Кузов и покраска, ремонт Volkswagen Touareg, обслуживание легковых
            и коммерческого транспорта. Есть шиномонтаж.
          </p>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-brand-white">Навигация</p>
          <ul className="space-y-2 text-sm text-brand-silver">
            <li>
              <Link href="/services" className="hover:text-brand-gold">
                Услуги
              </Link>
            </li>
            <li>
              <Link href="/contacts" className="hover:text-brand-gold">
                Адрес и телефон
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-brand-white">
            {site.city}, {site.region}
          </p>
          <p className="text-sm text-brand-silver">{site.addressLine}</p>
          <p className="text-sm text-brand-silver">{site.landmark}</p>
          <p className="text-sm text-brand-silver">{site.hours}</p>
          <a
            href={`tel:${site.phoneTel}`}
            className="inline-block text-sm font-medium text-brand-gold hover:text-brand-amber"
          >
            {site.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="border-t border-brand-silver/10 py-4 text-center text-xs text-brand-silver/80">
        © {year} {site.fullName}. {site.tagline}, {site.city}.
      </div>
    </footer>
  );
}
