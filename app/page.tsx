"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from "react";
import {
  ArrowRight, ArrowUpRight, Search, Menu, X, ChevronDown, ChevronLeft, ChevronRight,
  CheckCircle2, Zap, ShieldCheck, BrainCircuit, Heart, Sparkles, SlidersHorizontal,
} from "lucide-react";

const categories = [
  {
    name: "Fashion",
    note: "Clothing and everyday style",
    number: "01",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=100",
    imageAlt: "Curated fashion clothing photographed in a clean editorial flat lay",
  },
  {
    name: "Footwear",
    note: "Find your next favourite pair",
    number: "02",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1800&q=100",
    imageAlt: "Premium sneaker photographed in a clean studio",
  },
  {
    name: "Electronics",
    note: "Technology for your everyday",
    number: "03",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1800&q=100",
    imageAlt: "Premium headphones photographed on a neutral studio set",
  },
  {
    name: "Beauty",
    note: "Thoughtful everyday essentials",
    number: "04",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1800&q=100",
    imageAlt: "Skincare and beauty essentials arranged in soft natural light",
  },
  {
    name: "Home & Living",
    note: "Make your space feel like home",
    number: "05",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1800&q=100",
    imageAlt: "Contemporary living room with a modern sofa",
  },
  {
    name: "Accessories",
    note: "The details that bring it together",
    number: "06",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1800&q=100",
    imageAlt: "Minimal wristwatch photographed against a clean background",
  },
];

