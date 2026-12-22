"use client";
import { useEffect, useRef, useState, ReactNode } from "react";
import Image from "next/image";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** rAF parallax: any [data-px="speed"] element gets a gentle translateY
 *  proportional to its distance from viewport centre. Transform-only. */
export function ParallaxInit() {
  useEffect(() => {
    if (reduced()) return;
    let raf = 0;
    let running = true;
    const els = () => Array.from(document.querySelectorAll<HTMLElement>("[data-px]"));
    const tick = () => {
      if (!running) return;
      const vh = window.innerHeight;
      for (const el of els()) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        const speed = parseFloat(el.dataset.px || "0.08");
        const offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { running = false; cancelAnimationFrame(raf); };
  }, []);
  return null;
}

/** Masked line reveal for display headlines. */
export function MaskedLines({ lines, className = "", delay = 0 }: { lines: ReactNode[]; className?: string; delay?: number }) {
  return (
    <span className={`mask-lines ${className}`}>
      {lines.map((l, i) => (
        <span className="mask-line" key={i}>
          <span className="mask-inner" style={{ animationDelay: `${delay + i * 140}ms` }}>{l}</span>
        </span>
      ))}
    </span>
  );
}

/** Scroll-scrubbed manifesto: words fade from ghost to ink as you scroll. */
export function ScrubText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (r.height + vh * 0.35)));
        const spans = el.querySelectorAll<HTMLElement>(".scrub-w");
        spans.forEach((s, i) => {
          const t = i / spans.length;
          s.style.opacity = String(0.14 + 0.86 * Math.min(1, Math.max(0, (p * 1.22 - t) * 6)));
        });
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <p ref={ref} className="scrub-text display">
      {words.map((w, i) => (
        <span className="scrub-w" key={i}>{w} </span>
      ))}
    </p>
  );
}

/** Count-up stat when it enters the viewport. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\d+)(.*)$/);
    if (!el || !m || reduced()) return;
    const target = parseInt(m[1], 10);
    const suffix = m[2];
    let started = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return;
      started = true;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        const eased = 1 - Math.pow(1 - p, 3);
        setShown(`${Math.round(target * eased)}${suffix}`);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}

/** Pinned craft story: sticky image crossfades as steps scroll past. */
export function CraftSteps({ images, steps }: { images: string[]; steps: { title: string; body: string }[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-42% 0px -42% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="craft">
      <div className="craft-media" aria-hidden="true">
        <div className="craft-frame">
          {images.map((src, i) => (
            <Image key={src + i} src={src} alt="" fill sizes="(max-width:900px) 92vw, 44vw"
              className={`craft-img ${i === active ? "on" : ""}`} />
          ))}
          <span className="craft-count">0{active + 1} / 0{steps.length}</span>
        </div>
      </div>
      <div className="craft-steps">
        {steps.map((s, i) => (
          <div key={s.title} data-i={i}
            ref={(el) => { refs.current[i] = el; }}
            className={`craft-step ${i === active ? "on" : ""}`}>
            <p className="craft-num">0{i + 1}</p>
            <h3 className="display">{s.title}</h3>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Horizontal rail with scroll progress hairline. */
export function Rail({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setP(max > 0 ? el.scrollLeft / max : 0);
  };
  return (
    <div className="rail-wrap">
      <div className="rail" ref={ref} onScroll={onScroll} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="rail-progress" aria-hidden="true"><i style={{ transform: `scaleX(${0.08 + p * 0.92})` }} /></div>
    </div>
  );
}
