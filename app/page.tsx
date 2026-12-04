"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Shirt,
  Smartphone,
  Footprints,
  Sparkles,
  House,
  Gem,
  Compass,
  SlidersHorizontal,
  Scale,
} from "lucide-react";

const categories = [
  {
    number: "01",
    name: "Fashion",
    note: "Clothing, everyday style and the pieces that feel like you.",
    label: "THE LEAD CATEGORY",
    icon: Shirt,
    featured: true,
    image: "/fashion-ai.jpg",
    imageAlt: "Navy pullover hoodie on a soft sage studio backdrop",
  },
  {
    number: "02",
    name: "Electronics",
    note: "Technology chosen for what you actually need.",
    icon: Smartphone,
    image: undefined,
    imageAlt: undefined,
  },
  {
    number: "03",
    name: "Footwear",
    note: "A better way to find your next favourite pair.",
    icon: Footprints,
    image: "/footwear-ai.jpg",
    imageAlt: "Navy and white sneaker on a pale studio backdrop",
  },
  {
    number: "04",
    name: "Beauty",
    note: "Make room for the essentials that suit your routine.",
    icon: Sparkles,
    image: undefined,
    imageAlt: undefined,
  },
  {
    number: "05",
    name: "Home & Living",
    note: "Thoughtful finds for the spaces you call yours.",
    icon: House,
    image: undefined,
    imageAlt: undefined,
  },
  {
    number: "06",
    name: "Accessories",
    note: "The details that bring everything together.",
    icon: Gem,
    image: undefined,
    imageAlt: undefined,
  },
];

const principles = [
  {
    number: "01",
    icon: Compass,
    title: "Start with your world",
    text: "Begin with a category, a need or an idea. Shopping should start with you—not an endless wall of offers.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Make the details clearer",
    text: "Bring the things that matter into focus: usefulness, features, value and the trade-offs behind a choice.",
  },
  {
    number: "03",
    icon: Scale,
    title: "Choose on your terms",
    text: "A good decision is personal. The right choice is the one that fits your priorities and your budget.",
  },
];

