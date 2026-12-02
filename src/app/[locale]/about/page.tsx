import type { Metadata, Viewport } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMeta } from "@/lib/site";
import PageHero from "@/components/layout/PageHero";

/** Status bar matches the colour at the top of this page. */
export const viewport: Viewport = { themeColor: "#FB7A15" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.about" });
  return pageMeta({ locale: locale as Locale, href: "/about", title: t("title"), description: t("intro") });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.about");
  const tv = await getTranslations("values");
  const tn = await getTranslations("nav");
  const values = ["quality", "service", "environment"] as const;

  return (
    <>
      <PageHero title={t("title")} color="#FB7A15" products={["peach-1l", "orange-330ml", "junior-orange-200ml"]} />

      <section data-nav="dark" className="bg-paper px-[var(--gutter)] py-[clamp(64px,8vw,120px)]">
        <div className="grid gap-10 lg:grid-cols-12">
          <p className="text-[clamp(1.4rem,1.1rem+1.2vw,2.2rem)] font-semibold leading-[1.25] lg:col-span-7">{t("intro")}</p>
          <div className="flex flex-col gap-5 lg:col-span-4 lg:col-start-9">
            <p className="prose-albina">{t("p2")}</p>
            <p className="prose-albina">{t("p3")}</p>
          </div>
        </div>
      </section>

      <section data-nav="dark" className="bg-cream px-[var(--gutter)] py-[clamp(56px,7vw,100px)]">
        <h2 className="display text-[clamp(2.4rem,4.5vw,4rem)]">{t("valuesTitle")}</h2>
        <ul className="mt-8 grid gap-8 border-t border-ink/20 pt-8 md:grid-cols-3">
          {values.map((v, i) => (
            <li key={v}>
              <h3 className="display text-3xl md:text-4xl" style={{ color: ["#E85D0C", "#5E1F68", "#2F7A36"][i] }}>
                {tv(`${v}.title`)}
              </h3>
              <p className="mt-3 leading-relaxed">{tv(`${v}.text`)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section data-nav="light" className="relative overflow-hidden bg-grape px-[var(--gutter)] py-[clamp(64px,8vw,120px)] text-cream">
        <p aria-hidden className="display pointer-events-none absolute -right-[2vw] bottom-[-0.12em] text-[30vw] leading-none text-[#6d2a78]">
          2019
        </p>
        <div className="relative max-w-2xl">
          <h2 className="display text-[clamp(2.6rem,5vw,4.5rem)]">{t("familyTitle")}</h2>
          <p className="prose-albina mt-6 text-lg">{t("family1")}</p>
          <p className="prose-albina mt-4 text-lg">{t("family2")}</p>
          <Link href="/products" className="btn mt-8" style={{ "--btn-bg": "var(--color-cream)", "--btn-fg": "var(--color-grape)", "--btn-dot": "var(--color-pineapple)" } as React.CSSProperties}>
            {tn("products")}
            <span className="btn-dot" />
          </Link>
        </div>
      </section>
    </>
  );
}
