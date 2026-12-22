import Image from "next/image";
import Link from "next/link";
import type { Store } from "../lib/types";
import { ProductCard } from "./product";
import { Reveal, Marquee } from "./ui";
import { Newsletter } from "./forms";
import { ParallaxInit, MaskedLines, ScrubText, CountUp, CraftSteps, Rail } from "./wow";
import { stars } from "../lib/format";

/* Aurelia flagship home — cinematic editorial system (wow-aurelia).
   Principles borrowed, nothing copied: masked headline reveals, layered
   parallax imagery, oversized ghost typography, scroll-scrubbed manifesto,
   numbered editorial collections, pinned craft story, dark interlude. */

function WowHero({ store }: { store: Store }) {
  const h = store.hero;
  return (
    <section className="wow-hero">
      <span className="wow-ghost" aria-hidden="true" data-px="0.05">Aurelia</span>
      <div className="wow-hero-grid wrap">
        <div className="wow-hero-copy">
          <p className="eyebrow wow-fade" style={{ animationDelay: "150ms" }}>{h.eyebrow} — Est. 2016, Lisbon</p>
          <h1 className="display wow-h1">
            <MaskedLines delay={250} lines={[
              <>Gold that keeps</>,
              <>your <em>hours</em>,</>,
              <>not just occasions</>,
            ]} />
          </h1>
          <p className="wow-sub wow-fade" style={{ animationDelay: "750ms" }}>{h.sub}</p>
          <div className="hero-ctas wow-fade" style={{ animationDelay: "900ms" }}>
            <Link className="btn accent btn-sweep" href={h.ctaHref}>{h.cta} <span aria-hidden="true">→</span></Link>
            <Link className="btn ghost btn-sweep" href={`/${store.slug}/about`}>Our story</Link>
          </div>
          <div className="wow-hero-meta wow-fade" style={{ animationDelay: "1050ms" }}>
            <span>Recycled 14k gold</span><i aria-hidden="true" />
            <span>Traced stones</span><i aria-hidden="true" />
            <span>Repaired for life</span>
          </div>
        </div>
        <div className="wow-hero-media">
          <div className="wow-arch">
            <div className="px-fill" data-px="0.06">
              <Image src={h.image} alt={`${store.brand} — ${store.industry}`} fill sizes="(max-width:900px) 92vw, 42vw" priority />
            </div>
          </div>
          {h.image2 && (
            <div className="wow-hero-card" data-px="-0.045">
              <Image src={h.image2} alt={`${store.brand} detail`} fill sizes="22vw" />
              <span>The Ciel Pendant — from $540</span>
            </div>
          )}
          <span className="wow-hero-index" aria-hidden="true">N°01 — Winter Atelier</span>
        </div>
      </div>
      <div className="wow-scrollcue" aria-hidden="true">
        <span>Scroll</span><i />
      </div>
    </section>
  );
}

