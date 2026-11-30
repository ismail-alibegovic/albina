"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { getProduct } from "@/data/products";
import Logo from "@/components/ui/Logo";
import { Leaf, PeachHalf, PineappleRing } from "@/components/illustrations/Fruit";

/** Short brand note: verified facts only, text first, a small composition beside it. */
export default function BrandStory() {
  const t = useTranslations("story");
  const ref = useRef<HTMLElement>(null);
  const carton = getProduct("peach-1l")!;
  const junior = getProduct("junior-orange-200ml")!;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".bs-in", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%", once: true } });
        gsap.fromTo(".bs-drift", { yPercent: 12 }, { yPercent: -12, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} data-nav="dark" className="overflow-hidden bg-paper px-[var(--gutter)] py-[clamp(72px,9vw,128px)] text-ink" aria-labelledby="story-title">
      <div className="grid items-center gap-12 md:grid-cols-12">
        <div className="md:col-span-6 lg:col-span-5">
          <h2 id="story-title" className="bs-in display text-[clamp(2.6rem,5vw,4.75rem)]">
            {t("title")}
          </h2>
          <p className="bs-in prose-albina mt-6 text-lg">{t("text")}</p>
          <Link href="/about" className="bs-in btn mt-8">
            {t("more")}
            <span className="btn-dot" />
          </Link>
        </div>
        <div className="relative mx-auto aspect-[5/4] w-full max-w-[560px] md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7" aria-hidden>
          <div className="absolute inset-[6%_10%_14%_6%] rounded-full bg-pineapple" />
          <Logo className="absolute left-[2%] top-[2%] w-[34%]" ink="var(--color-ink)" />
          <div className="absolute bottom-[4%] right-[4%] flex items-end gap-[3%]">
            <Image src={carton.image} alt="" width={carton.width} height={carton.height} loading="lazy" sizes="18vw" className="product-shadow h-auto w-[clamp(90px,13vw,150px)] -rotate-3" />
            <Image src={junior.image} alt="" width={junior.width} height={junior.height} loading="lazy" sizes="14vw" className="product-shadow h-auto w-[clamp(72px,10vw,118px)] rotate-3" />
          </div>
          <PeachHalf className="bs-drift absolute bottom-[8%] left-[4%] w-[24%]" />
          <PineappleRing className="bs-drift absolute right-[2%] top-[4%] w-[16%]" />
          <Leaf className="absolute bottom-[36%] left-[30%] w-[14%] rotate-[150deg]" color="#0F5A2A" vein="#1F7A36" />
        </div>
      </div>
    </section>
  );
}
