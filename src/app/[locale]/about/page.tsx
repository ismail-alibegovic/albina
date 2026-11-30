import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import PageHero from "@/components/layout/PageHero";
import TextReveal from "@/components/motion/TextReveal";
import BrandWall from "@/components/home/BrandWall";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: t("about") };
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
      <PageHero title={t("title")} color="#FB7A15" products={["peach-1l", "orange-330ml", "junior-orange-200ml", "red-grape-1l"]} />

      <section data-nav="dark" className="bg-paper px-[var(--gutter)] py-[clamp(80px,10vw,160px)]">
        <div className="grid gap-12 lg:grid-cols-12">
          <p className="text-[clamp(1.5rem,1.1rem+1.6vw,2.6rem)] font-semibold leading-[1.2] lg:col-span-8">{t("intro")}</p>
          <div className="flex flex-col gap-6 lg:col-span-5 lg:col-start-8">
            <p className="prose-albina">{t("p2")}</p>
            <p className="prose-albina">{t("p3")}</p>
          </div>
        </div>
      </section>

      <section data-nav="dark" className="bg-cream">
        <ul className="border-t border-ink/20">
          {values.map((v, i) => (
            <li key={v} className="grid items-baseline gap-4 border-b border-ink/20 px-[var(--gutter)] py-10 md:grid-cols-12">
              <h2 className="display md:col-span-7" style={{ fontSize: "clamp(3rem, 8vw, 8.5rem)", color: ["#E85D0C", "#5E1F68", "#2F8A3C"][i] }}>
                {tv(`${v}.title`)}
              </h2>
              <div className="md:col-span-4 md:col-start-9">
                <p className="prose-albina">{tv(`${v}.text`)}</p>
                {v === "environment" && <p className="prose-albina mt-4">{t("environment2")}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section data-nav="light" className="relative overflow-hidden bg-grape px-[var(--gutter)] py-[clamp(80px,10vw,160px)] text-cream">
        <p aria-hidden className="display pointer-events-none absolute -right-[2vw] bottom-[-0.1em] text-[38vw] leading-none text-[#6d2a78]">2019</p>
        <div className="relative max-w-3xl">
          <TextReveal as="h2" className="display text-[clamp(3rem,7vw,7rem)]" lines={[t("familyTitle")]} />
          <p className="prose-albina mt-8 text-lg">{t("family1")}</p>
          <p className="prose-albina mt-5 text-lg">{t("family2")}</p>
          <Link href="/products" className="btn mt-10" style={{ "--btn-bg": "var(--color-cream)", "--btn-fg": "var(--color-grape)", "--btn-dot": "var(--color-pineapple)" } as React.CSSProperties}>
            {tn("products")}
            <span className="btn-dot" />
          </Link>
        </div>
      </section>

      <BrandWall />
    </>
  );
}
