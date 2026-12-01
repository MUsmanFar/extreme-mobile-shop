"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SectionMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Set<Animation>();
    const seen = new WeakSet<Element>();
    let observer: IntersectionObserver | undefined;
    function setup() {
      observer?.disconnect();
      running.forEach((animation) => animation.cancel());
      running.clear();
      if (preference.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target;
            observer?.unobserve(el);
            if (seen.has(el)) continue;
            seen.add(el);
            const image = el.matches(
              "figure,.counter-plane,.trade-banner,.location-picture,.social-photo,.product-art,.guide-art",
            );
            const anim = el.animate(
              image
                ? [
                    { opacity: 0.8, scale: "0.98" },
                    { opacity: 1, scale: "1" },
                  ]
                : [
                    { opacity: 0.72, translate: "0 15px" },
                    { opacity: 1, translate: "0 0" },
                  ],
              {
                duration: image ? 780 : 560,
                easing: "cubic-bezier(.19,1,.22,1)",
              },
            );
            running.add(anim);
            anim.onfinish = () => running.delete(anim);
          }
        },
        { rootMargin: "0px 0px -3% 0px" },
      );
      const targets = document.querySelectorAll(
        "main section h2, main section figure, main .counter-plane, main .trade-banner, main .location-picture, main .social-photo, main .product-art, main .guide-art, main .review-row",
      );
      targets.forEach((el) => {
        if (
          !el.closest(
            ".campaign,.iphone-studio,.collection-gallery,.phone-library",
          ) &&
          !seen.has(el)
        )
          observer?.observe(el);
      });
    }
    setup();
    preference.addEventListener("change", setup);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", setup);
      running.forEach((a) => a.cancel());
    };
  }, [pathname]);
  return null;
}
