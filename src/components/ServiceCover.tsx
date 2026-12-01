import Image from "next/image";
import type { Service } from "@/data/services";

type ServiceCoverProps = {
  service: Pick<Service, "title" | "image" | "priceLabel">;
  sizes: string;
  priority?: boolean;
  rounded?: boolean;
};

export function ServiceCover({
  service,
  sizes,
  priority = false,
  rounded = false,
}: ServiceCoverProps) {
  const frame = rounded
    ? "overflow-hidden rounded-3xl border border-brand-silver/20"
    : "border-b border-brand-silver/10";

  if (service.image) {
    return (
      <div className={`relative aspect-video w-full ${frame}`}>
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover"
          priority={priority}
          sizes={sizes}
          unoptimized
        />
      </div>
    );
  }

  return (
    <div
      className={`flex aspect-video w-full flex-col justify-end bg-brand-gold/10 p-6 ${frame}`}
    >
      <p className="text-xs font-semibold tracking-[0.18em] text-brand-silver uppercase">
        Стоимость работ
      </p>
      <p className="mt-2 text-2xl font-semibold text-brand-gold">
        {service.priceLabel}
      </p>
    </div>
  );
}
