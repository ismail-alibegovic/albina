"use client";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { flavours, type Product } from "@/data/products";
import { FlavourArt } from "@/components/illustrations/Fruit";

/** Flavour-coloured product block used by the explorer and related-product rows. */
export default function ProductCard({ product: p, onActive }: { product: Product; onActive?: (slug: string | null) => void }) {
  const tp = useTranslations("product");
  const locale = useLocale() as "en" | "bs";
  const f = flavours[p.flavour];
  return (
    <Link
      href={{ pathname: "/products/[slug]", params: { slug: p.slug } }}
      className="group relative flex aspect-[3/4] flex-col overflow-hidden outline-offset-[-6px]"
      style={{ background: f.color, color: f.ink }}
      onPointerEnter={() => onActive?.(p.slug)}
      onPointerLeave={() => onActive?.(null)}
      onFocus={() => onActive?.(p.slug)}
      onBlur={() => onActive?.(null)}
    >
      <span
        aria-hidden
        className="absolute right-[-8%] top-[-6%] w-[62%] scale-[0.55] opacity-70 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:rotate-[24deg] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100"
      >
        <FlavourArt flavour={p.flavour} piece={0} className="w-full" />
      </span>
      <span aria-hidden className="absolute bottom-[-18%] left-[-14%] w-[44%] scale-0 transition-transform delay-75 duration-700 ease-[var(--ease-out-soft)] group-hover:scale-100">
        <FlavourArt flavour={p.flavour} piece={1} className="w-full" />
      </span>
      <span className="relative flex flex-1 items-center justify-center pt-6">
        <Image
          src={p.image}
          alt=""
          width={p.width}
          height={p.height}
          sizes="(max-width:768px) 40vw, (max-width:1280px) 26vw, 20vw"
          loading="lazy"
          className="product-shadow h-[78%] w-auto transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-4 group-hover:-rotate-6 group-hover:scale-[1.04]"
        />
      </span>
      <span className="relative flex items-end justify-between gap-2 p-4 md:p-5">
        <span>
          <span className="display block text-[clamp(1.5rem,2.4vw,2.4rem)]">{f.name[locale]}</span>
          <span className="mt-1 block text-xs font-semibold opacity-80 md:text-sm">{tp(`family.${p.family}`)}</span>
        </span>
        <span className="font-display text-lg font-bold">{p.volume}</span>
      </span>
    </Link>
  );
}
