import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { contact } from "@/data/products";
import Logo from "@/components/ui/Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import BackToTop from "./BackToTop";

const STRIPES = ["#FB7A15", "#FA6448", "#FDBE03", "#5E1F68", "#C9D44A", "#FB9C12", "#C0102F"];

export default function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const locale = useLocale() as "en" | "bs";

  return (
    <footer data-nav="light" className="bg-ink text-cream">
      <div aria-hidden className="flex h-2 w-full">
        {STRIPES.map((c) => (
          <span key={c} className="flex-1" style={{ background: c }} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 px-[var(--gutter)] pb-10 pt-14 sm:gap-x-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:pt-16">
        <div className="col-span-2 sm:col-span-1">
          <Logo className="h-11 w-auto" ink="var(--color-cream)" />
          <address className="mt-6 not-italic leading-relaxed opacity-85">
            {contact.company}
            <br />
            {contact.street}
            <br />
            {contact.city}, {contact.country[locale]}
          </address>
        </div>
        <nav aria-label={t("explore")}>
          <h2 className="eyebrow mb-4 text-pineapple">{t("explore")}</h2>
          <ul className="space-y-1 sm:space-y-2">
            <li><Link className="link-underline inline-block py-1.5 sm:py-0" href="/products">{tn("products")}</Link></li>
            <li><Link className="link-underline inline-block py-1.5 sm:py-0" href="/about">{tn("about")}</Link></li>
            <li><Link className="link-underline inline-block py-1.5 sm:py-0" href="/partners">{tn("partners")}</Link></li>
            <li><Link className="link-underline inline-block py-1.5 sm:py-0" href="/contact">{tn("contact")}</Link></li>
          </ul>
        </nav>
        <div className="col-span-2 order-last sm:order-none sm:col-span-1">
          <h2 className="eyebrow mb-4 text-pineapple">{t("contact")}</h2>
          <ul className="space-y-1 sm:space-y-2">
            <li><a className="link-underline inline-block py-1.5 sm:py-0" href={contact.phoneHref}>{contact.phone}</a></li>
            <li><a className="link-underline inline-block py-1.5 sm:py-0" href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a className="link-underline inline-block py-1.5 sm:py-0" href={contact.groupWebHref} rel="noopener" target="_blank">{contact.groupWeb}</a></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-4 text-pineapple">{t("follow")}</h2>
          <ul className="space-y-1 sm:space-y-2">
            <li><a className="link-underline inline-block py-1.5 sm:py-0" href={contact.instagram} target="_blank" rel="noopener">Instagram</a></li>
            <li><a className="link-underline inline-block py-1.5 sm:py-0" href={contact.facebook} target="_blank" rel="noopener">Facebook</a></li>
          </ul>
          <LanguageSwitcher className="mt-6 text-xl sm:mt-8" />
        </div>
      </div>
      <div className="flex flex-col gap-3 border-t border-cream/15 px-[var(--gutter)] pt-6 pb-[calc(24px+var(--safe-bottom))] text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:gap-y-2">
        <span className="opacity-75">{t("rights")}</span>
        <span className="opacity-75 sm:flex-1">{t("concept")}</span>
        <BackToTop label={t("top")} />
      </div>
    </footer>
  );
}
