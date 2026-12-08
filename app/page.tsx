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


const demoProducts = [
  {
    "id": "demo-1",
    "category": "Fashion",
    "name": "Everyday Cotton Oversized T-Shirt",
    "brand": "Northline",
    "price": 649,
    "mrp": 999,
    "description": "Soft cotton feel with a relaxed everyday fit."
  },
  {
    "id": "demo-2",
    "category": "Fashion",
    "name": "Classic Oxford Button-Down Shirt",
    "brand": "Thread & Form",
    "price": 736,
    "mrp": 990,
    "description": "A versatile shirt for work, study and weekends."
  },
  {
    "id": "demo-3",
    "category": "Fashion",
    "name": "Straight-Fit Denim Jeans",
    "brand": "Common Ground",
    "price": 873,
    "mrp": 1180,
    "description": "Clean straight fit designed for daily wear."
  },
  {
    "id": "demo-4",
    "category": "Fashion",
    "name": "Lightweight Zip-Up Hoodie",
    "brand": "Urban Loom",
    "price": 1010,
    "mrp": 1360,
    "description": "An easy layering piece for cooler days."
  },
  {
    "id": "demo-5",
    "category": "Fashion",
    "name": "Linen-Blend Summer Shirt",
    "brand": "Coastline",
    "price": 1147,
    "mrp": 1550,
    "description": "Breathable linen blend with a relaxed silhouette."
  },
  {
    "id": "demo-6",
    "category": "Fashion",
    "name": "Minimal Everyday Kurta",
    "brand": "Aarav Studio",
    "price": 899,
    "mrp": 1210,
    "description": "A simple kurta for casual and festive occasions."
  },
  {
    "id": "demo-7",
    "category": "Fashion",
    "name": "Women's Relaxed Fit Trousers",
    "brand": "Mode Collective",
    "price": 1421,
    "mrp": 1920,
    "description": "Tailored look with a comfortable relaxed fit."
  },
  {
    "id": "demo-8",
    "category": "Fashion",
    "name": "Basic Crew-Neck Sweatshirt",
    "brand": "Northline",
    "price": 999,
    "mrp": 1350,
    "description": "A clean staple for everyday layering."
  },
  {
    "id": "demo-9",
    "category": "Fashion",
    "name": "Printed Casual Co-ord Set",
    "brand": "Mysa Edit",
    "price": 1695,
    "mrp": 2290,
    "description": "A coordinated outfit for easy styling."
  },
  {
    "id": "demo-10",
    "category": "Fashion",
    "name": "Classic Denim Jacket",
    "brand": "Thread & Form",
    "price": 1832,
    "mrp": 2470,
    "description": "A timeless outer layer for casual outfits."
  },
  {
    "id": "demo-11",
    "category": "Footwear",
    "name": "Everyday Running Sneakers",
    "brand": "StrideLab",
    "price": 1969,
    "mrp": 2660,
    "description": "Cushioned everyday trainers for active routines."
  },
  {
    "id": "demo-12",
    "category": "Footwear",
    "name": "Minimal White Low-Top Sneakers",
    "brand": "Common Ground",
    "price": 2106,
    "mrp": 2840,
    "description": "Clean low-top profile for everyday outfits."
  },
  {
    "id": "demo-13",
    "category": "Footwear",
    "name": "Lightweight Walking Shoes",
    "brand": "Pace & Co.",
    "price": 2243,
    "mrp": 3030,
    "description": "Comfort-focused shoes for daily walks."
  },
  {
    "id": "demo-14",
    "category": "Footwear",
    "name": "Classic Canvas High-Tops",
    "brand": "Streetform",
    "price": 2380,
    "mrp": 3210,
    "description": "Casual canvas shoes with a timeless shape."
  },
  {
    "id": "demo-15",
    "category": "Footwear",
    "name": "Cushioned Sports Trainers",
    "brand": "StrideLab",
    "price": 2517,
    "mrp": 3400,
    "description": "Supportive trainers for gym and sports sessions."
  },
  {
    "id": "demo-16",
    "category": "Footwear",
    "name": "Everyday Slide Sandals",
    "brand": "Soleway",
    "price": 599,
    "mrp": 899,
    "description": "Easy slip-on sandals for relaxed days."
  },
  {
    "id": "demo-17",
    "category": "Footwear",
    "name": "Leather-Look Formal Loafers",
    "brand": "Form & Sole",
    "price": 2791,
    "mrp": 3770,
    "description": "Smart-casual loafers for polished outfits."
  },
  {
    "id": "demo-18",
    "category": "Footwear",
    "name": "Trail-Inspired Outdoor Shoes",
    "brand": "TerraStep",
    "price": 2928,
    "mrp": 3950,
    "description": "Grippy style for light outdoor adventures."
  },
  {
    "id": "demo-19",
    "category": "Footwear",
    "name": "Classic Running Shoes",
    "brand": "Pace & Co.",
    "price": 3065,
    "mrp": 4140,
    "description": "Versatile running shoes with a simple design."
  },
  {
    "id": "demo-20",
    "category": "Footwear",
    "name": "Comfort Fit Casual Flats",
    "brand": "Soleway",
    "price": 899,
    "mrp": 1210,
    "description": "An easy pair for everyday wear."
  },
  {
    "id": "demo-21",
    "category": "Electronics",
    "name": "Wireless Over-Ear Headphones",
    "brand": "Audion",
    "price": 3339,
    "mrp": 4510,
    "description": "Wireless listening with cushioned ear cups."
  },
  {
    "id": "demo-22",
    "category": "Electronics",
    "name": "Compact Bluetooth Speaker",
    "brand": "SoundNest",
    "price": 3476,
    "mrp": 4690,
    "description": "Portable audio for desks and small rooms."
  },
  {
    "id": "demo-23",
    "category": "Electronics",
    "name": "Smart Fitness Band",
    "brand": "PulseTech",
    "price": 613,
    "mrp": 830,
    "description": "Track daily activity and basic wellness metrics."
  },
  {
    "id": "demo-24",
    "category": "Electronics",
    "name": "Mechanical Keyboard",
    "brand": "Keycraft",
    "price": 750,
    "mrp": 1010,
    "description": "Tactile typing feel for study and desk setups."
  },
  {
    "id": "demo-25",
    "category": "Electronics",
    "name": "Wireless Optical Mouse",
    "brand": "ClickWorks",
    "price": 699,
    "mrp": 999,
    "description": "A compact wireless mouse for everyday work."
  },
  {
    "id": "demo-26",
    "category": "Electronics",
    "name": "1080p Webcam",
    "brand": "ViewPoint",
    "price": 1024,
    "mrp": 1380,
    "description": "A simple webcam for online classes and calls."
  },
  {
    "id": "demo-27",
    "category": "Electronics",
    "name": "USB-C 20W Wall Charger",
    "brand": "Voltwise",
    "price": 599,
    "mrp": 899,
    "description": "Compact USB-C charging for compatible devices."
  },
  {
    "id": "demo-28",
    "category": "Electronics",
    "name": "Portable SSD 500GB",
    "brand": "DataDock",
    "price": 1298,
    "mrp": 1750,
    "description": "Portable storage for files and backups."
  },
  {
    "id": "demo-29",
    "category": "Electronics",
    "name": "Foldable Laptop Stand",
    "brand": "DeskMode",
    "price": 899,
    "mrp": 1210,
    "description": "Raise your laptop for a more comfortable desk setup."
  },
  {
    "id": "demo-30",
    "category": "Electronics",
    "name": "Wireless Earbuds",
    "brand": "Audion",
    "price": 1572,
    "mrp": 2120,
    "description": "Compact earbuds for music and everyday calls."
  },
  {
    "id": "demo-31",
    "category": "Beauty",
    "name": "Daily Hydration Face Moisturiser",
    "brand": "Dew Theory",
    "price": 349,
    "mrp": 499,
    "description": "A lightweight moisturiser for daily skincare."
  },
  {
    "id": "demo-32",
    "category": "Beauty",
    "name": "Gentle Foaming Face Cleanser",
    "brand": "Bare Basics",
    "price": 299,
    "mrp": 449,
    "description": "A gentle daily cleanser for a simple routine."
  },
  {
    "id": "demo-33",
    "category": "Beauty",
    "name": "SPF 50 Daily Sunscreen",
    "brand": "Sunward",
    "price": 499,
    "mrp": 699,
    "description": "Everyday sun protection in a lightweight formula."
  },
  {
    "id": "demo-34",
    "category": "Beauty",
    "name": "Nourishing Hair Conditioner",
    "brand": "Root & Ritual",
    "price": 379,
    "mrp": 549,
    "description": "A conditioning step for a smoother hair feel."
  },
  {
    "id": "demo-35",
    "category": "Beauty",
    "name": "Vitamin C Face Serum",
    "brand": "Glowfield",
    "price": 599,
    "mrp": 899,
    "description": "A brightening-focused serum for skincare routines."
  },
  {
    "id": "demo-36",
    "category": "Beauty",
    "name": "Tinted Lip Balm",
    "brand": "Petal Pop",
    "price": 199,
    "mrp": 299,
    "description": "A simple lip balm with a hint of tint."
  },
  {
    "id": "demo-37",
    "category": "Beauty",
    "name": "Body Lotion 200ml",
    "brand": "Dew Theory",
    "price": 329,
    "mrp": 479,
    "description": "Daily body moisturiser with a soft finish."
  },
  {
    "id": "demo-38",
    "category": "Beauty",
    "name": "Gentle Micellar Cleanser",
    "brand": "Bare Basics",
    "price": 399,
    "mrp": 599,
    "description": "A no-rinse cleansing option for daily use."
  },
  {
    "id": "demo-39",
    "category": "Beauty",
    "name": "Nourishing Hand Cream",
    "brand": "Petal Pop",
    "price": 179,
    "mrp": 269,
    "description": "A compact hand cream for everyday care."
  },
  {
    "id": "demo-40",
    "category": "Beauty",
    "name": "Daily Hair Serum",
    "brand": "Root & Ritual",
    "price": 449,
    "mrp": 649,
    "description": "A finishing serum for a smoother-looking style."
  },
  {
    "id": "demo-41",
    "category": "Home & Living",
    "name": "Minimal Ceramic Table Lamp",
    "brand": "Hearth & Home",
    "price": 3079,
    "mrp": 4160,
    "description": "A warm accent lamp for bedside or desk."
  },
  {
    "id": "demo-42",
    "category": "Home & Living",
    "name": "Cotton Cushion Cover Set",
    "brand": "Softspace",
    "price": 499,
    "mrp": 799,
    "description": "Simple cushion covers to refresh a living space."
  },
  {
    "id": "demo-43",
    "category": "Home & Living",
    "name": "Insulated Stainless Steel Bottle",
    "brand": "Everyday Objects",
    "price": 599,
    "mrp": 899,
    "description": "A reusable bottle for daily routines."
  },
  {
    "id": "demo-44",
    "category": "Home & Living",
    "name": "Textured Ceramic Planter",
    "brand": "Hearth & Home",
    "price": 399,
    "mrp": 599,
    "description": "A clean planter for indoor greenery."
  },
  {
    "id": "demo-45",
    "category": "Home & Living",
    "name": "Soft Knit Throw Blanket",
    "brand": "Softspace",
    "price": 627,
    "mrp": 850,
    "description": "A cosy throw for sofas and reading corners."
  },
  {
    "id": "demo-46",
    "category": "Home & Living",
    "name": "Wooden Desk Organiser",
    "brand": "DeskMode",
    "price": 699,
    "mrp": 999,
    "description": "Keep stationery and small desk items together."
  },
  {
    "id": "demo-47",
    "category": "Home & Living",
    "name": "LED Bedside Night Light",
    "brand": "Luma Living",
    "price": 549,
    "mrp": 799,
    "description": "A compact light for a calm bedside setup."
  },
  {
    "id": "demo-48",
    "category": "Home & Living",
    "name": "Glass Storage Jar Set",
    "brand": "Everyday Objects",
    "price": 449,
    "mrp": 699,
    "description": "Reusable jars for organised kitchen storage."
  },
  {
    "id": "demo-49",
    "category": "Home & Living",
    "name": "Minimal Wall Clock",
    "brand": "Hearth & Home",
    "price": 799,
    "mrp": 1080,
    "description": "A simple wall clock with a clean dial."
  },
  {
    "id": "demo-50",
    "category": "Home & Living",
    "name": "Cotton Bath Towel Set",
    "brand": "Softspace",
    "price": 899,
    "mrp": 1210,
    "description": "Soft everyday towels for the bathroom."
  },
  {
    "id": "demo-51",
    "category": "Accessories",
    "name": "Minimal Analog Wristwatch",
    "brand": "Hourmark",
    "price": 1449,
    "mrp": 1960,
    "description": "A clean everyday watch with a classic dial."
  },
  {
    "id": "demo-52",
    "category": "Accessories",
    "name": "Everyday Crossbody Bag",
    "brand": "Carrywell",
    "price": 1586,
    "mrp": 2140,
    "description": "A compact bag for daily essentials."
  },
  {
    "id": "demo-53",
    "category": "Accessories",
    "name": "Slim Card Holder",
    "brand": "Form & Fold",
    "price": 399,
    "mrp": 599,
    "description": "A minimal card holder for everyday carry."
  },
  {
    "id": "demo-54",
    "category": "Accessories",
    "name": "Classic Polarised Sunglasses",
    "brand": "Dayframe",
    "price": 899,
    "mrp": 1210,
    "description": "A versatile frame for sunny days."
  },
  {
    "id": "demo-55",
    "category": "Accessories",
    "name": "Stainless Steel Pendant Necklace",
    "brand": "Mysa Edit",
    "price": 699,
    "mrp": 999,
    "description": "A subtle accessory for everyday outfits."
  },
  {
    "id": "demo-56",
    "category": "Accessories",
    "name": "Canvas Everyday Backpack",
    "brand": "Carrywell",
    "price": 2134,
    "mrp": 2880,
    "description": "A practical backpack for study and commuting."
  },
  {
    "id": "demo-57",
    "category": "Accessories",
    "name": "Braided Casual Belt",
    "brand": "Form & Fold",
    "price": 499,
    "mrp": 749,
    "description": "A simple belt to finish casual looks."
  },
  {
    "id": "demo-58",
    "category": "Accessories",
    "name": "Compact Travel Wallet",
    "brand": "Waymark",
    "price": 599,
    "mrp": 899,
    "description": "Organise cards and travel essentials."
  },
  {
    "id": "demo-59",
    "category": "Accessories",
    "name": "Minimal Hoop Earrings",
    "brand": "Mysa Edit",
    "price": 349,
    "mrp": 549,
    "description": "Lightweight hoops with a simple finish."
  },
  {
    "id": "demo-60",
    "category": "Accessories",
    "name": "Classic Baseball Cap",
    "brand": "Dayframe",
    "price": 449,
    "mrp": 699,
    "description": "An easy casual cap for everyday wear."
  }
];


