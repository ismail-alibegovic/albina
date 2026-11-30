"use client";
import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [pending, start] = useTransition();

  const go = (next: string) => {
    if (next === locale) return;
    start(() => {
      // @ts-expect-error -- params always match the current pathname template
      router.replace({ pathname, params }, { locale: next });
    });
  };

  return (
    <div role="group" aria-label={t("language")} className={`flex items-center gap-1 font-display text-base font-bold uppercase ${className}`} aria-busy={pending}>
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden className="opacity-40">/</span>}
          <button
            type="button"
            lang={l}
            onClick={() => go(l)}
            aria-current={l === locale ? "true" : undefined}
            aria-label={l === locale ? undefined : t("switchTo")}
            className={`px-1 tracking-wider transition-opacity ${l === locale ? "opacity-100" : "opacity-45 hover:opacity-100"}`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