const heroSlides = [
  { src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2400&q=100", alt: "A fashion editorial shopping scene", label: "THE SHOPINTEL EDIT", detail: "DISCOVER / COMPARE / CHOOSE" },
  { src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=2400&q=100", alt: "Contemporary fashion editorial portrait", label: "STYLE, CONSIDERED", detail: "FIND YOUR EVERYDAY LOOK" },
  { src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2400&q=100", alt: "Modern fashion street-style editorial", label: "YOUR STYLE, YOUR CHOICE", detail: "EXPLORE THE FASHION EDIT" },
  { src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2400&q=100", alt: "Carefully styled fashion collection", label: "THE DETAILS MATTER", detail: "EXPLORE WHAT YOU LOVE" },
  { src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=2400&q=100", alt: "A red athletic sneaker in a studio setting", label: "STEP INTO SOMETHING BETTER", detail: "FOOTWEAR, CONSIDERED" },
  { src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=2400&q=100", alt: "Premium over-ear headphones", label: "TECH THAT FITS YOUR LIFE", detail: "EXPLORE / COMPARE / DECIDE" },
  { src: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=2400&q=100", alt: "A curated skincare and beauty collection", label: "THE EVERYDAY EDIT", detail: "BEAUTY, MADE PERSONAL" },
  { src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=2400&q=100", alt: "A refined modern living space", label: "MAKE ROOM FOR BETTER", detail: "HOME / LIVING / DETAILS" },
  { src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=2400&q=100", alt: "A minimalist wristwatch product editorial", label: "THE FINISHING TOUCH", detail: "ACCESSORIES, SELECTED" },
  { src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2400&q=100", alt: "A modern fashion retail interior", label: "A BETTER WAY TO SHOP", detail: "DISCOVER / COMPARE / CHOOSE" },
];

const benefits = [
  { icon: Zap, title: "Compare & Save", text: "Bring options and value into one clearer view." },
  { icon: ShieldCheck, title: "Thoughtful Choices", text: "Understand the details before you decide." },
  { icon: BrainCircuit, title: "AI-Powered Insights", text: "Get help making sense of what matters." },
  { icon: Heart, title: "Shop with Confidence", text: "Make a choice that feels right for you." },
];

function BrandMark() {
  return (
    <svg viewBox="0 0 399 540" role="img" aria-label="ShopIntel symbol" xmlns="http://www.w3.org/2000/svg">
      <path d="M 371,3 L 221,1 L 213,7 L 199,12 L 177,27 L 163,32 L 157,37 L 145,42 L 139,47 L 124,52 L 97,69 L 84,73 L 65,83 L 58,89 L 46,92 L 31,102 L 29,106 L 21,112 L 12,125 L 1,151 L 1,193 L 11,219 L 20,233 L 42,252 L 57,258 L 62,263 L 73,266 L 81,273 L 94,277 L 102,283 L 116,286 L 124,293 L 155,305 L 161,311 L 176,316 L 184,323 L 195,323 L 190,304 L 155,258 L 142,234 L 135,227 L 132,217 L 125,206 L 123,178 L 126,171 L 141,158 L 156,152 L 162,147 L 178,143 L 189,136 L 202,132 L 210,126 L 223,123 L 259,106 L 272,103 L 302,86 L 313,83 L 340,62 L 352,47 L 371,12 Z" fill="#090909" />
      <path d="M 388,313 L 374,294 L 362,286 L 345,270 L 330,265 L 313,253 L 273,235 L 232,211 L 203,199 L 197,200 L 195,202 L 199,231 L 221,265 L 234,281 L 239,294 L 254,314 L 263,336 L 265,346 L 263,354 L 252,366 L 242,370 L 236,375 L 201,390 L 173,407 L 121,429 L 94,445 L 61,459 L 51,467 L 40,470 L 19,492 L 8,514 L 4,528 L 5,533 L 15,537 L 30,537 L 34,539 L 147,539 L 160,537 L 194,523 L 210,511 L 229,504 L 239,496 L 255,488 L 268,484 L 277,477 L 308,463 L 328,450 L 347,445 L 375,423 L 377,418 L 390,403 L 395,392 L 398,369 L 398,348 L 395,328 Z" fill="#635BFF" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [heroSlide, setHeroSlide] = useState(0);
  const [finderCategory, setFinderCategory] = useState("Fashion");
  const [finderBudget, setFinderBudget] = useState("");
  const [finderPurpose, setFinderPurpose] = useState("Everyday use");
  const [finderPriority, setFinderPriority] = useState("Best overall value");
  const [finderDetails, setFinderDetails] = useState("");
  const [finderResult, setFinderResult] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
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
      { threshold: 0.12, rootMargin: "0px 0px -28px 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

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

  function handleFinderSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFinderResult(true);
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
          <a href="#finder" onClick={closeMenu}>Smart Finder</a>
          <a href="#approach" onClick={closeMenu}>Compare</a>
          <a href="#approach" onClick={closeMenu}>AI Guide</a>
          <a href="#footer" onClick={closeMenu}>More <ChevronDown size={14} /></a>
        </nav>

        <a className="header-cta" href="#finder">Try Smart Finder <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero-section">
        <div className="hero-copy" data-reveal>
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
        <div className="hero-visual" data-reveal aria-label="ShopIntel editorial shopping highlights">
          <div className="hero-visual-glow" />
          <div className="hero-image-frame">
            <Image
              key={heroSlides[heroSlide].src}
              src={heroSlides[heroSlide].src}
              alt={heroSlides[heroSlide].alt}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 55vw"
              className="hero-image"
            />
            <div className="hero-image-shade" />
            <div className="hero-caption"><span>{heroSlides[heroSlide].label}</span><span>{heroSlides[heroSlide].detail}</span></div>
            <div className="hero-slide-controls">
              <button type="button" aria-label="Previous hero image" onClick={() => setHeroSlide((heroSlide - 1 + heroSlides.length) % heroSlides.length)}><ChevronLeft size={17} /></button>
              <div className="hero-slide-dots" aria-label={`Slide ${heroSlide + 1} of ${heroSlides.length}`}>
                {heroSlides.map((slide, index) => <button key={slide.src} type="button" aria-label={`Show image ${index + 1}`} aria-current={heroSlide === index} onClick={() => setHeroSlide(index)} />)}
              </div>
              <button type="button" aria-label="Next hero image" onClick={() => setHeroSlide((heroSlide + 1) % heroSlides.length)}><ChevronRight size={17} /></button>
            </div>
            <div className="hero-progress" aria-hidden="true"><span key={heroSlide} /></div>
          </div>
          <span className="hero-slide-count">{String(heroSlide + 1).padStart(2, "0")} <i /> {String(heroSlides.length).padStart(2, "0")}</span>
        </div>
        <div className="hero-bottom-swoosh" />
      </section>

      <section className="finder-section" id="finder">
        <div className="finder-intro" data-reveal>
          <span className="section-kicker">02 — SHOP WITH A PLAN</span>
          <h2>Find what fits.<br /><em>Not just what’s popular.</em></h2>
          <p>Tell ShopIntel what you need, how much you want to spend and what matters most. We’ll turn it into a clear shopping brief.</p>
          <div className="finder-proof"><span><SlidersHorizontal size={17} /> Preferences first</span><span><CheckCircle2 size={17} /> Your priorities stay in focus</span></div>
        </div>
        <div className="finder-panel" data-reveal>
          <div className="finder-panel-heading">
            <div className="finder-icon"><Sparkles size={20} /></div>
            <div><span>SHOPINTEL SMART FINDER</span><h3>Build your shopping brief</h3></div>
            <span className="finder-step">01 / 04</span>
          </div>
          <form className="finder-form" onSubmit={handleFinderSubmit}>
            <label className="finder-field">
              <span>What are you shopping for?</span>
              <select value={finderCategory} onChange={(event) => { setFinderCategory(event.target.value); setFinderResult(false); }}>
                {categories.map((category) => <option key={category.name} value={category.name}>{category.name}</option>)}
              </select>
            </label>
            <label className="finder-field">
              <span>What's your budget? <small>Optional</small></span>
              <div className="finder-budget"><span>₹</span><input type="number" min="0" step="100" inputMode="numeric" placeholder="Enter budget" value={finderBudget} onChange={(event) => { setFinderBudget(event.target.value); setFinderResult(false); }} /></div>
            </label>
            <label className="finder-field">
              <span>What will you use it for?</span>
              <select value={finderPurpose} onChange={(event) => { setFinderPurpose(event.target.value); setFinderResult(false); }}>
                <option>Everyday use</option>
                <option>Work or study</option>
                <option>Travel</option>
                <option>Fitness and sports</option>
                <option>Gifting</option>
                <option>Special occasion</option>
              </select>
            </label>
            <label className="finder-field">
              <span>What matters most?</span>
              <select value={finderPriority} onChange={(event) => { setFinderPriority(event.target.value); setFinderResult(false); }}>
                <option>Best overall value</option>
                <option>Lowest price</option>
                <option>Quality and durability</option>
                <option>Design and style</option>
                <option>Performance and features</option>
              </select>
            </label>
            <label className="finder-field finder-field-wide">
              <span>Any specific requirements? <small>Optional</small></span>
              <textarea rows={2} maxLength={240} placeholder="E.g. lightweight, neutral colours, long battery life..." value={finderDetails} onChange={(event) => { setFinderDetails(event.target.value); setFinderResult(false); }} />
            </label>
            <button className="finder-submit" type="submit">Build my shopping brief <ArrowRight size={17} /></button>
            <p className="finder-disclaimer">This creates your requirements. Product matches will appear once verified retailer data is connected.</p>
          </form>
          {finderResult && (
            <div className="finder-result" aria-live="polite">
              <div className="finder-result-top"><span>YOUR SHOPPING BRIEF</span><CheckCircle2 size={19} /></div>
              <h4>Your search, made clearer.</h4>
              <div className="finder-result-grid">
                <div><small>CATEGORY</small><strong>{finderCategory}</strong></div>
                <div><small>BUDGET</small><strong>{finderBudget ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(finderBudget)) : "Flexible"}</strong></div>
                <div><small>INTENDED USE</small><strong>{finderPurpose}</strong></div>
                <div><small>TOP PRIORITY</small><strong>{finderPriority}</strong></div>
              </div>
              {finderDetails.trim() && <p className="finder-result-notes"><b>Your requirements:</b> {finderDetails.trim()}</p>}
              <p className="finder-result-note">Your preferences are ready. Live product recommendations are not shown yet because ShopIntel has not connected verified retailer product feeds.</p>
              <button type="button" className="finder-edit" onClick={() => setFinderResult(false)}>Edit my preferences</button>
            </div>
          )}
        </div>
      </section>

      <section className="categories-section" id="categories">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-kicker">01 — THE CATEGORY DIRECTORY</span>
            <h2>Good finds start here.</h2>
          </div>
          <p>Explore six carefully organised worlds. Start with what you need, then compare with confidence.</p>
        </div>
        <div className="category-grid">
          {filteredCategories.map((category, index) => (
            <a className="category-card" data-reveal href="#approach" key={category.name} style={{ "--card-delay": index * 65 + "ms" } as CSSProperties & { "--card-delay": string }}>
              <span className="category-art">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 1120px) 50vw, 33vw"
                  className="category-image"
                  priority={index === 0}
                />
                <span className="category-number">{category.number} / 06</span>
                <span className="category-image-label">EXPLORE CATEGORY</span>
              </span>
              <span className="category-card-footer">
                <span><strong>{category.name}</strong><small>{category.note}</small></span>
                <span className="category-arrow"><ArrowUpRight size={18} /></span>
              </span>
            </a>
          ))}
        </div>
        {filteredCategories.length === 0 && (
          <div className="empty-search">No category matches “{query}”. Try Fashion, Footwear, Electronics, Beauty, Home or Accessories.</div>
        )}
      </section>

      <section className="why-section" id="why">
        <div className="why-intro" data-reveal>
          <span className="section-kicker">WHY SHOPINTEL?</span>
          <h2>A smarter way<br />to shop.</h2>
          <p>More than a shopping platform — your intelligent shopping companion.</p>
          <a href="#approach" className="learn-link">Learn more <ArrowRight size={16} /></a>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <article className="benefit-card" data-reveal key={benefit.title} style={{ "--card-delay": index * 80 + "ms" } as CSSProperties & { "--card-delay": string }}>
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
        <div className="approach-copy" data-reveal>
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
