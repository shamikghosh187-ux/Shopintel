"use client";

import { useMemo, useState, type CSSProperties, type FormEvent } from "react";
import {
  ArrowRight, ArrowUpRight, Search, Menu, X, ChevronDown,
  CheckCircle2, Zap, ShieldCheck, BrainCircuit, Heart,
} from "lucide-react";

const categories = [
  { name: "Fashion", note: "Clothing and everyday style", number: "01", position: "0% 0%" },
  { name: "Footwear", note: "Find your next favourite pair", number: "02", position: "50% 0%" },
  { name: "Electronics", note: "Technology for your everyday", number: "03", position: "100% 0%" },
  { name: "Beauty", note: "Thoughtful everyday essentials", number: "04", position: "0% 100%" },
  { name: "Home & Living", note: "Make your space feel like home", number: "05", position: "50% 100%" },
  { name: "Accessories", note: "The details that bring it together", number: "06", position: "100% 100%" },
];

const benefits = [
  { icon: Zap, title: "Compare & Save", text: "Bring options and value into one clearer view." },
  { icon: ShieldCheck, title: "Thoughtful Choices", text: "Understand the details before you decide." },
  { icon: BrainCircuit, title: "AI-Powered Insights", text: "Get help making sense of what matters." },
  { icon: Heart, title: "Shop with Confidence", text: "Make a choice that feels right for you." },
];

