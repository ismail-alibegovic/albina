import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Bricolage_Grotesque } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, localeDirection } from "@/i18n/routing";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { INDEXABLE, SITE_URL } from "@/lib/site";
import "../globals.css";

const barlow = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bricolage",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const og = { url: "/assets/og/albina-og.jpg", width: 1200, height: 630, alt: "Albina" };
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: "%s — Albina" },
    description: t("description"),
    // Concept/preview: noindex unless SITE_INDEXABLE=true is set on purpose.
    robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
    icons: { icon: "/assets/brand/albina-mark.svg" },
    openGraph: {
      type: "website",
      siteName: "Albina",
      locale: locale === "bs" ? "bs_BA" : "en_GB",
      alternateLocale: locale === "bs" ? ["en_GB"] : ["bs_BA"],
      title: t("title"),
      description: t("description"),
      images: [og],
    },
    twitter: { card: "summary_large_image", title: t("title"), description: t("description"), images: [og.url] },
  };
}

// The site has one light colour scheme, so the status bar matches the page top
// (cream on the homepage); inner pages override themeColor with their own top colour.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#FFF0CF",
  colorScheme: "light",
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} dir={localeDirection(locale)} className={`${barlow.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <NextIntlClientProvider>
          <SmoothScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
