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
  const notes: Record<string, string> = {
    "ondine-cluster-ring": "Three stones, one low, glove-friendly setting",
    "petite-hoop-earrings": "The hoop that goes with everything you own",
    "riviere-layered-chain": "Two layers, one clasp — no tangles by lunch",
    "chaine-link-bracelet": "Solid links, 18 grams of quiet confidence",
  };
  const best = picks.map(slug => store.products.find(p => p.slug === slug)!).filter(Boolean);
  return (
    <div className="film">
      <FilmInit />

      {/* SCENE 1 — threshold */}
      <section className="film-hero">
        <div className="film-hero-media">
          <Image className="film-hero-img" src="/img/hero.webp" alt="Large solid gold pendant worn at golden hour" fill priority sizes="100vw" />
          <div className="film-hero-scrim" aria-hidden="true" />
        </div>
        <div className="film-hero-copy">
          <p className="film-eyebrow film-hero-fade">Lisbon — Est. 2016</p>
          <h1 className="film-h1">
            <span className="film-line"><span>Worn,</span></span>
            <span className="film-line"><span>not <em>saved.</em></span></span>
          </h1>
          <p className="film-hero-sub film-hero-fade">Solid recycled 14k gold, cast to order in Lisbon.<br />Made for every day you actually live.</p>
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
        <div className="film-numbers" data-film-reveal>
          <div><strong>100%</strong><span>Recycled 14k gold — solid, never plated</span></div>
          <div><strong>12</strong><span>Goldsmiths at one Lisbon bench</span></div>
          <div><strong>7–10</strong><span>Days from order to finished piece</span></div>
          <div><strong>Life</strong><span>Free repairs, resizing &amp; re-polishing</span></div>
        </div>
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
            <span className="film-chapter-note">Solitaires, bands &amp; stackers · from $480</span>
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
            <span className="film-chapter-note">Hoops &amp; drops with real weight · from $240</span>
            <span className="film-chapter-go">View earrings →</span>
          </span>
        </Link>
        <Link className="film-chapter" href={`${b}/collections/bracelets`}>
          <span className="film-chapter-media">
            <Image className="film-chapter-img" src="/img/bracelet.webp" alt="Solid gold link bracelet on warm travertine stone" fill sizes="100vw" />
          </span>
          <span className="film-chapter-copy">
            <span className="film-chapter-kicker">Collection</span>
            <span className="film-chapter-title">Bracelets</span>
            <span className="film-chapter-note">Chains &amp; bangles, satisfying in the hand · from $420</span>
            <span className="film-chapter-go">View bracelets →</span>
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
              <span className="film-piece-note">{notes[p.slug]}</span>
            </Link>
          ))}
        </div>
        <p className="film-pieces-more" data-film-reveal>
          <Link href={`${b}/shop`}>Shop everything</Link>
        </p>
      </section>

      {/* SCENE — materials */}
      <section className="film-materials">
        <p className="film-eyebrow dark" data-film-reveal>The material</p>
        <h2 className="film-h2" data-film-reveal>Solid gold,<br /><em>honestly weighed.</em></h2>
        <div className="film-materials-grid">
          <div data-film-reveal><h3>Recycled, certified</h3><p>Every gram is refined from reclaimed jewellery and industrial gold — chemically identical to mined, without the mine. The refiner's certificate travels in your box.</p></div>
          <div data-film-reveal><h3>Traced stones</h3><p>Diamonds and sapphires traced to named mines and cutting houses, listed on your certificate. We reject a third of stones offered to us on cut alone.</p></div>
          <div data-film-reveal><h3>Weights, published</h3><p>We print the metal weight of every piece instead of hiding behind carat theatre. What you feel in your hand is what you paid for.</p></div>
        </div>
        <blockquote className="film-quote" data-film-reveal>
          <p>“I have worn the Solene ring every day for two years — swimming, typing, toddler-wrangling — and it still catches light across a room.”</p>
          <footer>Priya Nair · Architect, London</footer>
        </blockquote>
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

      {/* SCENE — the making + care */}
      <section className="film-making">
        <p className="film-eyebrow dark" data-film-reveal>The making</p>
        <h2 className="film-h2" data-film-reveal>Cast after<br />you order.</h2>
        <ol className="film-steps">
          <li data-film-reveal><span>01</span><div><h3>Cast</h3><p>Your piece is cast in solid recycled 14k gold, in your size and metal — nothing sits in a warehouse.</p></div></li>
          <li data-film-reveal><span>02</span><div><h3>Set</h3><p>Stones are set under the microscope by one of twelve goldsmiths, claws shaped by hand.</p></div></li>
          <li data-film-reveal><span>03</span><div><h3>Finish</h3><p>Polished, engraved by hand if you wish — free — and photographed for your approval before it ships.</p></div></li>
          <li data-film-reveal><span>04</span><div><h3>Keep</h3><p>Resizing, re-polishing and stone-tightening are free for life. Send it back; we make it new again.</p></div></li>
        </ol>
        <div className="film-care" data-film-reveal>
          <div><h3>Gifting, without the guesswork</h3><p>60-day returns, free engraving, and a handwritten note in every box. Between ring sizes? Size up — the first resize is on us.</p></div>
          <div><h3>From the journal</h3><p>Cut over carat, setting height, and why the band matters more than the brochure says.</p><Link href={`${b}/journal/how-to-choose-a-solitaire`}>How to choose a solitaire →</Link></div>
        </div>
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
