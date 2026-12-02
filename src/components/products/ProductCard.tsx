"use client";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { flavours, type Product } from "@/data/products";
import { FlavourArt } from "@/components/illustrations/Fruit";
import { rememberCatalogVisit } from "@/lib/catalog-nav";

/** Flavour-coloured product block for the catalogue and related-product rows. */
export default function ProductCard({ product: p, fromCatalog = false }: { product: Product; fromCatalog?: boolean }) {
  const tp = useTranslations("product");
  const locale = useLocale() as "en" | "bs";
  const f = flavours[p.flavour];
  return (
    <Link
      href={{ pathname: "/products/[slug]", params: { slug: p.slug } }}
      onClick={fromCatalog ? () => rememberCatalogVisit(p.slug) : undefined}
      className="tap-target group relative flex aspect-[3/4] flex-col overflow-hidden outline-offset-[-6px]"
      style={{ background: f.color, color: f.ink }}
    >
      <span
        aria-hidden
        className="absolute right-[-8%] top-[-6%] w-[52%] scale-[0.7] opacity-80 transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-[14deg] group-hover:scale-90 motion-reduce:transition-none"
      >
        <FlavourArt flavour={p.flavour} piece={0} className="w-full" />
      </span>
      <span className="relative flex flex-1 items-center justify-center pt-5">
        <Image
          src={p.image}
          alt=""
          width={p.width}
          height={p.height}
          sizes="(max-width:768px) 40vw, (max-width:1280px) 26vw, 20vw"
          loading="lazy"
          className="product-shadow w-auto transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-2 group-hover:-rotate-2 motion-reduce:transition-none"
          style={{ height: p.family === "junior" ? "66%" : p.family === "carton" ? "84%" : "78%" }}
        />
      </span>
      <span className="relative flex items-end justify-between gap-2 p-4 md:p-5">
        <span>
          <span className="display block text-[clamp(1.4rem,2.2vw,2.2rem)]">{f.name[locale]}</span>
          <span className="mt-1 block text-xs font-semibold opacity-80 md:text-sm">{tp(`family.${p.family}`)}</span>
        </span>
        <span className="font-display text-lg font-bold">{p.volume}</span>
      </span>
    </Link>
  );
}
