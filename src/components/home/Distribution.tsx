import { getLocale, getTranslations } from "next-intl/server";
import { contact } from "@/data/products";

/** Partnerships page body: official partner copy and aluminium-can benefits from albina.ba. */
export default async function Distribution() {
  const t = await getTranslations("partnersPage");
  const tb = await getTranslations("business");
  const locale = (await getLocale()) as "en" | "bs";
  const cans = t.raw("cans") as string[];
  const mail = `mailto:${contact.email}?subject=${encodeURIComponent(tb("enquirySubject"))}`;

  return (
    <section data-nav="dark" className="bg-paper px-[var(--gutter)] py-[clamp(64px,8vw,120px)] text-ink">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xl font-semibold leading-snug md:text-2xl">{t("promise")}</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="display text-3xl">{t("samplesTitle")}</h2>
              <p className="mt-3 leading-relaxed">{t("samples")}</p>
            </div>
            <div>
              <h2 className="display text-3xl">{t("supportTitle")}</h2>
              <p className="mt-3 leading-relaxed">{t("support")}</p>
            </div>
          </div>
          <a href={mail} className="btn mt-10">
            {tb("cta")}
            <span className="btn-dot" />
          </a>
          <p className="mt-5 text-sm opacity-80">
            {contact.company}, {contact.street}, {contact.city}, {contact.country[locale]} —{" "}
            <a className="link-underline font-semibold" href={contact.phoneHref}>
              {contact.phone}
            </a>
          </p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="display text-3xl md:text-4xl">{t("cansTitle")}</h2>
          <ul className="mt-6 space-y-4 border-t border-ink/20 pt-6">
            {cans.map((c, i) => (
              <li key={i} className="flex gap-4 leading-relaxed">
                <span aria-hidden className="mt-2 h-3 w-3 shrink-0 rounded-full" style={{ background: ["#FB7A15", "#FA6448", "#FDBE03", "#5E1F68", "#C9D44A", "#C0102F"][i] }} />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
