import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { OrangeSlice } from "@/components/illustrations/Fruit";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section data-nav="dark" className="relative flex min-h-[90svh] flex-col items-start justify-center overflow-hidden bg-pineapple px-[var(--gutter)] pt-32">
      <p className="display text-[clamp(6rem,30vw,22rem)] text-ink">404</p>
      <h1 className="mt-4 max-w-xl text-2xl font-semibold">{t("title")}</h1>
      <Link href="/" className="btn mt-8">
        {t("cta")}
        <span className="btn-dot" />
      </Link>
      <OrangeSlice className="pointer-events-none absolute -right-24 top-1/4 w-[50vw] max-w-[520px]" />
    </section>
  );
}
