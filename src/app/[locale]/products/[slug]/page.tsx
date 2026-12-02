import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { contact, descriptor, denomination, denominationLabel, flavours, getProduct, otherFormats, products, related } from "@/data/products";
import { pageMeta } from "@/lib/site";
import ProductHero from "@/components/products/ProductHero";
import ProductDetails from "@/components/products/ProductDetails";
import RelatedProducts from "@/components/products/RelatedProducts";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));
}

/** Status bar takes the product's flavour colour, which is the top of the page. */
export async function generateViewport({ params }: { params: Promise<Params> }): Promise<Viewport> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { themeColor: flavours[p.flavour].color } : {};
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const t = await getTranslations({ locale, namespace: "product" });
  const loc = locale as Locale;
  const name = flavours[p.flavour].name[loc];
  const title = `${name} — ${t(`family.${p.family}`)} ${p.volume}`;
  const description = `${denominationLabel[denomination[p.slug]][loc]}, ${p.volume}. ${descriptor(p, loc)}.`;
  return pageMeta({
    locale: loc,
    href: { pathname: "/products/[slug]", params: { slug } },
    title,
    description,
    image: { url: p.image, width: p.width, height: p.height, alt: `Albina ${name}` },
  });
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const p = getProduct(slug);
  if (!p) notFound();
  const t = await getTranslations("product");
  const f = flavours[p.flavour];
  const name = f.name[locale as Locale];
  const subject = encodeURIComponent(`${t("enquiry")} Albina ${name} ${p.volume}`);

  return (
    <>
      <ProductHero product={p} />
      <ProductDetails product={p} />
      <RelatedProducts title="otherFormats" items={otherFormats(p)} />
      <RelatedProducts title="related" items={related(p)} />
      <section data-nav="light" className="bg-ink px-[var(--gutter)] py-[clamp(64px,8vw,110px)] text-cream">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="display text-[clamp(2.4rem,5vw,4.5rem)]">{t("enquiry")}</h2>
            <p className="mt-4 text-lg opacity-90">{t("enquiryText")}</p>
          </div>
          <a
            href={`mailto:${contact.email}?subject=${subject}`}
            className="btn"
            style={{ "--btn-bg": "var(--color-cream)", "--btn-fg": "var(--color-ink)", "--btn-dot": f.color } as React.CSSProperties}
          >
            {t("enquiryCta")}
            <span className="btn-dot" />
          </a>
        </div>
      </section>
    </>
  );
}
