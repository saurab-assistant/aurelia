"use client";
import { useEffect } from "react";

/* V2 motion engine: Lenis inertia + GSAP ScrollTrigger choreography.
   All initial states are set from JS only, so no-JS / reduced-motion
   visitors get the complete static page. */
export function FilmInit() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup = () => {};
    let cancelled = false;
    (async () => {
      const [{ default: Lenis }, gsapMod, stMod] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      const gsap = gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ duration: 1.35, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const ctx = gsap.context(() => {
        /* hero entrance — slow, weighted */
        gsap.fromTo(".film-hero-img", { scale: 1.14 }, { scale: 1.04, duration: 2.6, ease: "power2.out" });
        gsap.fromTo(".film-line > span", { yPercent: 115 }, { yPercent: 0, duration: 1.5, ease: "expo.out", stagger: 0.14, delay: 0.25 });
        gsap.fromTo(".film-hero-fade", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: 0.12, delay: 1.0 });

        /* hero exit — image keeps breathing, type leaves slower */
        gsap.to(".film-hero-img", {
          scale: 1.12, ease: "none",
          scrollTrigger: { trigger: ".film-hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".film-hero-copy", {
          yPercent: -18, opacity: 0.15, ease: "none",
          scrollTrigger: { trigger: ".film-hero", start: "top top", end: "bottom top", scrub: true },
        });

        /* manifesto words light up with scroll */
        gsap.fromTo(".film-word", { opacity: 0.14 }, {
          opacity: 1, ease: "none", stagger: 0.06,
          scrollTrigger: { trigger: ".film-manifesto", start: "top 78%", end: "center 42%", scrub: true },
        });

        /* chapter images: clip reveal + inner settle */
        document.querySelectorAll<HTMLElement>(".film-chapter").forEach((el) => {
          const img = el.querySelector(".film-chapter-img");
          gsap.fromTo(el, { clipPath: "inset(12% 6% 12% 6%)" }, {
            clipPath: "inset(0% 0% 0% 0%)", ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 18%", scrub: true },
          });
          if (img) gsap.fromTo(img, { scale: 1.22, yPercent: -4 }, {
            scale: 1.05, yPercent: 4, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
          const title = el.querySelector(".film-chapter-title");
          if (title) gsap.fromTo(title, { y: 70, opacity: 0 }, {
            y: 0, opacity: 1, duration: 1.3, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 55%" },
          });
        });

        /* generic calm reveals */
        document.querySelectorAll<HTMLElement>("[data-film-reveal]").forEach((el) => {
          gsap.fromTo(el, { y: 56, opacity: 0 }, {
            y: 0, opacity: 1, duration: 1.25, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 86%" },
          });
        });

        /* bestseller images drift at their own speed */
        document.querySelectorAll<HTMLElement>(".film-piece-img").forEach((el, i) => {
          gsap.fromTo(el, { yPercent: i % 2 ? 5 : -3 }, {
            yPercent: i % 2 ? -3 : 5, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        /* closing line rises */
        gsap.fromTo(".film-closing-line > span", { yPercent: 115 }, {
          yPercent: 0, duration: 1.5, ease: "expo.out", stagger: 0.13,
          scrollTrigger: { trigger: ".film-closing", start: "top 68%" },
        });
      });

      cleanup = () => { ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
    })();
    return () => { cancelled = true; cleanup(); };
  }, []);
  return null;
}
