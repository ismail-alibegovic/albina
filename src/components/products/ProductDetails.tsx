import { getLocale, getTranslations } from "next-intl/server";
import { denomination, denominationLabel, type Product } from "@/data/products";

/** Verified product data, transcribed from the matching albina.ba product page. */
export default async function ProductDetails({ product: p }: { product: Product }) {
  const t = await getTranslations("product");
  const locale = (await getLocale()) as "en" | "bs";
  const o = p.official;
  const pack = p.family === "can" ? t("canPack") : o.packaging;
  const rows: [string, string][] = [
    [t("denomination"), denominationLabel[denomination[p.slug]][locale]],
    [t("volume"), o.volume],
    [t("packaging"), pack],
    [t("range"), o.range],
    [t("shelfLife"), t("months")],
    [t("barcode"), o.barcode],
  ];

  return (
    <section data-nav="dark" className="bg-paper px-[var(--gutter)] py-[clamp(64px,8vw,120px)] text-ink">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="display text-[clamp(2.6rem,5vw,4.5rem)]">{t("details")}</h2>
          {o.fruitContent && (
            <p className="mt-6 text-xl font-semibold">
              {t("fruitContent")}: <span lang="en">{o.fruitContent.replace(/^Fruit content /i, "").replace(/\.$/, "")}</span>
            </p>
          )}
          <h3 className="mt-8 font-display text-xl font-bold uppercase tracking-wide">
            {t("ingredients")} <span className="ml-1 font-sans text-xs font-semibold normal-case tracking-normal opacity-60">({t("ingredientsSource")})</span>
          </h3>
          <p className="prose-albina mt-3" lang="en">
            {o.ingredients}
          </p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <dl className="border-t-2 border-ink">
            {rows.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 border-b border-ink/20 py-3.5">
                <dt className="text-sm font-semibold opacity-70">{k}</dt>
                <dd className="text-right font-display text-xl font-bold tabular-nums md:text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
          <a href={o.sourceUrl} target="_blank" rel="noopener" className="link-underline mt-5 inline-block text-sm font-semibold">
            {t("source")} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
