import { getTranslations } from "next-intl/server";
import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";

export default async function RelatedProducts({ title, items }: { title: "otherFormats" | "related"; items: Product[] }) {
  if (!items.length) return null;
  const t = await getTranslations("product");
  return (
    <section data-nav="dark" className="bg-paper px-[var(--gutter)] pb-[clamp(56px,7vw,100px)]">
      <h2 className="display border-t-2 border-ink pt-7 text-[clamp(2rem,4vw,3.5rem)]">{t(title)}</h2>
      <ul className="mt-6 grid grid-cols-2 md:grid-cols-4">
        {items.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
