import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { contact, flavours, getProduct, otherFormats, products, related } from "@/data/products";
import ProductHero from "@/components/products/ProductHero";
import ProductDetails from "@/components/products/ProductDetails";
import RelatedProducts from "@/components/products/RelatedProducts";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const t = await getTranslations({ locale, namespace: "product" });
  const name = flavours[p.flavour].name[locale as "en" | "bs"];
  return {
    title: `${name} ${p.volume}`,
    description: `${p.official.description} ${p.official.fruitContent ?? ""} ${t(`family.${p.family}`)}.`.trim(),
    openGraph: { images: [p.image] },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const p = getProduct(slug);
  if (!p) notFound();
  const t = await getTranslations("product");
  const f = flavours[p.flavour];
  const name = f.name[locale as "en" | "bs"];
  const subject = encodeURIComponent(`${t("enquiry", { name: `Albina ${name} ${p.volume}` })}`);

  return (
    <>
      <ProductHero product={p} />
      <ProductDetails product={p} />
      <RelatedProducts title="otherFormats" items={otherFormats(p)} />
      <RelatedProducts title="related" items={related(p)} />
      <section data-nav={f.inkIsLight ? "light" : "dark"} className="px-[var(--gutter)] py-[clamp(72px,10vw,150px)]" style={{ background: f.color, color: f.ink }}>
        <p className="display max-w-5xl text-[clamp(2.8rem,7vw,7rem)]">{t("enquiry", { name: `${name} ${p.volume}` })}</p>
        <a
          href={`mailto:${contact.email}?subject=${subject}`}
          className="btn mt-10"
          style={{ "--btn-bg": f.ink, "--btn-fg": f.color, "--btn-dot": f.light } as React.CSSProperties}
        >
          {t("enquiryCta")}
          <span className="btn-dot" />
        </a>
      </section>
    </>
  );
}
