import { getLocale, getTranslations } from "next-intl/server";
import { flavours, type Product } from "@/data/products";
import TextReveal from "@/components/motion/TextReveal";

/** Verified product data, transcribed from the matching albina.ba product page. */
export default async function ProductDetails({ product: p }: { product: Product }) {
  const t = await getTranslations("product");
  const locale = await getLocale();
  const f = flavours[p.flavour];
  const o = p.official;
  // Unambiguous spec values are localised; legal text (description, ingredients) stays as published.
  const bs: Record<string, string> = {
    "Fruit Juice": "Voćni sok",
    "Soft Carbonated Drink": "Gazirano bezalkoholno piće",
    "Aluminium can": "Aluminijska limenka",
    "12 months": "12 mjeseci",
  };
  const l = (v: string) => (locale === "bs" ? (bs[v] ?? v) : v);
  const rows: [string, string][] = [
    [t("type"), l(o.productType)],
    [t("packaging"), l(o.packaging)],
    [t("range"), o.range],
    [t("volume"), o.volume],
    [t("shelfLife"), l(o.shelfLife)],
    [t("barcode"), o.barcode],
  ];

  return (
    <section data-nav="dark" className="bg-paper px-[var(--gutter)] py-[clamp(80px,10vw,150px)] text-ink">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <TextReveal as="h2" className="display text-[clamp(3rem,6vw,6rem)]" lines={[t("details")]} />
          <p className="mt-8 font-display text-3xl font-bold uppercase" lang="en" style={{ color: f.inkIsLight ? f.color : f.deep }}>
            {o.productName}
          </p>
          <p className="mt-3 text-xl font-semibold" lang="en">
            {o.description}
          </p>
          {o.fruitContent && (
            <p className="mt-1 text-xl" lang="en">
              {o.fruitContent}
            </p>
          )}
          <h3 className="mt-10 font-display text-xl font-bold uppercase tracking-wide">{t("ingredients")}</h3>
          <p className="prose-albina mt-3" lang="en">
            {o.ingredients}
          </p>
          {locale === "bs" && <p className="mt-6 max-w-md text-sm opacity-70">{t("noteIngredients")}</p>}
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <dl className="border-t-2 border-ink">
            {rows.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 border-b border-ink/20 py-4">
                <dt className="text-sm font-semibold opacity-70">{k}</dt>
                <dd className={`text-right font-display text-2xl font-bold ${k === t("barcode") ? "tabular-nums tracking-wide" : ""}`}>{v}</dd>
              </div>
            ))}
          </dl>
          <a href={o.sourceUrl} target="_blank" rel="noopener" className="link-underline mt-6 inline-block text-sm font-semibold">
            {t("source")} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