const productColours: Record<string, { name: string; hex: string }[]> = {
  Fashion: [
    { name: "Black", hex: "#292929" },
    { name: "Ivory", hex: "#EEE7D8" },
    { name: "Cobalt", hex: "#3658C8" },
    { name: "Cherry", hex: "#C94E5B" },
    { name: "Sage", hex: "#91A78C" },
  ],
  Footwear: [
    { name: "White", hex: "#F3F3F0" },
    { name: "Black", hex: "#262626" },
    { name: "Scarlet", hex: "#D33E3E" },
    { name: "Navy", hex: "#2A416C" },
    { name: "Sand", hex: "#CBB89B" },
  ],
  Electronics: [
    { name: "Graphite", hex: "#444950" },
    { name: "Silver", hex: "#BEC4CB" },
    { name: "Arctic", hex: "#F1F3F5" },
    { name: "Midnight", hex: "#263C68" },
    { name: "Lilac", hex: "#B8A9D2" },
  ],
  Beauty: [
    { name: "Rose", hex: "#D58FA2" },
    { name: "Peach", hex: "#E5A58B" },
    { name: "Berry", hex: "#843C62" },
    { name: "Nude", hex: "#C99E83" },
    { name: "Mint", hex: "#A7C9BC" },
  ],
  "Home & Living": [
    { name: "Natural", hex: "#E3D7C3" },
    { name: "Terracotta", hex: "#BB745A" },
    { name: "Forest", hex: "#47745A" },
    { name: "Mustard", hex: "#D2A52B" },
    { name: "Charcoal", hex: "#494949" },
  ],
  Accessories: [
    { name: "Gold", hex: "#C6A354" },
    { name: "Silver", hex: "#B8BEC7" },
    { name: "Tan", hex: "#B77F55" },
    { name: "Black", hex: "#282828" },
    { name: "Teal", hex: "#3D8988" },
  ],
};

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
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [productSearch, setProductSearch] = useState("");
  const [productSort, setProductSort] = useState("featured");
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [shortlistOnly, setShortlistOnly] = useState(false);
  const [selectedColours, setSelectedColours] = useState<Record<string, string>>({});
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [compareSelection, setCompareSelection] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareNotice, setCompareNotice] = useState("");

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

  function openCategory(categoryName: string) {
    setActiveCategory(categoryName);
    setProductSearch("");
    setShortlistOnly(false);
    setCompareNotice("");
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const exactMatch = categories.find((category) =>
      category.name.toLowerCase() === query.trim().toLowerCase()
    );
    setActiveCategory(exactMatch?.name ?? null);
    setProductSearch("");
    setShortlistOnly(false);
    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleFinderSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFinderResult(true);
  }

  function toggleShortlist(productId: string) {
    setShortlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  }

  function toggleCompare(productId: string) {
    if (compareSelection.includes(productId)) {
      setCompareSelection((current) => current.filter((id) => id !== productId));
      setCompareNotice("");
      return;
    }
    if (compareSelection.length >= 3) {
      setCompareNotice("Compare up to three demo products at a time.");
      return;
    }
    setCompareSelection((current) => [...current, productId]);
    setCompareNotice("");
  }

  const visibleProducts = useMemo(() => {
    const term = productSearch.trim().toLowerCase();
    const filtered = demoProducts.filter((product) => {
      const matchesCategory = product.category === activeCategory;
      const matchesTerm = !term || (
        product.name + " " + product.brand + " " + product.category + " " +
        (productColours[product.category] ?? []).map((colour) => colour.name).join(" ")
      ).toLowerCase().includes(term);
      const matchesShortlist = !shortlistOnly || shortlist.includes(product.id);
      return matchesCategory && matchesTerm && matchesShortlist;
    });
    if (productSort === "price-low") filtered.sort((a, b) => a.price - b.price);
    if (productSort === "price-high") filtered.sort((a, b) => b.price - a.price);
    return filtered;
  }, [activeCategory, productSearch, productSort, shortlist, shortlistOnly]);

  const selectedProductData = demoProducts.find((product) => product.id === selectedProduct);
  const compareProducts = demoProducts.filter((product) => compareSelection.includes(product.id));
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
          <a href="#categories" onClick={closeMenu}>Browse products</a>
          <a href="#categories" onClick={() => { setCompareOpen(true); closeMenu(); }}>Compare</a>
          <a href="#finder" onClick={closeMenu}>AI Guide</a>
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
              <span>What&apos;s your budget? <small>Optional</small></span>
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
            <h2>{activeCategory ? activeCategory + " collection." : "Good finds start here."}</h2>
          </div>
          <p>{activeCategory
            ? "Explore this category, choose a colour, shortlist favourites or compare up to three demo items."
            : "Pick a category to open its own product collection. Every demo product lives inside its category."}</p>
        </div>

        {!activeCategory ? (
          <>
            <div className="category-grid">
              {filteredCategories.map((category, index) => (
                <button
                  type="button"
                  className="category-card"
                  data-category={category.name.toLowerCase().replace(/[^a-z]+/g, "-")}
                  key={category.name}
                  onClick={() => openCategory(category.name)}
                  aria-label={"Open " + category.name + " products"}
                  style={{ "--card-delay": index * 65 + "ms" } as CSSProperties & { "--card-delay": string }}
                >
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
                    <span className="category-image-label">OPEN COLLECTION</span>
                  </span>
                  <span className="category-card-footer">
                    <span><strong>{category.name}</strong><small>{category.note}</small></span>
                    <span className="category-arrow"><ArrowUpRight size={18} /></span>
                  </span>
                </button>
              ))}
            </div>
            {filteredCategories.length === 0 && (
              <div className="empty-search">No category matches “{query}”. Try Fashion, Footwear, Electronics, Beauty, Home or Accessories.</div>
            )}
            <p className="category-directory-note">60 fictional test listings · 10 products in each category · Demo data only</p>
          </>
        ) : (
          <div className="category-catalogue" id="products" data-category={activeCategory.toLowerCase().replace(/[^a-z]+/g, "-")} aria-live="polite">
            <div className="catalogue-topline">
              <button type="button" className="catalogue-back" onClick={() => { setActiveCategory(null); setQuery(""); setProductSearch(""); setShortlistOnly(false); setCompareOpen(false); setCompareNotice(""); }}>
                <ArrowRight size={15} /> All categories
              </button>
              <span className="catalogue-count">{visibleProducts.length} of 10 items shown</span>
            </div>

            <div className="catalogue-toolbar">
              <label className="product-search">
                <Search size={16} />
                <input
                  aria-label={"Search " + activeCategory + " products"}
                  placeholder={"Search in " + activeCategory + "..."}
                  value={productSearch}
                  onChange={(event) => setProductSearch(event.target.value)}
                />
              </label>
              <select aria-label="Sort category products" value={productSort} onChange={(event) => setProductSort(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
              <button
                type="button"
                className={shortlistOnly ? "catalogue-toggle active" : "catalogue-toggle"}
                onClick={() => setShortlistOnly((current) => !current)}
              >
                <Heart size={15} /> {shortlistOnly ? "Showing shortlist" : "My shortlist"} ({shortlist.filter((id) => demoProducts.some((product) => product.id === id && product.category === activeCategory)).length})
              </button>
              <button type="button" className="catalogue-toggle compare-toggle" onClick={() => setCompareOpen((current) => !current)}>
                <SlidersHorizontal size={15} /> Compare ({compareSelection.length})
              </button>
            </div>

            {compareNotice && <p className="compare-notice" role="status">{compareNotice}</p>}

            <div className="products-meta">
              <span>{activeCategory} · {visibleProducts.length} demo products</span>
              <span>Fictional sample prices · No retailer offers</span>
            </div>

            <div className="product-grid">
              {visibleProducts.map((product, index) => {
                const colours = productColours[product.category] ?? [];
                const chosenColour = colours.find((colour) => colour.name === selectedColours[product.id]) ?? colours[0];
                return (
                  <article className="product-card" key={product.id} style={{ "--card-delay": (index % 4) * 45 + "ms" } as CSSProperties & { "--card-delay": string }}>
                    <button type="button" className="product-art-button" onClick={() => setSelectedProduct(product.id)} aria-label={"View " + product.name + " details"}>
                      <span className="product-art" style={{ "--product-tint": chosenColour?.hex ?? "#635BFF" } as CSSProperties}>
                        <span className="product-art-code">{product.category === "Home & Living" ? "H/L" : product.category.slice(0, 2).toUpperCase()}</span>
                        <span className="demo-tag">DEMO ITEM</span>
                        <span className="product-orbit" />
                        <span className="product-art-open">View details <ArrowUpRight size={13} /></span>
                      </span>
                    </button>
                    <div className="product-card-body">
                      <div className="product-brand-row"><span>{product.brand}</span><span>{product.category}</span></div>
                      <button type="button" className="product-title-button" onClick={() => setSelectedProduct(product.id)}>{product.name}</button>
                      <p>{product.description}</p>
                      <div className="product-price-row"><strong>₹{product.price.toLocaleString("en-IN")}</strong><del>₹{product.mrp.toLocaleString("en-IN")}</del><small>Sample price</small></div>

                      <div className="product-colours">
                        <span>Colour: <strong>{chosenColour?.name ?? "Sample"}</strong></span>
                        <div className="colour-swatches" role="group" aria-label={"Choose a colour for " + product.name}>
                          {colours.map((colour) => (
                            <button
                              type="button"
                              key={colour.name}
                              className={chosenColour?.name === colour.name ? "colour-swatch selected" : "colour-swatch"}
                              style={{ backgroundColor: colour.hex }}
                              title={colour.name}
                              aria-label={colour.name}
                              aria-pressed={chosenColour?.name === colour.name}
                              onClick={() => setSelectedColours((current) => ({ ...current, [product.id]: colour.name }))}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="product-card-actions">
                        <button type="button" className={shortlist.includes(product.id) ? "shortlist-button saved" : "shortlist-button"} onClick={() => toggleShortlist(product.id)}>
                          {shortlist.includes(product.id) ? "♥ Shortlisted" : "+ Shortlist"}
                        </button>
                        <button type="button" className={compareSelection.includes(product.id) ? "compare-product-button selected" : "compare-product-button"} onClick={() => toggleCompare(product.id)}>
                          {compareSelection.includes(product.id) ? "✓ Comparing" : "⇄ Compare"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            {visibleProducts.length === 0 && (
              <div className="empty-search">
                {shortlistOnly
                  ? "No shortlisted products in this category yet. Add a product to your shortlist first."
                  : "No demo products match this search. Try another name or colour."}
              </div>
            )}
            <p className="products-disclaimer">DEMO DATA ONLY · Fictional names, brands and sample prices · Colour choices are illustrative · No real stock, retailer links or availability</p>
          </div>
        )}

        {compareOpen && (
          <div className="compare-panel" aria-live="polite">
            <div className="compare-panel-heading">
              <div><span className="section-kicker">SHOPINTEL COMPARISON</span><h3>Compare your picks</h3></div>
              <button type="button" className="compare-close" onClick={() => setCompareOpen(false)} aria-label="Close comparison"><X size={18} /></button>
            </div>
            {compareProducts.length === 0 ? (
              <p className="compare-empty">Choose up to three products from any category using the Compare button on each product card. Your comparison will appear here.</p>
            ) : (
              <div className="compare-table-wrap">
                <table className="compare-table">
                  <thead><tr><th>Product</th><th>Category</th><th>Sample price</th><th>Selected colour</th><th /></tr></thead>
                  <tbody>
                    {compareProducts.map((product) => {
                      const colours = productColours[product.category] ?? [];
                      const chosenColour = colours.find((colour) => colour.name === selectedColours[product.id]) ?? colours[0];
                      return (
                        <tr key={product.id}>
                          <td><strong>{product.name}</strong><small>{product.brand}</small></td>
                          <td>{product.category}</td>
                          <td>₹{product.price.toLocaleString("en-IN")}</td>
                          <td><span className="compare-colour-dot" style={{ backgroundColor: chosenColour?.hex ?? "#ddd" }} />{chosenColour?.name ?? "Sample"}</td>
                          <td><button type="button" className="compare-remove" onClick={() => toggleCompare(product.id)}>Remove</button></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </section>

      {selectedProductData && (
        <div className="product-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="product-modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close product details"><X size={19} /></button>
            <span className="section-kicker">DEMO PRODUCT DETAILS</span>
            <p className="product-modal-category">{selectedProductData.category} / {selectedProductData.brand}</p>
            <h3 id="product-modal-title">{selectedProductData.name}</h3>
            <p>{selectedProductData.description}</p>
            <div className="product-modal-price"><strong>₹{selectedProductData.price.toLocaleString("en-IN")}</strong><del>₹{selectedProductData.mrp.toLocaleString("en-IN")}</del><small>Illustrative sample price only</small></div>
            <p className="product-modal-note">This is a fictional test listing created for interface testing. It is not a live retailer offer and cannot be purchased here.</p>
            <div className="product-modal-actions">
              <button type="button" className="shortlist-button" onClick={() => toggleShortlist(selectedProductData.id)}>{shortlist.includes(selectedProductData.id) ? "♥ Shortlisted" : "+ Add to shortlist"}</button>
              <button type="button" className="compare-product-button" onClick={() => toggleCompare(selectedProductData.id)}>{compareSelection.includes(selectedProductData.id) ? "✓ Comparing" : "⇄ Add to compare"}</button>
            </div>
          </section>
        </div>
      )}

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
          <h2>Good shopping isn&apos;t about more options.<br /><em>It&apos;s about the right context.</em></h2>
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