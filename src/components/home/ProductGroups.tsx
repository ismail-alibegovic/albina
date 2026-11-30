"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { byFamily, getProduct } from "@/data/products";

type GroupKey = "can" | "carton" | "junior" | "soda";

/**
 * Packs are scaled per family against the same stage height, so a can, a 1 L
 * carton and a Junior pack keep a believable size relationship across cards.
 */
const SCALE = { can: 0.8, carton: 0.92, junior: 0.62 } as const;

const GROUPS: { key: GroupKey; color: string; products: string[]; count: number }[] = [
  { key: "can", color: "#FB7A15", products: ["orange-330ml", "peach-330ml", "pineapple-330ml", "red-grape-330ml"], count: byFamily("can").length },
  { key: "carton", color: "#FDBE03", products: ["orange-1l", "sour-cherry-apple-1l", "apple-100-1l"], count: byFamily("carton").length },
  { key: "junior", color: "#FA6448", products: ["junior-orange-200ml", "junior-peach-200ml", "junior-red-grape-200ml", "junior-pineapple-200ml"], count: byFamily("junior").length },
  { key: "soda", color: "#C0102F", products: ["bitter-soda-330ml"], count: 1 },
];

export default function ProductGroups() {
  const t = useTranslations("groups");
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".pg-card", {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".pg-grid", start: "top 82%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="ponuda" data-nav="dark" className="scroll-mt-4 bg-cream px-[var(--gutter)] py-[clamp(72px,9vw,128px)] text-ink" aria-labelledby="groups-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="groups-title" className="display text-[clamp(3rem,7vw,6.5rem)]">
          {t("title")}
        </h2>
        <p className="max-w-sm text-lg">{t("lead")}</p>
      </div>

      <ul className="pg-grid mt-10 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
        {GROUPS.map((g) => {
          const href =
            g.key === "soda"
              ? ({ pathname: "/products/[slug]", params: { slug: "bitter-soda-330ml" } } as const)
              : ({ pathname: "/products", query: { family: g.key } } as const);
          return (
            <li key={g.key} className="pg-card">
              <Link href={href} className="group flex h-full flex-col bg-paper outline-offset-4">
                <div className="relative flex h-[clamp(240px,30vw,380px)] items-end justify-center gap-[3%] overflow-hidden px-[6%] pb-[7%]" style={{ background: g.color }}>
                  {g.key === "soda" && (
                    <span aria-hidden className="pointer-events-none absolute inset-0">
                      <span className="absolute left-[18%] top-[18%] h-[22%] w-auto aspect-square rounded-full bg-cream" />
                      <span className="absolute left-[30%] top-[52%] h-[10%] w-auto aspect-square rounded-full bg-silver" />
                      <span className="absolute right-[16%] top-[24%] h-[30%] w-auto aspect-square rounded-full bg-soda-deep" />
                      <span className="absolute right-[24%] bottom-[14%] h-[12%] w-auto aspect-square rounded-full border-4 border-silver" />
                    </span>
                  )}
                  {g.products.map((s, i) => {
                    const p = getProduct(s)!;
                    return (
                      <Image
                        key={s}
                        src={p.image}
                        alt=""
                        width={p.width}
                        height={p.height}
                        loading="lazy"
                        sizes="(max-width: 768px) 22vw, 10vw"
                        className="product-shadow relative w-auto transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-2 motion-reduce:transition-none"
                        style={{ height: `${SCALE[p.family] * 100}%`, transitionDelay: `${i * 40}ms` }}
                      />
                    );
                  })}
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5 md:p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="display text-[clamp(2rem,3.2vw,3rem)]">{t(`${g.key}.title`)}</h3>
                    {g.key !== "soda" && <span className="shrink-0 text-sm font-semibold opacity-70">{t("count", { count: g.count })}</span>}
                  </div>
                  <p className="max-w-md leading-snug">{t(`${g.key}.text`)}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-3 font-display text-lg font-bold uppercase tracking-wide">
                    <span className="link-underline group-hover:bg-[length:100%_2px]">{t(`${g.key}.cta`)}</span>
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
