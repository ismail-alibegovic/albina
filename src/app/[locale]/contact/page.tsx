import type { Metadata, Viewport } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { contact } from "@/data/products";
import PageHero from "@/components/layout/PageHero";
import type { Locale } from "@/i18n/routing";
import { pageMeta } from "@/lib/site";

/** Status bar matches the colour at the top of this page. */
export const viewport: Viewport = { themeColor: "#FA6448" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.contact" });
  return pageMeta({ locale: locale as Locale, href: "/contact", title: t("title"), description: t("lead") });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.contact");
  const tb = await getTranslations("business");
  const rows = [
    { label: t("phone"), value: contact.phone, href: contact.phoneHref, color: "#FB7A15" },
    { label: t("email"), value: contact.email, href: `mailto:${contact.email}`, color: "#FA6448" },
    { label: t("web"), value: contact.groupWeb, href: contact.groupWebHref, color: "#5E1F68" },
  ];
  return (
    <>
      <PageHero title={t("title")} lead={t("lead")} color="#FA6448" products={["peach-330ml", "sour-cherry-apple-1l", "junior-peach-200ml"]} />
      <section data-nav="dark" className="bg-paper px-[var(--gutter)] py-[clamp(80px,10vw,150px)]">
        <ul className="border-t-2 border-ink">
          {rows.map((r) => (
            <li key={r.label} className="border-b border-ink/20">
              <a href={r.href} className="group flex flex-col gap-2 py-8 md:flex-row md:items-baseline md:justify-between" target={r.href.startsWith("http") ? "_blank" : undefined} rel="noopener">
                <span className="text-sm font-semibold opacity-70">{r.label}</span>
                <span className="display break-all text-[clamp(2rem,6vw,5.5rem)] transition-colors duration-300 group-hover:text-[var(--c)]" style={{ "--c": r.color } as React.CSSProperties}>
                  {r.value}
                </span>
              </a>
            </li>
          ))}
          <li className="flex flex-col gap-2 border-b border-ink/20 py-8 md:flex-row md:items-baseline md:justify-between">
            <span className="text-sm font-semibold opacity-70">{t("address")}</span>
            <address className="display text-[clamp(1.8rem,3.6vw,3.5rem)] not-italic md:text-right">
              {contact.company}
              <br />
              {contact.street}, {contact.city}
              <br />
              {contact.country[locale as "en" | "bs"]}
            </address>
          </li>
        </ul>
        <a href={`mailto:${contact.email}?subject=${encodeURIComponent(tb("enquirySubject"))}`} className="btn mt-12">
          {tb("cta")}
          <span className="btn-dot" />
        </a>
      </section>
    </>
  );
}
