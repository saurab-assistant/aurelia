import Image from "next/image";
import Link from "next/link";
import type { Store } from "../lib/types";
import { money } from "../lib/format";
import { Newsletter } from "./forms";
import { FilmInit } from "./film";

/* Aurelia V2 — subtraction first. Five scenes, imagery is the design,
   typography at poster scale, one quiet CTA per scene. */

const words = (text: string) =>
  text.split(" ").map((w, i) => (
    <span key={i} className="film-word">{w} </span>
  ));

export function StoreHome({ store }: { store: Store }) {
  const b = `/${store.slug}`;
  const picks = ["ondine-cluster-ring", "petite-hoop-earrings", "riviere-layered-chain", "chaine-link-bracelet"];
  const best = picks.map(slug => store.products.find(p => p.slug === slug)!).filter(Boolean);
  return (
    <div className="film">
      <FilmInit />

      {/* SCENE 1 — threshold */}
      <section className="film-hero">
        <div className="film-hero-media">
          <Image className="film-hero-img" src="/img/hero.webp" alt="Fine gold pendant worn at golden hour" fill priority sizes="100vw" />
          <div className="film-hero-scrim" aria-hidden="true" />
        </div>
        <div className="film-hero-copy">
          <p className="film-eyebrow film-hero-fade">Lisbon — Est. 2016</p>
          <h1 className="film-h1">
            <span className="film-line"><span>Worn,</span></span>
            <span className="film-line"><span>not <em>saved.</em></span></span>
          </h1>
          <p className="film-hero-cta film-hero-fade">
            <Link href={`${b}/shop`}>Enter the collection</Link>
          </p>
        </div>
        <div className="film-scrollcue film-hero-fade" aria-hidden="true"><span>Scroll</span><i /></div>
      </section>

      {/* SCENE 2 — manifesto */}
      <section className="film-manifesto">
        <p className="film-manifesto-text">
          {words("Fine jewellery was made for safes. Ours is made for Tuesdays — cast solid, worn daily, repaired for life.")}
        </p>
      </section>

      {/* SCENE 3 — collection chapters */}
      <section className="film-chapters" aria-label="Collections">
        <Link className="film-chapter" href={`${b}/collections/rings`}>
          <span className="film-chapter-media">
            <Image className="film-chapter-img" src="/img/ring.webp" alt="Sculptural gold ring on cream linen in window light" fill sizes="100vw" />
          </span>
          <span className="film-chapter-copy top">
            <span className="film-chapter-kicker">Collection</span>
            <span className="film-chapter-title">Rings</span>
            <span className="film-chapter-go">View rings →</span>
          </span>
        </Link>
        <Link className="film-chapter dark" href={`${b}/collections/earrings`}>
          <span className="film-chapter-media">
            <Image className="film-chapter-img" src="/img/earring.webp" alt="Gold drop earring in warm shadow" fill sizes="100vw" />
          </span>
          <span className="film-chapter-copy right">
            <span className="film-chapter-kicker">Collection</span>
            <span className="film-chapter-title">Earrings</span>
            <span className="film-chapter-go">View earrings →</span>
          </span>
        </Link>
        <nav className="film-index" aria-label="All collections" data-film-reveal>
          {store.collections.map((c) => (
            <Link key={c.slug} href={`${b}/collections/${c.slug}`}>{c.name}</Link>
          ))}
        </nav>
      </section>

      {/* SCENE 4 — pieces */}
      <section className="film-pieces">
        <div className="film-pieces-head" data-film-reveal>
          <p className="film-eyebrow dark">Most loved</p>
          <h2 className="film-h2">Worn daily,<br />kept forever.</h2>
        </div>
        <div className="film-pieces-grid">
          {best.map((p, i) => (
            <Link key={p.slug} className={`film-piece ${i % 2 ? "offset" : ""}`} href={`${b}/products/${p.slug}`} data-film-reveal>
              <span className="film-piece-media">
                <Image className="film-piece-img" src={p.images[0]} alt={p.name} fill sizes="(max-width:720px) 88vw, 42vw" />
              </span>
              <span className="film-piece-meta"><span>{p.name}</span><span>{money(p.price)}</span></span>
            </Link>
          ))}
        </div>
        <p className="film-pieces-more" data-film-reveal>
          <Link href={`${b}/shop`}>Shop everything</Link>
        </p>
      </section>

      {/* SCENE 5 — the bench */}
      <section className="film-chapter film-bench">
        <span className="film-chapter-media">
          <Image className="film-chapter-img" src="/img/craft.webp" alt="Goldsmith shaping a ring at the bench" fill sizes="100vw" />
        </span>
        <span className="film-chapter-copy">
          <span className="film-chapter-kicker">The bench</span>
          <span className="film-chapter-title small">Twelve hands.<br />One standard.</span>
          <Link className="film-bench-link" href={`${b}/about`}>Our story</Link>
        </span>
      </section>

      {/* CLOSING */}
      <section className="film-closing">
        <h2 className="film-closing-h">
          <span className="film-closing-line"><span>Begin with</span></span>
          <span className="film-closing-line"><span><em>one</em> piece.</span></span>
        </h2>
        <p className="film-closing-cta" data-film-reveal>
          <Link href={`${b}/shop`}>Shop the collection</Link>
        </p>
        <div className="film-newsletter" data-film-reveal>
          <Newsletter store={store} />
        </div>
      </section>
    </div>
  );
}
