import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHero from "@/components/layout/PageHero";
import ProductExplorer from "@/components/home/ProductExplorer";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.products" });
  return { title: t("title"), description: t("lead") };
}

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.products");
  return (
    <>
      <PageHero title={t("title")} lead={t("lead")} color="#FDBE03" products={["orange-1l", "pineapple-330ml", "junior-red-grape-200ml", "bitter-soda-330ml"]} />
      <ProductExplorer syncUrl />
    </>
  );
}