function BrandMark() {
  return (
    <svg viewBox="0 0 40 54" role="img" aria-label="ShopIntel symbol" xmlns="http://www.w3.org/2000/svg">

      <path d="M 35.50,3.00 Q 37.00,0.00 29.50,0.00 Q 22.00,0.00 15.00,3.50 Q 8.00,7.00 7.00,8.00 Q 6.00,9.00 5.00,9.00 Q 4.00,9.00 2.50,10.50 Q 1.00,12.00 0.50,13.50 Q 0.00,15.00 0.50,18.50 Q 1.00,22.00 2.50,23.50 Q 4.00,25.00 11.50,28.50 Q 19.00,32.00 19.00,31.00 Q 19.00,30.00 17.50,28.50 Q 16.00,27.00 14.00,23.50 Q 12.00,20.00 12.00,18.50 Q 12.00,17.00 13.00,16.00 Q 14.00,15.00 16.00,14.50 Q 18.00,14.00 20.50,12.50 Q 23.00,11.00 24.00,11.00 Q 25.00,11.00 29.50,8.50 Q 34.00,6.00 35.50,3.00 Z" fill="#08294f" />
      <path d="M 38.50,32.00 Q 38.00,31.00 36.00,29.00 Q 34.00,27.00 26.50,23.50 Q 19.00,20.00 20.50,23.00 Q 22.00,26.00 24.00,28.50 Q 26.00,31.00 26.50,33.00 Q 27.00,35.00 25.50,36.50 Q 24.00,38.00 14.00,42.50 Q 4.00,47.00 3.00,48.00 Q 2.00,49.00 1.50,51.00 Q 1.00,53.00 8.50,53.00 Q 16.00,53.00 26.50,47.50 Q 37.00,42.00 38.00,40.00 Q 39.00,38.00 39.00,35.50 Q 39.00,33.00 38.50,32.00 Z" fill="#398668" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const filteredCategories = useMemo(
    () => categories.filter((category) =>
      (category.name + " " + category.note).toLowerCase().includes(query.trim().toLowerCase())
    ),
    [query],
  );

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="home">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="ShopIntel home">
          <span className="brand-mark"><BrandMark /></span>
          <span className="brand-copy">
            <strong>ShopIntel</strong>
            <small>Shop Smarter. Live Better.</small>
          </span>
        </a>

        <button className="mobile-menu" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a className="nav-active" href="#home" onClick={closeMenu}>Home</a>
          <a href="#categories" onClick={closeMenu}>Categories <ChevronDown size={14} /></a>
          <a href="#why" onClick={closeMenu}>Deals</a>
          <a href="#approach" onClick={closeMenu}>Compare</a>
          <a href="#approach" onClick={closeMenu}>AI Guide</a>
          <a href="#footer" onClick={closeMenu}>More <ChevronDown size={14} /></a>
        </nav>

        <a className="header-cta" href="#categories">Explore ShopIntel <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-pill"><span className="sparkle">✦</span> Smarter Shopping Experience</div>
          <h1>Shop Smarter.<br /><em>Live Better.</em></h1>
          <p>Discover the options that fit your life, compare what matters and make confident choices — all in one place.</p>
          <form className="hero-search" onSubmit={handleSearch}>
            <Search size={21} />
            <input
              aria-label="Search shopping categories"
              placeholder="Explore fashion, footwear, electronics..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit">Explore <ArrowRight size={17} /></button>
          </form>
          <div className="hero-promises">
            <span><CheckCircle2 size={18} /> Compare options</span>
            <span><CheckCircle2 size={18} /> Clearer insights</span>
            <span><CheckCircle2 size={18} /> Choose confidently</span>
          </div>
        </div>
        <div className="hero-visual" role="img" aria-label="A curated collection of fashion, footwear, electronics and accessories">
          <div className="hero-visual-glow" />
          <div className="hero-image" />
          <div className="hero-caption"><span>THE SHOPINTEL EDIT</span><span>DISCOVER / COMPARE / CHOOSE</span></div>
        </div>
        <div className="hero-bottom-swoosh" />
      </section>

      <section className="categories-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="section-kicker">EXPLORE WHAT YOU LOVE</span>
            <h2>Find your category.</h2>
          </div>
          <p>From everyday essentials to the things you have been looking for, start with what matters to you.</p>
        </div>
        <div className="category-grid">
          {filteredCategories.map((category, index) => (
            <a className="category-card" href="#approach" key={category.name} style={{ "--tile-position": category.position, "--card-delay": index * 65 + "ms" } as CSSProperties & { "--tile-position": string; "--card-delay": string }}>
              <span className="category-number">{category.number} / 06</span>
              <span className="category-art" aria-hidden="true" />
              <span className="category-card-footer">
                <span><strong>{category.name}</strong><small>{category.note}</small></span>
                <span className="category-arrow"><ArrowRight size={17} /></span>
              </span>
            </a>
          ))}
        </div>
        {filteredCategories.length === 0 && (
          <div className="empty-search">No category matches “{query}”. Try Fashion, Footwear, Electronics, Beauty, Home or Accessories.</div>
        )}
      </section>

      <section className="why-section" id="why">
        <div className="why-intro">
          <span className="section-kicker">WHY SHOPINTEL?</span>
          <h2>A smarter way<br />to shop.</h2>
          <p>More than a shopping platform — your intelligent shopping companion.</p>
          <a href="#approach" className="learn-link">Learn more <ArrowRight size={16} /></a>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <article className="benefit-card" key={benefit.title} style={{ "--card-delay": index * 80 + "ms" } as React.CSSProperties}>
                <span className="benefit-icon"><Icon size={42} strokeWidth={1.5} /></span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="approach-mark"><BrandMark /></div>
        <div className="approach-copy">
          <span className="section-kicker">A BETTER WAY TO DECIDE</span>
          <h2>Good shopping isn't about more options.<br /><em>It's about the right context.</em></h2>
          <p>ShopIntel is being built to help you explore products across retailers, understand the differences and choose with your own priorities in mind.</p>
          <a href="#categories" className="learn-link">Explore categories <ArrowRight size={16} /></a>
        </div>
      </section>

      <footer className="site-footer" id="footer">
        <div className="footer-brand">
          <a className="brand" href="#home">
            <span className="brand-mark"><BrandMark /></span>
            <span className="brand-copy"><strong>ShopIntel</strong><small>Shop Smarter. Live Better.</small></span>
          </a>
          <p>Smarter shopping begins with better information.</p>
        </div>
        <div className="footer-links"><strong>EXPLORE</strong><a href="#categories">Categories</a><a href="#why">Why ShopIntel?</a><a href="#approach">Our approach</a></div>
        <div className="footer-links"><strong>SHOPINTEL</strong><a href="mailto:hello@shopintel.in">Contact</a><a href="#home">Back to top ↑</a></div>
        <div className="footer-bottom"><span>© 2026 ShopIntel · A Tech Symphony product</span><span>DISCOVER THOUGHTFULLY. CHOOSE CONFIDENTLY.</span></div>
      </footer>
    </main>
  );
}