export function StoreHome({ store }: { store: Store }) {
  const b = `/${store.slug}`;
  const best = [...store.products].sort((a, c) => c.reviews - a.reviews).slice(0, 5);
  const featured = store.products.filter(p => !best.includes(p)).slice(0, 4);
  const craftImages = [
    store.story.image,
    store.collections[0].image,
    store.collections[2].image,
    store.collections[3].image,
  ];
  return (
    <>
      <ParallaxInit />
      <WowHero store={store} />
      <Marquee items={store.theme.marquee} />

      {/* manifesto — scroll-scrubbed */}
      <section className="section wrap wow-manifesto">
        <p className="eyebrow">The Aurelia idea</p>
        <ScrubText text="Fine jewellery was designed to live in a safe. We cast solid gold for the school run, the swim, the ordinary Tuesday — and guarantee it for as long as you own it." />
        <Reveal><p className="wow-manifesto-link"><Link className="link-arrow" href={`${b}/about`}>Why we work this way <span aria-hidden="true">→</span></Link></p></Reveal>
      </section>

      {/* collections — numbered editorial */}
      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal><div className="wow-head">
          <div><p className="eyebrow">Collections — Shop by collection</p><h2 className="display">Four rooms,<br />one bench</h2></div>
          <Link className="link-arrow" href={`${b}/shop`}>Shop all <span aria-hidden="true">→</span></Link>
        </div></Reveal>
        <div className="wow-collections">
          {store.collections.map((c, i) => (
            <Reveal key={c.slug} delay={i * 110} className={`wow-col wow-col-${i}`}>
              <Link className="wow-tile" href={`${b}/collections/${c.slug}`}>
                <span className="wow-tile-media">
                  <span className="px-fill" data-px="0.05">
                    <Image src={c.image} alt={c.name} fill sizes="(max-width:720px) 92vw, 46vw" />
                  </span>
                </span>
                <span className="wow-tile-copy">
                  <span className="wow-tile-num">0{i + 1}</span>
                  <span className="wow-tile-name display">{c.name}</span>
                  <span className="wow-tile-tag">{c.tagline}</span>
                  <span className="wow-tile-go">Explore <span aria-hidden="true">→</span></span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* bestsellers — horizontal rail */}
      <section className="section wow-rail-section">
        <div className="wrap">
          <Reveal><div className="wow-head">
            <div><p className="eyebrow">Bestsellers</p><h2 className="display">Most loved,<br />worn daily</h2></div>
            <Link className="link-arrow" href={`${b}/shop`}>View all <span aria-hidden="true">→</span></Link>
          </div></Reveal>
        </div>
        <Rail label="Bestselling products, scroll horizontally">
          {best.map((p, i) => (
            <div className="rail-item" key={p.slug}>
              <ProductCard store={store} product={p} delay={i * 60} />
            </div>
          ))}
          <Link className="rail-end" href={`${b}/shop`}>
            <span className="display">Shop<br />everything</span>
            <span aria-hidden="true">→</span>
          </Link>
        </Rail>
      </section>

      {/* craft — pinned story */}
      <section className="section wrap">
        <Reveal><div className="wow-head">
          <div><p className="eyebrow">The craft</p><h2 className="display">Slow hands,<br />solid gold</h2></div>
          <Link className="link-arrow" href={`${b}/about`}>Read our story <span aria-hidden="true">→</span></Link>
        </div></Reveal>
        <CraftSteps images={craftImages} steps={store.values} />
      </section>

      {/* dark interlude */}
      <section className="wow-interlude">
        <div className="px-fill wow-interlude-bg" data-px="0.09" aria-hidden="true">
          <Image src={store.collections[1].image} alt="" fill sizes="100vw" />
        </div>
        <div className="wrap wow-interlude-in">
          <p className="eyebrow">Heirlooms, worn now</p>
          <blockquote className="display">
            “The weight is what sold me. You can feel it is solid gold the
            second it is in your hand.”
          </blockquote>
          <p className="wow-interlude-who">Margaux Delattre — Editor, Paris</p>
          <div className="wow-stats">
            {store.story.stats.map(s => (
              <div key={s.label}><b className="display"><CountUp value={s.value} /></b><span>{s.label}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* the edit */}
      <section className="section wrap">
        <Reveal><div className="wow-head">
          <div><p className="eyebrow">The edit</p><h2 className="display">New &amp; noteworthy</h2></div>
          <Link className="link-arrow" href={`${b}/shop`}>View all <span aria-hidden="true">→</span></Link>
        </div></Reveal>
        <div className="grid-products">{featured.map((p, i) => <ProductCard key={p.slug} store={store} product={p} delay={i * 70} />)}</div>
      </section>

      {/* reviews */}
      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal><div className="wow-head">
          <div><p className="eyebrow">Reviews</p><h2 className="display">Loved by customers, lived in</h2></div>
        </div></Reveal>
        <div className="grid-3">
          {store.testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 110}><figure className="testi wow-testi">
              <p className="rating">{stars(5)}</p><p>“{t.quote}”</p>
              <figcaption className="who"><b>{t.name}</b> · {t.role}</figcaption>
            </figure></Reveal>
          ))}
        </div>
      </section>

      {/* journal */}
      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal><div className="wow-head">
          <div><p className="eyebrow">Journal — Stories &amp; guides</p><h2 className="display">Notes from the bench</h2></div>
          <Link className="link-arrow" href={`${b}/journal`}>All stories <span aria-hidden="true">→</span></Link>
        </div></Reveal>
        <div className="grid-3">
          {store.articles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 110}><article className="article-card wow-article">
              <Link href={`${b}/journal/${a.slug}`}><div className="card-img">
                <Image src={a.image} alt={a.title} fill sizes="(max-width:720px) 92vw, 33vw" /></div></Link>
              <p className="meta" style={{ marginTop: "1.1rem" }}>{a.date} · {a.readMins} min read</p>
              <h3><Link href={`${b}/journal/${a.slug}`}>{a.title}</Link></h3>
              <p>{a.excerpt}</p>
              <p style={{ marginTop: ".9rem" }}><Link className="link-arrow" href={`${b}/journal/${a.slug}`}>Read story <span aria-hidden="true">→</span></Link></p>
            </article></Reveal>
          ))}
        </div>
      </section>

      <Newsletter store={store} />
    </>
  );
}
