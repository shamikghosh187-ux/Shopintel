"use client";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Heart, Menu, Search, ShieldCheck, Sparkles, X } from "lucide-react";

const categories = [
  { name: "Fashion", note: "Clothing & everyday style" },
  { name: "Electronics", note: "Tech worth comparing" },
  { name: "Footwear", note: "Find your next pair" },
  { name: "Beauty", note: "Everyday essentials" },
  { name: "Home & Living", note: "Make your space better" },
  { name: "Accessories", note: "The finishing touches" },
];
const products = [
  { id: 1, name: "Everyday Classic Sneakers", category: "Footwear", price: 1899, old: 2999, shop: "Style Store", tag: "Popular pick", tone: "mint", rating: "4.6" },
  { id: 2, name: "Minimal Everyday Backpack", category: "Fashion", price: 1299, old: 1999, shop: "Urban Edit", tag: "Good value", tone: "sand", rating: "4.4" },
  { id: 3, name: "Wireless Sound Studio", category: "Electronics", price: 2499, old: 3499, shop: "Tech Market", tag: "Trending", tone: "lavender", rating: "4.7" },
  { id: 4, name: "Modern Dial Wristwatch", category: "Accessories", price: 2199, old: 3299, shop: "Time & Co.", tag: "Editor pick", tone: "blue", rating: "4.5" },
  { id: 5, name: "Daily Skin Essentials Set", category: "Beauty", price: 899, old: 1299, shop: "Glow House", tag: "Popular pick", tone: "rose", rating: "4.3" },
  { id: 6, name: "Soft Texture Table Lamp", category: "Home & Living", price: 1599, old: 2299, shop: "Nest Living", tag: "Good value", tone: "peach", rating: "4.5" },
];
const money = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export default function Home() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");
  const [saved, setSaved] = useState<number[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const shown = useMemo(() => products.filter(p => (active === "All" || p.category === active) && (p.name + " " + p.category + " " + p.shop).toLowerCase().includes(query.toLowerCase())), [active, query]);
  const jump = () => document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
  return <main id="top">
    <div className="announcement"><span className="dot" /> A smarter way to shop is taking shape <a href="#discover">Discover ShopIntel ↗</a></div>
    <header className="header">
      <a className="brand" href="#top"><b>S</b> shop<span>intel</span><i>.</i></a>
      <nav className={menuOpen ? "nav open" : "nav"}><a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a><a href="#discover" onClick={() => setMenuOpen(false)}>Discover</a><a href="#how" onClick={() => setMenuOpen(false)}>How it works</a></nav>
      <div className="header-actions"><button className="icon-button" onClick={jump} aria-label="Search"><Search size={18}/></button><button className="sign-in" onClick={() => alert("Accounts are coming in a future ShopIntel update.")}>Sign in <ArrowUpRight size={14}/></button><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><span/> THE INTELLIGENCE BEHIND EVERY BUY</div><h1>Good choices.<br/><em>Better buys.</em></h1><p>Shopping should feel clear, not complicated. Discover products, explore your options and make your next purchase with confidence.</p>
        <div className="search-box"><Search size={19}/><input aria-label="Search products" value={query} onChange={e => {setQuery(e.target.value);setActive("All");}} onKeyDown={e => {if(e.key === "Enter") jump();}} placeholder="What are you looking for today?"/><button onClick={jump}>Explore <ArrowRight size={16}/></button></div>
        <div className="hero-points"><span><ShieldCheck size={15}/> Independent discovery</span><span>✓ Clear comparisons</span><span><Sparkles size={15}/> Smarter decisions</span></div>
      </div>
      <aside className="brief"><div className="brief-top"><span>THE SHOPPING BRIEF</span><b>✳ LIVE CONCEPT</b></div><h2>A little more insight.<br/>A lot more confidence.</h2><div className="brief-row"><b>↗</b><div><strong>Compare with clarity</strong><small>See options side by side</small></div></div><div className="brief-row"><b>⌘</b><div><strong>Find what fits you</strong><small>Explore by needs and budget</small></div></div><div className="brief-bottom"><i>S</i> Less guesswork. More good decisions.</div></aside>
    </section>
    <div className="trust"><span><b>01</b> Discover across categories</span><span><b>02</b> Understand your options</span><span><b>03</b> Choose with confidence</span></div>
    <section className="section" id="categories"><div className="section-head"><div><div className="eyebrow"><span/> EXPLORE YOUR INTERESTS</div><h2>One place. <em>Every kind of find.</em></h2></div><p>From everyday essentials to the things you’ve been eyeing. Start wherever your curiosity takes you.</p></div><div className="category-grid">{categories.map((c,i)=><button className="category" key={c.name} onClick={()=>{setActive(c.name);jump();}}><small>0{i+1}</small><strong>{c.name}</strong><span>{c.note}</span><ArrowUpRight size={18}/></button>)}</div></section>
    <section className="discover" id="discover"><div className="section discover-inner"><div className="section-head"><div><div className="eyebrow"><span/> A STARTING POINT</div><h2>Worth a <em>closer look.</em></h2></div><p>A sample of what discovering smarter shopping can look like. Product listings are demo content for now.</p></div>
      <div className="toolbar"><div className="filters">{["All",...categories.map(c=>c.name)].map(c=><button key={c} className={active===c?"selected":""} onClick={()=>setActive(c)}>{c}</button>)}</div><small>{shown.length} demo finds</small></div>
      {shown.length ? <div className="product-grid">{shown.map(p=><article className="product" key={p.id}><div className={"product-art "+p.tone}><label>{p.tag}</label><button className={saved.includes(p.id)?"heart saved":"heart"} onClick={()=>setSaved(old=>old.includes(p.id)?old.filter(x=>x!==p.id):[...old,p.id])} aria-label="Save product"><Heart size={17} fill={saved.includes(p.id)?"currentColor":"none"}/></button><span>{p.category.slice(0,1)}</span><small>SHOPINTEL SELECT</small></div><div className="product-info"><div className="product-meta">{p.category}<b>★ {p.rating}</b></div><h3>{p.name}</h3><small>Listed by {p.shop}</small><div className="price-row"><div><strong>{money(p.price)}</strong><del>{money(p.old)}</del></div><button onClick={()=>alert("Product details and retailer links will be added in a later phase.")}>View <ArrowUpRight size={16}/></button></div></div></article>)}</div> : <div className="empty"><h3>No demo products found</h3><p>Try another search or category.</p><button onClick={()=>{setQuery("");setActive("All");}}>Clear filters</button></div>}
      <p className="demo-note">Demo catalogue · Prices and ratings are illustrative, not live retailer offers.</p>
    </div></section>
    <section className="section how" id="how"><div><div className="eyebrow"><span/> THE SHOPINTEL APPROACH</div><h2>Buy less blindly.<br/><em>Choose more wisely.</em></h2><p>We’re building a calmer, clearer way to navigate the world of online shopping. No noise. Just useful insight.</p><button className="text-link" onClick={jump}>Start exploring <ArrowRight size={16}/></button></div><div className="steps"><article><b>01</b><div><strong>Start with what you need</strong><p>Browse categories or search for something specific.</p></div></article><article><b>02</b><div><strong>Explore your options</strong><p>Get a clearer view of products and available choices.</p></div></article><article><b>03</b><div><strong>Make the call</strong><p>Choose what works for your priorities and budget.</p></div></article></div></section>
    <section className="closing"><div><small>A BETTER WAY TO BUY</small><h2>Your next good find<br/>starts right here.</h2><button onClick={jump}>Explore ShopIntel <ArrowRight size={17}/></button></div><span className="closing-mark">S<span>.</span></span></section>
    <footer><div className="footer-main"><div><a className="brand" href="#top"><b>S</b> shop<span>intel</span><i>.</i></a><p>Smarter shopping begins with better information.</p></div><div><small>EXPLORE</small><a href="#categories">Categories</a><a href="#discover">Discover</a><a href="#how">How it works</a></div><div><small>SHOPINTEL</small><a href="#how">About us</a><a href="mailto:hello@shopintel.in">Contact</a><a href="#top">Back to top ↑</a></div><div><small>BUILT FOR BETTER DECISIONS</small><p>Independent shopping discovery, designed around you.</p></div></div><div className="footer-bottom">© 2026 ShopIntel. A Tech Symphony product concept.<span>Made for smarter choices ♥</span></div></footer>
  </main>;
}