function BrandMark() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="ShopIntel symbol">
      <rect width="48" height="48" rx="15" fill="currentColor" />
      <path
        d="M33 13.5H21.7c-4 0-6.9 2.4-6.9 5.8 0 3.1 2.6 4.8 7.5 5.7l3.1.5c5.2.9 7.5 2.6 7.5 6 0 3.8-3.2 6.5-8 6.5H14"
        fill="none"
        stroke="#B9E8CF"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="33.5" cy="13.5" r="2.2" fill="#B9E8CF" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="home">
      <div className="topline">
        <span className="topline-signal" />
        A clearer point of view on shopping.
        <a href="#approach">Meet the ShopIntel approach <ArrowUpRight size={13} /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="ShopIntel home">
          <span className="brand-mark"><BrandMark /></span>
          <span className="brand-word">shopintel<span>.</span></span>
        </a>

        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#categories" onClick={closeMenu}>Categories</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#about" onClick={closeMenu}>About ShopIntel</a>
        </nav>

        <div className="header-actions">
          <a className="header-link" href="#categories">Explore categories <ArrowUpRight size={15} /></a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-layout">
          <div className="hero-copy" data-reveal>
            <div className="eyebrow"><span className="eyebrow-line" /> SHOPPING, WITH MORE SIGNAL</div>
            <h1>
              Find your way<br />
              to <span className="headline-accent">better choices<span className="headline-period">.</span></span>
            </h1>
            <p className="hero-description">
              A more considered way to discover what is worth your attention.
              Explore the things you love, understand your options and make
              every buying decision feel a little clearer.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#categories">Explore categories <ArrowRight size={17} /></a>
              <a className="button-secondary" href="#approach">How ShopIntel works <ArrowDown size={15} /></a>
            </div>
            <div className="hero-footnote">
              <span className="footnote-dot" />
              Independent discovery. Your decision, always.
            </div>
          </div>

          <div className="hero-art" data-reveal aria-label="Abstract ShopIntel compass illustration">
            <div className="art-caption art-caption-top"><span>THE SHOPINTEL VIEW</span><b>01 — 03</b></div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="orbit-core">
              <div className="core-glow" />
              <div className="core-mark"><BrandMark /></div>
              <span className="core-caption">A CLEARER DIRECTION</span>
            </div>
            <span className="orbit-point point-one" />
            <span className="orbit-point point-two" />
            <span className="orbit-point point-three" />
            <div className="art-note note-one"><span className="note-index">A</span><div><b>Discover</b><small>Start with what matters</small></div></div>
            <div className="art-note note-two"><span className="note-index">B</span><div><b>Understand</b><small>See the bigger picture</small></div></div>
            <div className="art-caption art-caption-bottom"><span>LESS NOISE</span><i /> <span>MORE CLARITY</span></div>
          </div>
        </div>
        <a className="scroll-cue" href="#categories"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      </section>

      <section className="ticker" aria-label="ShopIntel categories">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-set" key={copy} aria-hidden={copy === 1}>
              <span>FASHION</span><i>✳</i><span>TECH</span><i>✳</i><span>FOOTWEAR</span><i>✳</i><span>BEAUTY</span><i>✳</i><span>HOME</span><i>✳</i><span>ACCESSORIES</span><i>✳</i>
            </div>
          ))}
        </div>
      </section>

      <section className="categories-section section-shell" id="categories">
        <div className="section-intro" data-reveal>
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> FIND YOUR STARTING POINT</div>
            <h2>Whatever you're into.<br /><span>Start there.</span></h2>
          </div>
          <p>
            Different interests. Different priorities. One thoughtful place
            to begin. Fashion leads the way, with more of the things that
            shape everyday life alongside it.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <a
                className={`category-card${category.featured ? " category-featured" : ""}${category.image ? " category-with-image" : ""}`}
                href="#approach"
                key={category.name}
                data-reveal
                style={{ "--reveal-delay": index * 70 + "ms" } as CSSProperties & { "--reveal-delay": string }}
              >
                {category.image && (
                  <img
                    className="category-image"
                    src={category.image}
                    alt={category.imageAlt ?? ""}
                    loading="lazy"
                  />
                )}
                <div className="category-card-top">
                  <span>{category.number} / 06</span>
                  <Icon size={20} strokeWidth={1.6} />
                </div>
                {category.featured && <span className="category-label">{category.label}</span>}
                <div className="category-card-bottom">
                  <div>
                    <h3>{category.name}</h3>
                    <p>{category.note}</p>
                  </div>
                  <span className="category-arrow"><ArrowUpRight size={17} /></span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="manifesto-section" id="about">
        <div className="manifesto-inner section-shell">
          <div className="manifesto-kicker" data-reveal><span>THE IDEA</span><i /> NOT ANOTHER STORE</div>
          <div className="manifesto-content" data-reveal>
            <h2>Less scrolling.<br /><em>More knowing.</em></h2>
            <div className="manifesto-copy">
              <p className="manifesto-lead">
                Shopping online gives us endless options. What it doesn't
                always give us is a clear way to choose.
              </p>
              <p>
                ShopIntel is being built around a simple belief: better
                decisions begin with better context. We want to make it
                easier to explore products across retailers, understand
                what makes them different and decide what fits you.
              </p>
              <a href="#approach" className="inline-link">The thinking behind ShopIntel <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="manifesto-rule"><span>SHOP WITH INTENTION</span><b>SI / 2026</b></div>
        </div>
      </section>

      <section className="approach-section section-shell" id="approach">
        <div className="section-intro approach-intro" data-reveal>
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> THE SHOPINTEL APPROACH</div>
            <h2>A little more insight.<br /><span>A lot more confidence.</span></h2>
          </div>
          <p>
            No pressure to pick the first result. No one-size-fits-all answer.
            Just a calmer path from curiosity to a choice that makes sense.
          </p>
        </div>

        <div className="principle-list">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <article className="principle-row" key={principle.number} data-reveal style={{ "--reveal-delay": index * 90 + "ms" } as CSSProperties & { "--reveal-delay": string }}>
                <span className="principle-number">{principle.number}</span>
                <span className="principle-icon"><Icon size={22} strokeWidth={1.5} /></span>
                <div className="principle-text"><h3>{principle.title}</h3><p>{principle.text}</p></div>
                <ArrowUpRight className="principle-arrow" size={19} />
              </article>
            );
          })}
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-pattern" aria-hidden="true"><span /><span /><span /><span /></div>
        <div className="closing-content" data-reveal>
          <div className="eyebrow"><span className="eyebrow-line" /> THE NEXT CHAPTER OF SHOPPING</div>
          <h2>Make your next<br /><em>choice a good one.</em></h2>
          <p>Start with what you love. We'll focus on making the journey clearer.</p>
          <a className="button-light" href="#categories">Explore ShopIntel <ArrowUpRight size={17} /></a>
        </div>
        <div className="closing-side" aria-hidden="true"><span>SI</span><i>THOUGHTFUL BY DESIGN</i></div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-statement">
            <span className="footer-overline">SHOPINTEL / A TECH SYMPHONY PRODUCT</span>
            <p>Smarter shopping begins<br />with better information.</p>
          </div>
          <div className="footer-column"><span>EXPLORE</span><a href="#categories">Categories</a><a href="#approach">Our approach</a><a href="#about">About ShopIntel</a></div>
          <div className="footer-column"><span>GET IN TOUCH</span><a href="mailto:hello@shopintel.in">hello@shopintel.in</a><a href="#home">Back to top ↑</a></div>
          <div className="footer-note"><span className="footer-signal" /> Built for more considered choices.</div>
        </div>
        <div className="footer-bottom"><span>© 2026 ShopIntel. All rights reserved.</span><span>DISCOVER THOUGHTFULLY. CHOOSE CONFIDENTLY.</span></div>
      </footer>
    </main>
  );
}
