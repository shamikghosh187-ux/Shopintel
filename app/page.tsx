"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from "react";
import {
  ArrowRight, ArrowUpRight, Search, Menu, X, ChevronDown, ChevronLeft, ChevronRight,
  CheckCircle2, Zap, ShieldCheck, BrainCircuit, Heart, Sparkles, SlidersHorizontal,
  FolderHeart, FolderPlus, BookmarkPlus, BellRing, TrendingDown, History, Target,
} from "lucide-react";
import { searchProductList } from "@/lib/catalog-search";
import PersonalizedDiscovery from "@/components/personalized-discovery";

type SavedCollection = {
  id: string;
  name: string;
  productIds: string[];
  createdAt: number;
};

type PriceObservation = {
  retailer: string;
  price: number;
  recordedAt: number;
};

type PriceWatch = {
  productId: string;
  targetPrice: string;
  observations: PriceObservation[];
};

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
    "description": "A relaxed oversized tee for easy daily outfits. The cotton-focused feel and simple shape make it a flexible base layer for casual plans and travel.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Fitness and sports"
    ],
    "features": [
      "Cotton-focused feel",
      "Relaxed oversized cut",
      "Short sleeves",
      "Easy layering"
    ],
    "strengths": [
      "Comfort",
      "Versatile styling",
      "Easy everyday wear"
    ],
    "priorityTags": [
      "value",
      "design"
    ],
    "tags": [
      "t shirt",
      "tee",
      "casual",
      "breathable",
      "relaxed",
      "basic"
    ]
  },
  {
    "id": "demo-2",
    "category": "Fashion",
    "name": "Classic Oxford Button-Down Shirt",
    "brand": "Thread & Form",
    "price": 736,
    "mrp": 990,
    "description": "A classic button-down with a neat collar and versatile profile. It can be styled for classes, office-like settings, smart casual plans or a polished everyday look.",
    "useCases": [
      "Work or study",
      "Everyday use",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "Oxford-inspired texture",
      "Button-down front",
      "Collared design",
      "Smart-casual styling"
    ],
    "strengths": [
      "Versatility",
      "Classic design",
      "Easy to dress up"
    ],
    "priorityTags": [
      "quality",
      "design",
      "value"
    ],
    "tags": [
      "shirt",
      "formal",
      "office",
      "college",
      "smart casual",
      "collar"
    ]
  },
  {
    "id": "demo-3",
    "category": "Fashion",
    "name": "Straight-Fit Denim Jeans",
    "brand": "Common Ground",
    "price": 873,
    "mrp": 1180,
    "description": "Straight-fit denim with a clean, easy-to-style silhouette. A dependable casual option for everyday outfits, weekend plans and travel days.",
    "useCases": [
      "Everyday use",
      "Travel"
    ],
    "features": [
      "Straight-leg profile",
      "Denim look",
      "Classic five-pocket styling",
      "Pairs with casual tops"
    ],
    "strengths": [
      "Versatile styling",
      "Everyday practicality"
    ],
    "priorityTags": [
      "quality",
      "design",
      "value"
    ],
    "tags": [
      "jeans",
      "denim",
      "trousers",
      "casual",
      "durable style"
    ]
  },
  {
    "id": "demo-4",
    "category": "Fashion",
    "name": "Lightweight Zip-Up Hoodie",
    "brand": "Urban Loom",
    "price": 1010,
    "mrp": 1360,
    "description": "A lightweight zip-up layer for changing weather and relaxed outfits. The easy front opening makes it simple to wear over tees and travel basics.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Fitness and sports"
    ],
    "features": [
      "Full front zip",
      "Lightweight layer",
      "Hooded design",
      "Easy to pack"
    ],
    "strengths": [
      "Layering",
      "Convenience",
      "Casual style"
    ],
    "priorityTags": [
      "value",
      "design"
    ],
    "tags": [
      "hoodie",
      "jacket",
      "warm",
      "zip",
      "layering",
      "travel"
    ]
  },
  {
    "id": "demo-5",
    "category": "Fashion",
    "name": "Linen-Blend Summer Shirt",
    "brand": "Coastline",
    "price": 1147,
    "mrp": 1550,
    "description": "A relaxed summer shirt with a linen-blend look and airy styling. Made for warm-weather outfits, holidays and casual occasions where a lighter feel is preferred.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Special occasion",
      "Gifting"
    ],
    "features": [
      "Linen-blend look",
      "Relaxed silhouette",
      "Warm-weather styling",
      "Button front"
    ],
    "strengths": [
      "Seasonal versatility",
      "Breathable-style design",
      "Refined casual look"
    ],
    "priorityTags": [
      "design",
      "quality"
    ],
    "tags": [
      "summer",
      "holiday",
      "vacation",
      "linen",
      "lightweight",
      "shirt"
    ]
  },
  {
    "id": "demo-6",
    "category": "Fashion",
    "name": "Minimal Everyday Kurta",
    "brand": "Aarav Studio",
    "price": 899,
    "mrp": 1210,
    "description": "A minimal kurta with a simple shape that works for everyday ethnic styling and small celebrations. Its understated design also makes it an easy gifting idea.",
    "useCases": [
      "Everyday use",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "Kurta silhouette",
      "Minimal detailing",
      "Easy-to-style profile",
      "Ethnic casual wear"
    ],
    "strengths": [
      "Cultural versatility",
      "Simple design",
      "Occasion flexibility"
    ],
    "priorityTags": [
      "design",
      "value"
    ],
    "tags": [
      "ethnic",
      "traditional",
      "festive",
      "kurta",
      "indian wear"
    ]
  },
  {
    "id": "demo-7",
    "category": "Fashion",
    "name": "Women's Relaxed Fit Trousers",
    "brand": "Mode Collective",
    "price": 1421,
    "mrp": 1920,
    "description": "Relaxed-fit trousers with a tailored-inspired finish. They bridge everyday comfort and smarter outfits for study, work settings or occasions that call for a neat look.",
    "useCases": [
      "Work or study",
      "Everyday use",
      "Special occasion"
    ],
    "features": [
      "Relaxed fit",
      "Tailored-inspired shape",
      "Smart-casual profile",
      "Easy outfit pairing"
    ],
    "strengths": [
      "Polished styling",
      "Versatility",
      "Comfort-led fit"
    ],
    "priorityTags": [
      "design",
      "quality"
    ],
    "tags": [
      "pants",
      "formal trousers",
      "office",
      "college",
      "smart",
      "bottomwear"
    ]
  },
  {
    "id": "demo-8",
    "category": "Fashion",
    "name": "Basic Crew-Neck Sweatshirt",
    "brand": "Northline",
    "price": 999,
    "mrp": 1350,
    "description": "A crew-neck sweatshirt designed as a simple layering staple. It suits casual days, cooler commutes and relaxed study sessions.",
    "useCases": [
      "Everyday use",
      "Work or study",
      "Travel",
      "Fitness and sports"
    ],
    "features": [
      "Crew neckline",
      "Long sleeves",
      "Layer-friendly shape",
      "Minimal styling"
    ],
    "strengths": [
      "Easy layering",
      "Everyday versatility",
      "Simple design"
    ],
    "priorityTags": [
      "value",
      "design"
    ],
    "tags": [
      "sweatshirt",
      "winter",
      "warm",
      "casual",
      "college",
      "layer"
    ]
  },
  {
    "id": "demo-9",
    "category": "Fashion",
    "name": "Printed Casual Co-ord Set",
    "brand": "Mysa Edit",
    "price": 1695,
    "mrp": 2290,
    "description": "A coordinated co-ord look that makes outfit planning simple. The matching pieces create a put-together style for outings, celebrations and gifting.",
    "useCases": [
      "Special occasion",
      "Gifting",
      "Everyday use"
    ],
    "features": [
      "Coordinated set",
      "Matching pieces",
      "Statement print",
      "Ready-made outfit"
    ],
    "strengths": [
      "Outfit convenience",
      "Distinctive style",
      "Occasion appeal"
    ],
    "priorityTags": [
      "design"
    ],
    "tags": [
      "co ord",
      "matching set",
      "outfit",
      "party",
      "printed",
      "fashion set"
    ]
  },
  {
    "id": "demo-10",
    "category": "Fashion",
    "name": "Classic Denim Jacket",
    "brand": "Thread & Form",
    "price": 1832,
    "mrp": 2470,
    "description": "A classic denim jacket for adding structure to casual outfits. It works as an outer layer over tees and shirts and is suited to travel or cooler evenings.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Special occasion",
      "Gifting"
    ],
    "features": [
      "Denim-inspired finish",
      "Front fastening",
      "Layering outerwear",
      "Classic jacket shape"
    ],
    "strengths": [
      "Layering versatility",
      "Timeless styling",
      "Wardrobe flexibility"
    ],
    "priorityTags": [
      "quality",
      "design"
    ],
    "tags": [
      "jacket",
      "outerwear",
      "denim",
      "winter",
      "layer",
      "casual"
    ]
  },
  {
    "id": "demo-61",
    "category": "Fashion",
    "name": "Printed Anarkali Kurti",
    "brand": "Mysa Edit",
    "price": 1199,
    "mrp": 1699,
    "description": "A flared Anarkali-style kurti for festive and everyday ethnic outfits. This fictional sample helps demonstrate style-family search.",
    "useCases": ["Everyday use", "Special occasion", "Gifting"],
    "features": ["Anarkali silhouette", "Flared hem", "Printed design", "Ethnic top"],
    "strengths": ["Versatile styling", "Occasion flexibility"],
    "priorityTags": ["design", "quality"],
    "tags": ["kurti", "kurtis", "anarkali", "flared kurti", "ethnic top", "women ethnic wear"]
  },
  {
    "id": "demo-62",
    "category": "Fashion",
    "name": "Straight-Cut Cotton Kurti",
    "brand": "Thread & Form",
    "price": 799,
    "mrp": 1199,
    "description": "A straight-cut cotton kurti concept for daily wear, study and casual outings. This is a fictional search-test listing.",
    "useCases": ["Everyday use", "Work or study", "Travel"],
    "features": ["Straight-cut shape", "Cotton-look fabric", "Side-slit styling", "Daily ethnic wear"],
    "strengths": ["Everyday practicality", "Easy styling"],
    "priorityTags": ["value", "quality"],
    "tags": ["kurti", "kurtis", "straight kurti", "cotton kurti", "ethnic top", "daily wear"]
  },
  {
    "id": "demo-63",
    "category": "Fashion",
    "name": "A-Line Printed Long Kurti",
    "brand": "Aarav Studio",
    "price": 949,
    "mrp": 1399,
    "description": "An A-line long kurti with a printed finish for relaxed ethnic styling. This fictional sample demonstrates another kurti style family.",
    "useCases": ["Everyday use", "Special occasion", "Gifting"],
    "features": ["A-line silhouette", "Long length", "Printed pattern", "Ethnic tunic"],
    "strengths": ["Comfort-led styling", "Easy outfit pairing"],
    "priorityTags": ["design", "value"],
    "tags": ["kurti", "kurtis", "a line kurti", "long kurti", "printed kurti", "tunic"]
  },
  {
    "id": "demo-64",
    "category": "Fashion",
    "name": "Patiala Salwar Suit Set",
    "brand": "Mysa Edit",
    "price": 1599,
    "mrp": 2299,
    "description": "A Patiala-inspired salwar suit set with a traditional, gathered-bottom silhouette. This fictional sample demonstrates salwar style discovery.",
    "useCases": ["Everyday use", "Special occasion", "Gifting"],
    "features": ["Patiala salwar style", "Coordinated suit set", "Traditional silhouette", "Ethnic outfit"],
    "strengths": ["Traditional styling", "Ready-made outfit"],
    "priorityTags": ["design", "quality"],
    "tags": ["salwar", "salwar suit", "patiala", "patiala salwar", "punjabi suit", "ethnic set"]
  },
  {
    "id": "demo-65",
    "category": "Fashion",
    "name": "Churidar Salwar Suit Set",
    "brand": "Aarav Studio",
    "price": 1749,
    "mrp": 2499,
    "description": "A churidar-style salwar suit concept for traditional and occasion wear. This fictional sample demonstrates style-family matching.",
    "useCases": ["Everyday use", "Special occasion", "Gifting"],
    "features": ["Churidar bottom style", "Matching kurta concept", "Traditional fit", "Ethnic suit set"],
    "strengths": ["Classic styling", "Occasion flexibility"],
    "priorityTags": ["quality", "design"],
    "tags": ["salwar", "salwar suit", "churidar", "churidar salwar", "suit set", "ethnic wear"]
  },
  {
    "id": "demo-66",
    "category": "Fashion",
    "name": "Palazzo Salwar Suit Set",
    "brand": "Mode Collective",
    "price": 1399,
    "mrp": 1999,
    "description": "A palazzo-style salwar suit concept for a relaxed ethnic look. This fictional sample demonstrates another salwar family variant.",
    "useCases": ["Everyday use", "Travel", "Special occasion"],
    "features": ["Palazzo salwar bottom", "Coordinated ethnic set", "Wide-leg silhouette", "Easy styling"],
    "strengths": ["Relaxed silhouette", "Outfit convenience"],
    "priorityTags": ["value", "design"],
    "tags": ["salwar", "salwar suit", "palazzo salwar", "palazzo suit", "ethnic set", "women ethnic wear"]
  },
  {
    "id": "demo-11",
    "category": "Footwear",
    "name": "Everyday Running Sneakers",
    "brand": "StrideLab",
    "price": 1969,
    "mrp": 2660,
    "description": "Everyday running-style sneakers with a cushioned trainer profile. They are a demo option for light running, active routines and comfortable day-to-day wear.",
    "useCases": [
      "Fitness and sports",
      "Everyday use"
    ],
    "features": [
      "Cushioned trainer profile",
      "Sport-inspired upper",
      "Lace-up fit",
      "Everyday sneaker shape"
    ],
    "strengths": [
      "Activity-friendly design",
      "Daily versatility",
      "Comfort-led profile"
    ],
    "priorityTags": [
      "performance",
      "value"
    ],
    "tags": [
      "running",
      "jogging",
      "gym",
      "sports",
      "training",
      "sneakers"
    ]
  },
  {
    "id": "demo-12",
    "category": "Footwear",
    "name": "Minimal White Low-Top Sneakers",
    "brand": "Common Ground",
    "price": 2106,
    "mrp": 2840,
    "description": "Minimal low-top sneakers with a clean white look. Their simple styling makes them easy to pair with jeans, casual trousers and travel outfits.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "Low-top shape",
      "Minimal white colourway",
      "Lace-up closure",
      "Casual styling"
    ],
    "strengths": [
      "Versatile design",
      "Easy outfit matching"
    ],
    "priorityTags": [
      "design",
      "value"
    ],
    "tags": [
      "white shoes",
      "sneakers",
      "casual",
      "walking",
      "streetwear",
      "minimal"
    ]
  },
  {
    "id": "demo-13",
    "category": "Footwear",
    "name": "Lightweight Walking Shoes",
    "brand": "Pace & Co.",
    "price": 2243,
    "mrp": 3030,
    "description": "Lightweight walking shoes with a comfort-focused profile for regular walks and busy days on your feet. A practical pick for commuting and travel.",
    "useCases": [
      "Everyday use",
      "Fitness and sports",
      "Travel"
    ],
    "features": [
      "Lightweight build concept",
      "Walking-shoe profile",
      "Flexible casual styling",
      "Lace-up closure"
    ],
    "strengths": [
      "Walking comfort",
      "Daily practicality"
    ],
    "priorityTags": [
      "performance",
      "value"
    ],
    "tags": [
      "walking",
      "walk",
      "commute",
      "travel",
      "lightweight",
      "comfort shoes"
    ]
  },
  {
    "id": "demo-14",
    "category": "Footwear",
    "name": "Classic Canvas High-Tops",
    "brand": "Streetform",
    "price": 2380,
    "mrp": 3210,
    "description": "Canvas high-tops with a familiar ankle-high silhouette. They add a casual streetwear touch to everyday outfits and relaxed weekend plans.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "High-top shape",
      "Canvas-inspired upper",
      "Lace-up closure",
      "Streetwear styling"
    ],
    "strengths": [
      "Distinctive style",
      "Casual versatility"
    ],
    "priorityTags": [
      "design",
      "value"
    ],
    "tags": [
      "canvas",
      "high top",
      "streetwear",
      "casual shoes",
      "sneakers"
    ]
  },
  {
    "id": "demo-15",
    "category": "Footwear",
    "name": "Cushioned Sports Trainers",
    "brand": "StrideLab",
    "price": 2517,
    "mrp": 3400,
    "description": "Sports trainers with a supportive, cushioned-looking profile for gym sessions and recreational sports. A performance-oriented demo choice for active use.",
    "useCases": [
      "Fitness and sports"
    ],
    "features": [
      "Sports-trainer shape",
      "Cushioned profile",
      "Lace-up fit",
      "Activewear styling"
    ],
    "strengths": [
      "Sport-focused design",
      "Activity versatility"
    ],
    "priorityTags": [
      "performance",
      "quality"
    ],
    "tags": [
      "gym",
      "sports",
      "training",
      "workout",
      "fitness",
      "trainers"
    ]
  },
  {
    "id": "demo-16",
    "category": "Footwear",
    "name": "Everyday Slide Sandals",
    "brand": "Soleway",
    "price": 599,
    "mrp": 899,
    "description": "Easy slip-on slides for quick everyday use at home, nearby errands or relaxed outings. The simple open design makes them convenient to put on and remove.",
    "useCases": [
      "Everyday use",
      "Travel"
    ],
    "features": [
      "Slip-on design",
      "Open-toe profile",
      "Easy on and off",
      "Casual use"
    ],
    "strengths": [
      "Convenience",
      "Simple everyday utility"
    ],
    "priorityTags": [
      "value"
    ],
    "tags": [
      "slides",
      "slippers",
      "sandals",
      "slip on",
      "home footwear",
      "easy wear"
    ]
  },
  {
    "id": "demo-17",
    "category": "Footwear",
    "name": "Leather-Look Formal Loafers",
    "brand": "Form & Sole",
    "price": 2791,
    "mrp": 3770,
    "description": "Smart-casual loafers with a leather-look finish for dressier everyday outfits. They suit work or study settings and occasions that need a more polished shoe.",
    "useCases": [
      "Work or study",
      "Special occasion",
      "Gifting"
    ],
    "features": [
      "Loafer silhouette",
      "Leather-look finish",
      "Slip-on profile",
      "Smart-casual styling"
    ],
    "strengths": [
      "Polished appearance",
      "Convenient wear"
    ],
    "priorityTags": [
      "design",
      "quality"
    ],
    "tags": [
      "formal shoes",
      "office",
      "college",
      "loafers",
      "smart",
      "dress shoes"
    ]
  },
  {
    "id": "demo-18",
    "category": "Footwear",
    "name": "Trail-Inspired Outdoor Shoes",
    "brand": "TerraStep",
    "price": 2928,
    "mrp": 3950,
    "description": "Outdoor-inspired shoes with a trail-style profile for light hikes and casual outdoor plans. The grippy-look design is intended for an adventurous aesthetic.",
    "useCases": [
      "Travel",
      "Fitness and sports"
    ],
    "features": [
      "Trail-inspired styling",
      "Outdoor-shoe profile",
      "Textured sole look",
      "Lace-up closure"
    ],
    "strengths": [
      "Outdoor-inspired design",
      "Adventure styling"
    ],
    "priorityTags": [
      "performance",
      "design"
    ],
    "tags": [
      "hiking",
      "trekking",
      "outdoor",
      "trail",
      "adventure",
      "grip"
    ]
  },
  {
    "id": "demo-19",
    "category": "Footwear",
    "name": "Classic Running Shoes",
    "brand": "Pace & Co.",
    "price": 3065,
    "mrp": 4140,
    "description": "A classic running-shoe style with a versatile athletic look. It is positioned for running practice, active days and buyers who prefer a straightforward trainer design.",
    "useCases": [
      "Fitness and sports",
      "Everyday use"
    ],
    "features": [
      "Running-shoe profile",
      "Athletic styling",
      "Lace-up fit",
      "Everyday trainer shape"
    ],
    "strengths": [
      "Sport versatility",
      "Simple performance styling"
    ],
    "priorityTags": [
      "performance",
      "value"
    ],
    "tags": [
      "running",
      "jogging",
      "sports",
      "gym",
      "athletic shoes"
    ]
  },
  {
    "id": "demo-20",
    "category": "Footwear",
    "name": "Comfort Fit Casual Flats",
    "brand": "Soleway",
    "price": 899,
    "mrp": 1210,
    "description": "Comfort-fit casual flats with an easy everyday silhouette. They suit relaxed outfits, daily errands and occasions where a simple, low-profile shoe works best.",
    "useCases": [
      "Everyday use",
      "Special occasion",
      "Gifting"
    ],
    "features": [
      "Flat profile",
      "Easy casual styling",
      "Low-profile shape",
      "Everyday pairing"
    ],
    "strengths": [
      "Simple styling",
      "Everyday convenience"
    ],
    "priorityTags": [
      "value",
      "design"
    ],
    "tags": [
      "flats",
      "casual shoes",
      "women footwear",
      "daily wear",
      "comfortable"
    ]
  },
  {
    "id": "demo-21",
    "category": "Electronics",
    "name": "Wireless Over-Ear Headphones",
    "brand": "Audion",
    "price": 3339,
    "mrp": 4510,
    "description": "Wireless over-ear headphones with cushioned ear cups for longer listening sessions. A demo pick for study playlists, calls, commuting and entertainment.",
    "useCases": [
      "Work or study",
      "Travel",
      "Everyday use",
      "Gifting"
    ],
    "features": [
      "Wireless listening",
      "Over-ear design",
      "Cushioned ear cups",
      "Portable audio"
    ],
    "strengths": [
      "Listening comfort",
      "Versatile use",
      "Convenience"
    ],
    "priorityTags": [
      "quality",
      "performance"
    ],
    "tags": [
      "headphones",
      "music",
      "audio",
      "calls",
      "study",
      "commute",
      "wireless"
    ]
  },
  {
    "id": "demo-22",
    "category": "Electronics",
    "name": "Compact Bluetooth Speaker",
    "brand": "SoundNest",
    "price": 3476,
    "mrp": 4690,
    "description": "A compact Bluetooth speaker concept for desks, bedrooms and small get-togethers. Its portable form makes it suitable for personal listening and gifting.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "Bluetooth-style pairing",
      "Compact form",
      "Portable speaker design",
      "Personal audio"
    ],
    "strengths": [
      "Portability",
      "Simple entertainment",
      "Gift-friendly size"
    ],
    "priorityTags": [
      "value",
      "performance"
    ],
    "tags": [
      "speaker",
      "music",
      "portable",
      "bluetooth",
      "audio",
      "party"
    ]
  },
  {
    "id": "demo-23",
    "category": "Electronics",
    "name": "Smart Fitness Band",
    "brand": "PulseTech",
    "price": 613,
    "mrp": 830,
    "description": "A smart-band-style wearable for viewing basic activity and wellness summaries. It is intended as a demo choice for people building a more active daily routine.",
    "useCases": [
      "Fitness and sports",
      "Everyday use",
      "Gifting"
    ],
    "features": [
      "Activity tracking concept",
      "Wrist-worn display",
      "Daily movement summaries",
      "Compact wearable"
    ],
    "strengths": [
      "Routine tracking",
      "Lightweight format"
    ],
    "priorityTags": [
      "performance",
      "value"
    ],
    "tags": [
      "fitness tracker",
      "smart band",
      "steps",
      "activity",
      "wearable",
      "health"
    ]
  },
  {
    "id": "demo-24",
    "category": "Electronics",
    "name": "Mechanical Keyboard",
    "brand": "Keycraft",
    "price": 750,
    "mrp": 1010,
    "description": "A mechanical-style keyboard for a more tactile desk setup. It is aimed at typing, school projects, writing and everyday computer work.",
    "useCases": [
      "Work or study",
      "Everyday use",
      "Gifting"
    ],
    "features": [
      "Mechanical-style keys",
      "Desk accessory",
      "Tactile typing feel",
      "Computer peripheral"
    ],
    "strengths": [
      "Typing experience",
      "Desk productivity"
    ],
    "priorityTags": [
      "performance",
      "quality"
    ],
    "tags": [
      "keyboard",
      "typing",
      "pc",
      "computer",
      "gaming setup",
      "study desk"
    ]
  },
  {
    "id": "demo-25",
    "category": "Electronics",
    "name": "Wireless Optical Mouse",
    "brand": "ClickWorks",
    "price": 699,
    "mrp": 999,
    "description": "A compact wireless mouse for laptop and desktop use. Its simple shape suits study, browsing, presentations and everyday desk work.",
    "useCases": [
      "Work or study",
      "Everyday use",
      "Travel"
    ],
    "features": [
      "Wireless operation",
      "Optical tracking concept",
      "Compact shape",
      "Computer peripheral"
    ],
    "strengths": [
      "Desk convenience",
      "Portability",
      "Practical utility"
    ],
    "priorityTags": [
      "value",
      "performance"
    ],
    "tags": [
      "mouse",
      "computer",
      "laptop",
      "wireless",
      "office",
      "study"
    ]
  },
  {
    "id": "demo-26",
    "category": "Electronics",
    "name": "1080p Webcam",
    "brand": "ViewPoint",
    "price": 1024,
    "mrp": 1380,
    "description": "A 1080p webcam-style accessory for online classes, meetings and video calls. A straightforward desk add-on for remote study and communication.",
    "useCases": [
      "Work or study",
      "Everyday use",
      "Gifting"
    ],
    "features": [
      "1080p video format",
      "Webcam design",
      "Desktop placement",
      "Video-call accessory"
    ],
    "strengths": [
      "Communication utility",
      "Study-friendly use"
    ],
    "priorityTags": [
      "performance",
      "value"
    ],
    "tags": [
      "webcam",
      "camera",
      "online classes",
      "video calls",
      "meetings",
      "streaming"
    ]
  },
  {
    "id": "demo-27",
    "category": "Electronics",
    "name": "USB-C 20W Wall Charger",
    "brand": "Voltwise",
    "price": 599,
    "mrp": 899,
    "description": "A compact 20W USB-C wall charger concept for compatible devices. It is a handy everyday or travel accessory when a compatible USB-C charging setup is needed.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "USB-C connection",
      "20W output label",
      "Compact wall-adapter shape",
      "Charging accessory"
    ],
    "strengths": [
      "Portability",
      "Everyday utility"
    ],
    "priorityTags": [
      "value",
      "performance"
    ],
    "tags": [
      "charger",
      "charging",
      "usb c",
      "adapter",
      "phone",
      "travel"
    ]
  },
  {
    "id": "demo-28",
    "category": "Electronics",
    "name": "Portable SSD 500GB",
    "brand": "DataDock",
    "price": 1298,
    "mrp": 1750,
    "description": "A portable 500GB SSD concept for carrying project files, photos and backups. A useful desk and travel companion for people who move files between compatible devices.",
    "useCases": [
      "Work or study",
      "Travel",
      "Everyday use",
      "Gifting"
    ],
    "features": [
      "500GB capacity label",
      "Portable SSD format",
      "File transfer use",
      "Backup storage"
    ],
    "strengths": [
      "Portable storage",
      "Study and work utility"
    ],
    "priorityTags": [
      "performance",
      "quality"
    ],
    "tags": [
      "ssd",
      "storage",
      "backup",
      "files",
      "external drive",
      "portable drive"
    ]
  },
  {
    "id": "demo-29",
    "category": "Electronics",
    "name": "Foldable Laptop Stand",
    "brand": "DeskMode",
    "price": 899,
    "mrp": 1210,
    "description": "A foldable laptop stand concept that raises a laptop on a desk. It helps organise a study or work space and can be folded away when the desk needs clearing.",
    "useCases": [
      "Work or study",
      "Everyday use",
      "Travel"
    ],
    "features": [
      "Foldable design",
      "Laptop support platform",
      "Desk organisation",
      "Portable stand"
    ],
    "strengths": [
      "Desk ergonomics",
      "Space-saving storage"
    ],
    "priorityTags": [
      "design",
      "value"
    ],
    "tags": [
      "laptop stand",
      "desk",
      "study setup",
      "office",
      "portable",
      "folding"
    ]
  },
  {
    "id": "demo-30",
    "category": "Electronics",
    "name": "Wireless Earbuds",
    "brand": "Audion",
    "price": 1572,
    "mrp": 2120,
    "description": "Compact wireless earbuds for music, calls and everyday listening. Their small form suits commuting, travel and keeping an audio option close at hand.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Work or study",
      "Fitness and sports",
      "Gifting"
    ],
    "features": [
      "Wireless earbud format",
      "Compact charging-case style",
      "Personal audio",
      "Call-friendly use"
    ],
    "strengths": [
      "Portability",
      "Everyday convenience"
    ],
    "priorityTags": [
      "performance",
      "value"
    ],
    "tags": [
      "earbuds",
      "bluetooth",
      "music",
      "calls",
      "commute",
      "wireless audio"
    ]
  },
  {
    "id": "demo-31",
    "category": "Beauty",
    "name": "Daily Hydration Face Moisturiser",
    "brand": "Dew Theory",
    "price": 349,
    "mrp": 499,
    "description": "A lightweight daily face moisturiser for a simple skincare routine. Its hydration-focused positioning makes it a straightforward everyday personal-care option.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "Daily moisturiser",
      "Lightweight texture concept",
      "Face skincare",
      "Hydration-focused"
    ],
    "strengths": [
      "Routine-friendly",
      "Everyday practicality"
    ],
    "priorityTags": [
      "value",
      "quality"
    ],
    "tags": [
      "moisturizer",
      "moisturiser",
      "hydration",
      "skincare",
      "dry skin",
      "face cream"
    ]
  },
  {
    "id": "demo-32",
    "category": "Beauty",
    "name": "Gentle Foaming Face Cleanser",
    "brand": "Bare Basics",
    "price": 299,
    "mrp": 449,
    "description": "A gentle foaming face cleanser concept for a basic daily cleansing step. It is suited to simple morning or evening routines and a minimal skincare shelf.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "Foaming cleanser",
      "Face wash format",
      "Daily cleansing step",
      "Simple routine"
    ],
    "strengths": [
      "Routine simplicity",
      "Everyday use"
    ],
    "priorityTags": [
      "value",
      "quality"
    ],
    "tags": [
      "face wash",
      "cleanser",
      "cleansing",
      "skincare",
      "gentle",
      "foam"
    ]
  },
  {
    "id": "demo-33",
    "category": "Beauty",
    "name": "SPF 50 Daily Sunscreen",
    "brand": "Sunward",
    "price": 499,
    "mrp": 699,
    "description": "A daily sunscreen listing with SPF 50 labelling for sun-protection routines. Its lightweight positioning makes it suitable for everyday use and outdoor plans.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Fitness and sports",
      "Gifting"
    ],
    "features": [
      "SPF 50 label",
      "Daily sunscreen",
      "Lightweight formula concept",
      "Sun-care category"
    ],
    "strengths": [
      "Everyday sun-care utility",
      "Outdoor routine fit"
    ],
    "priorityTags": [
      "quality",
      "value"
    ],
    "tags": [
      "sunscreen",
      "spf",
      "sun protection",
      "outdoors",
      "skincare",
      "sunblock"
    ]
  },
  {
    "id": "demo-34",
    "category": "Beauty",
    "name": "Nourishing Hair Conditioner",
    "brand": "Root & Ritual",
    "price": 379,
    "mrp": 549,
    "description": "A nourishing hair conditioner concept for the conditioning step after shampoo. It is positioned for regular hair-care routines and simple self-care gifting.",
    "useCases": [
      "Everyday use",
      "Gifting"
    ],
    "features": [
      "Hair conditioner",
      "Post-shampoo step",
      "Nourishing-care positioning",
      "Hair routine"
    ],
    "strengths": [
      "Routine fit",
      "Simple self-care"
    ],
    "priorityTags": [
      "quality",
      "value"
    ],
    "tags": [
      "conditioner",
      "hair care",
      "haircare",
      "softness",
      "shampoo routine"
    ]
  },
  {
    "id": "demo-35",
    "category": "Beauty",
    "name": "Vitamin C Face Serum",
    "brand": "Glowfield",
    "price": 599,
    "mrp": 899,
    "description": "A Vitamin C face serum concept for people adding a targeted serum step to skincare. Its brightening-focused positioning makes it a considered addition to a personal-care routine.",
    "useCases": [
      "Everyday use",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "Vitamin C label",
      "Face serum format",
      "Targeted skincare step",
      "Brightening-focused positioning"
    ],
    "strengths": [
      "Routine versatility",
      "Targeted-care format"
    ],
    "priorityTags": [
      "quality",
      "design"
    ],
    "tags": [
      "serum",
      "vitamin c",
      "brightening",
      "skincare",
      "face serum"
    ]
  },
  {
    "id": "demo-36",
    "category": "Beauty",
    "name": "Tinted Lip Balm",
    "brand": "Petal Pop",
    "price": 199,
    "mrp": 299,
    "description": "A tinted lip balm combining basic lip care with a hint of colour. Its compact format makes it easy to carry and suitable as a small gift.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "Tinted finish",
      "Lip balm format",
      "Pocket-friendly size",
      "Light colour accent"
    ],
    "strengths": [
      "Portability",
      "Two-in-one styling"
    ],
    "priorityTags": [
      "value",
      "design"
    ],
    "tags": [
      "lip balm",
      "tinted",
      "lip care",
      "makeup",
      "pocket",
      "gift"
    ]
  },
  {
    "id": "demo-37",
    "category": "Beauty",
    "name": "Body Lotion 200ml",
    "brand": "Dew Theory",
    "price": 329,
    "mrp": 479,
    "description": "A 200ml body lotion concept for everyday moisturising after a shower or during a simple care routine. The familiar format also works for a travel kit or practical gift.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "200ml size label",
      "Body lotion",
      "Daily moisturising step",
      "Personal-care essential"
    ],
    "strengths": [
      "Everyday utility",
      "Routine-friendly"
    ],
    "priorityTags": [
      "value",
      "quality"
    ],
    "tags": [
      "body lotion",
      "moisturizer",
      "moisturiser",
      "body care",
      "hydration"
    ]
  },
  {
    "id": "demo-38",
    "category": "Beauty",
    "name": "Gentle Micellar Cleanser",
    "brand": "Bare Basics",
    "price": 399,
    "mrp": 599,
    "description": "A gentle micellar cleanser concept for a no-rinse cleansing step. It suits streamlined routines and travel kits where a simple cleansing option is useful.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "Micellar cleanser format",
      "No-rinse concept",
      "Face cleansing",
      "Travel-routine friendly"
    ],
    "strengths": [
      "Convenience",
      "Simple routine"
    ],
    "priorityTags": [
      "value",
      "quality"
    ],
    "tags": [
      "micellar water",
      "cleanser",
      "makeup remover",
      "no rinse",
      "skincare",
      "travel"
    ]
  },
  {
    "id": "demo-39",
    "category": "Beauty",
    "name": "Nourishing Hand Cream",
    "brand": "Petal Pop",
    "price": 179,
    "mrp": 269,
    "description": "A compact hand cream for keeping in a bag, desk drawer or travel pouch. It is a small everyday-care item and an easy add-on gift.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "Hand cream",
      "Compact format",
      "Hand-care routine",
      "Portable personal care"
    ],
    "strengths": [
      "Portability",
      "Everyday convenience"
    ],
    "priorityTags": [
      "value"
    ],
    "tags": [
      "hand cream",
      "hand care",
      "dry hands",
      "travel",
      "pocket",
      "gift"
    ]
  },
  {
    "id": "demo-40",
    "category": "Beauty",
    "name": "Daily Hair Serum",
    "brand": "Root & Ritual",
    "price": 449,
    "mrp": 649,
    "description": "A daily hair serum concept used as a finishing step in a hair-care routine. Its smoothing-style positioning suits everyday grooming and getting ready for an occasion.",
    "useCases": [
      "Everyday use",
      "Special occasion",
      "Gifting"
    ],
    "features": [
      "Hair serum",
      "Finishing-step format",
      "Grooming routine",
      "Compact personal-care item"
    ],
    "strengths": [
      "Styling convenience",
      "Routine flexibility"
    ],
    "priorityTags": [
      "design",
      "quality"
    ],
    "tags": [
      "hair serum",
      "hair styling",
      "frizz",
      "grooming",
      "haircare"
    ]
  },
  {
    "id": "demo-41",
    "category": "Home & Living",
    "name": "Minimal Ceramic Table Lamp",
    "brand": "Hearth & Home",
    "price": 3079,
    "mrp": 4160,
    "description": "A ceramic table lamp concept that adds a warm accent to a bedside table or study desk. It is a decorative lighting choice for bedrooms, reading corners and gifting.",
    "useCases": [
      "Everyday use",
      "Work or study",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "Ceramic-look base",
      "Tabletop format",
      "Bedside or desk placement",
      "Ambient lighting"
    ],
    "strengths": [
      "Decor appeal",
      "Dual-room utility"
    ],
    "priorityTags": [
      "design",
      "quality"
    ],
    "tags": [
      "lamp",
      "lighting",
      "bedside",
      "desk lamp",
      "room decor",
      "reading"
    ]
  },
  {
    "id": "demo-42",
    "category": "Home & Living",
    "name": "Cotton Cushion Cover Set",
    "brand": "Softspace",
    "price": 499,
    "mrp": 799,
    "description": "A cotton cushion-cover set for refreshing a sofa, chair or bedroom. It is a simple home update that can also make a thoughtful housewarming gift.",
    "useCases": [
      "Everyday use",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "Cotton cover set",
      "Soft furnishing",
      "Room refresh",
      "Decor accessory"
    ],
    "strengths": [
      "Easy room update",
      "Decor versatility"
    ],
    "priorityTags": [
      "design",
      "value"
    ],
    "tags": [
      "cushion",
      "pillow cover",
      "sofa",
      "bedroom",
      "home decor",
      "housewarming"
    ]
  },
  {
    "id": "demo-43",
    "category": "Home & Living",
    "name": "Insulated Stainless Steel Bottle",
    "brand": "Everyday Objects",
    "price": 599,
    "mrp": 899,
    "description": "An insulated stainless-steel bottle concept for carrying drinks through the day. It fits daily hydration, commuting, travel and active routines.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Fitness and sports",
      "Work or study",
      "Gifting"
    ],
    "features": [
      "Stainless-steel body concept",
      "Insulated format",
      "Reusable bottle",
      "Portable drinkware"
    ],
    "strengths": [
      "Reusable utility",
      "Multi-setting use"
    ],
    "priorityTags": [
      "quality",
      "value"
    ],
    "tags": [
      "bottle",
      "water bottle",
      "flask",
      "insulated",
      "gym",
      "school",
      "travel"
    ]
  },
  {
    "id": "demo-44",
    "category": "Home & Living",
    "name": "Textured Ceramic Planter",
    "brand": "Hearth & Home",
    "price": 399,
    "mrp": 599,
    "description": "A textured ceramic planter for adding a small decorative touch to a shelf, desk or windowsill. It is suited to indoor greenery and home styling.",
    "useCases": [
      "Everyday use",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "Ceramic planter",
      "Textured finish",
      "Indoor plant display",
      "Shelf or desk decor"
    ],
    "strengths": [
      "Decor styling",
      "Gift-friendly design"
    ],
    "priorityTags": [
      "design",
      "quality"
    ],
    "tags": [
      "planter",
      "plant pot",
      "indoor plants",
      "home decor",
      "garden"
    ]
  },
  {
    "id": "demo-45",
    "category": "Home & Living",
    "name": "Soft Knit Throw Blanket",
    "brand": "Softspace",
    "price": 627,
    "mrp": 850,
    "description": "A soft knit throw for layering over a sofa, bed or reading chair. It adds a cosy accent to a room and makes a practical seasonal gift.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "Knit texture",
      "Throw blanket format",
      "Sofa or bed layer",
      "Cosy room accent"
    ],
    "strengths": [
      "Comfort",
      "Decor versatility"
    ],
    "priorityTags": [
      "quality",
      "design"
    ],
    "tags": [
      "blanket",
      "throw",
      "warm",
      "sofa",
      "bedroom",
      "cosy"
    ]
  },
  {
    "id": "demo-46",
    "category": "Home & Living",
    "name": "Wooden Desk Organiser",
    "brand": "DeskMode",
    "price": 699,
    "mrp": 999,
    "description": "A wooden desk organiser for keeping stationery, notes and small accessories in one place. It is aimed at tidy study desks, home offices and practical gifting.",
    "useCases": [
      "Work or study",
      "Everyday use",
      "Gifting"
    ],
    "features": [
      "Wooden-look finish",
      "Desktop organiser",
      "Stationery storage",
      "Small-item compartments concept"
    ],
    "strengths": [
      "Organisation",
      "Desk utility"
    ],
    "priorityTags": [
      "design",
      "value"
    ],
    "tags": [
      "organizer",
      "organiser",
      "desk",
      "stationery",
      "study table",
      "office"
    ]
  },
  {
    "id": "demo-47",
    "category": "Home & Living",
    "name": "LED Bedside Night Light",
    "brand": "Luma Living",
    "price": 549,
    "mrp": 799,
    "description": "A compact LED night-light concept for a bedside table or a quiet corner. It provides a small ambient lighting accent for bedrooms and thoughtful gifting.",
    "useCases": [
      "Everyday use",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "LED lighting",
      "Compact night-light format",
      "Bedside placement",
      "Ambient glow"
    ],
    "strengths": [
      "Compact utility",
      "Room ambience"
    ],
    "priorityTags": [
      "value",
      "design"
    ],
    "tags": [
      "night light",
      "bedside light",
      "lamp",
      "led",
      "bedroom decor"
    ]
  },
  {
    "id": "demo-48",
    "category": "Home & Living",
    "name": "Glass Storage Jar Set",
    "brand": "Everyday Objects",
    "price": 449,
    "mrp": 699,
    "description": "A glass storage-jar set for keeping pantry ingredients and kitchen essentials organised. The reusable jars also suit kitchen refreshes and housewarming gifts.",
    "useCases": [
      "Everyday use",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "Glass jar set",
      "Reusable storage",
      "Kitchen organisation",
      "Pantry-friendly format"
    ],
    "strengths": [
      "Organisation",
      "Reusable utility"
    ],
    "priorityTags": [
      "quality",
      "value"
    ],
    "tags": [
      "storage jars",
      "glass jars",
      "kitchen",
      "pantry",
      "containers",
      "organising"
    ]
  },
  {
    "id": "demo-49",
    "category": "Home & Living",
    "name": "Minimal Wall Clock",
    "brand": "Hearth & Home",
    "price": 799,
    "mrp": 1080,
    "description": "A minimal wall clock with a clean dial for living rooms, bedrooms or work spaces. It combines everyday timekeeping with a simple decorative accent.",
    "useCases": [
      "Everyday use",
      "Work or study",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "Minimal dial",
      "Wall-mounted format",
      "Home or office placement",
      "Decorative timepiece"
    ],
    "strengths": [
      "Practical decor",
      "Simple design"
    ],
    "priorityTags": [
      "design",
      "value"
    ],
    "tags": [
      "clock",
      "wall clock",
      "home decor",
      "office",
      "timepiece"
    ]
  },
  {
    "id": "demo-50",
    "category": "Home & Living",
    "name": "Cotton Bath Towel Set",
    "brand": "Softspace",
    "price": 899,
    "mrp": 1210,
    "description": "A cotton bath-towel set for everyday bathroom use. It is a practical home essential that also works as a simple household or housewarming gift.",
    "useCases": [
      "Everyday use",
      "Gifting",
      "Travel"
    ],
    "features": [
      "Cotton towel set",
      "Bathroom essential",
      "Everyday drying use",
      "Household textile"
    ],
    "strengths": [
      "Practical utility",
      "Everyday essential"
    ],
    "priorityTags": [
      "quality",
      "value"
    ],
    "tags": [
      "towel",
      "bath towel",
      "bathroom",
      "cotton",
      "home essential"
    ]
  },
  {
    "id": "demo-51",
    "category": "Accessories",
    "name": "Minimal Analog Wristwatch",
    "brand": "Hourmark",
    "price": 1449,
    "mrp": 1960,
    "description": "A minimal analog wristwatch with a classic dial and understated styling. It works as an everyday accessory, a smart-casual finishing touch or a gift.",
    "useCases": [
      "Everyday use",
      "Work or study",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "Analog dial",
      "Wristwatch format",
      "Minimal styling",
      "Everyday accessory"
    ],
    "strengths": [
      "Timeless styling",
      "Versatile accessory"
    ],
    "priorityTags": [
      "design",
      "quality"
    ],
    "tags": [
      "watch",
      "wristwatch",
      "analog",
      "timepiece",
      "formal accessory",
      "gift"
    ]
  },
  {
    "id": "demo-52",
    "category": "Accessories",
    "name": "Everyday Crossbody Bag",
    "brand": "Carrywell",
    "price": 1586,
    "mrp": 2140,
    "description": "A compact crossbody bag for carrying everyday essentials while keeping hands free. Its practical shape is suited to city outings, commuting and travel.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Special occasion",
      "Gifting"
    ],
    "features": [
      "Crossbody carry style",
      "Compact storage",
      "Hands-free use",
      "Everyday bag"
    ],
    "strengths": [
      "Convenience",
      "Portability",
      "Practical design"
    ],
    "priorityTags": [
      "design",
      "value"
    ],
    "tags": [
      "bag",
      "purse",
      "sling bag",
      "travel bag",
      "crossbody",
      "commute"
    ]
  },
  {
    "id": "demo-53",
    "category": "Accessories",
    "name": "Slim Card Holder",
    "brand": "Form & Fold",
    "price": 399,
    "mrp": 599,
    "description": "A slim card holder for carrying a small set of cards without the bulk of a larger wallet. It is a neat everyday or travel accessory and a simple gift.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "Slim profile",
      "Card storage",
      "Pocket-friendly format",
      "Minimal design"
    ],
    "strengths": [
      "Compact carry",
      "Simple utility"
    ],
    "priorityTags": [
      "value",
      "design"
    ],
    "tags": [
      "card case",
      "wallet",
      "cards",
      "minimal",
      "pocket",
      "travel accessory"
    ]
  },
  {
    "id": "demo-54",
    "category": "Accessories",
    "name": "Classic Polarised Sunglasses",
    "brand": "Dayframe",
    "price": 899,
    "mrp": 1210,
    "description": "Classic polarised-style sunglasses for a versatile everyday look. They are a demo accessory for bright-day outings, holidays and travel styling.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Gifting"
    ],
    "features": [
      "Polarised-style label",
      "Sunglasses format",
      "Classic frame",
      "Outdoor accessory"
    ],
    "strengths": [
      "Outdoor practicality",
      "Style versatility"
    ],
    "priorityTags": [
      "design",
      "quality"
    ],
    "tags": [
      "sunglasses",
      "sun glasses",
      "eyewear",
      "outdoors",
      "holiday",
      "summer"
    ]
  },
  {
    "id": "demo-55",
    "category": "Accessories",
    "name": "Stainless Steel Pendant Necklace",
    "brand": "Mysa Edit",
    "price": 699,
    "mrp": 999,
    "description": "A stainless-steel pendant necklace with a subtle finish for simple outfit styling. It suits gifting and occasions where a small accessory completes the look.",
    "useCases": [
      "Gifting",
      "Special occasion",
      "Everyday use"
    ],
    "features": [
      "Stainless-steel look",
      "Pendant design",
      "Necklace format",
      "Minimal styling"
    ],
    "strengths": [
      "Easy styling",
      "Gift appeal"
    ],
    "priorityTags": [
      "design",
      "quality"
    ],
    "tags": [
      "necklace",
      "pendant",
      "jewellery",
      "jewelry",
      "accessory",
      "gift"
    ]
  },
  {
    "id": "demo-56",
    "category": "Accessories",
    "name": "Canvas Everyday Backpack",
    "brand": "Carrywell",
    "price": 2134,
    "mrp": 2880,
    "description": "A canvas backpack for carrying books, a laptop-sized load or daily essentials. Its practical shape suits study, commuting and short trips.",
    "useCases": [
      "Work or study",
      "Travel",
      "Everyday use"
    ],
    "features": [
      "Canvas-look material",
      "Backpack format",
      "Main storage compartment",
      "Hands-free carry"
    ],
    "strengths": [
      "Carry capacity",
      "Everyday versatility"
    ],
    "priorityTags": [
      "quality",
      "value"
    ],
    "tags": [
      "backpack",
      "school bag",
      "college bag",
      "laptop bag",
      "travel",
      "rucksack"
    ]
  },
  {
    "id": "demo-57",
    "category": "Accessories",
    "name": "Braided Casual Belt",
    "brand": "Form & Fold",
    "price": 499,
    "mrp": 749,
    "description": "A braided casual belt that adds texture to everyday outfits. It is a practical wardrobe accessory for casual dressing and a small gifting option.",
    "useCases": [
      "Everyday use",
      "Work or study",
      "Gifting"
    ],
    "features": [
      "Braided design",
      "Belt format",
      "Casual styling",
      "Wardrobe accessory"
    ],
    "strengths": [
      "Simple outfit finish",
      "Versatility"
    ],
    "priorityTags": [
      "design",
      "value"
    ],
    "tags": [
      "belt",
      "waist belt",
      "braided",
      "fashion accessory",
      "casual"
    ]
  },
  {
    "id": "demo-58",
    "category": "Accessories",
    "name": "Compact Travel Wallet",
    "brand": "Waymark",
    "price": 599,
    "mrp": 899,
    "description": "A compact travel wallet for organising cards and small travel essentials. Its portable format suits commuting, holidays and keeping everyday carry tidy.",
    "useCases": [
      "Travel",
      "Everyday use",
      "Gifting"
    ],
    "features": [
      "Compact wallet format",
      "Card organisation",
      "Travel accessory",
      "Small-item storage"
    ],
    "strengths": [
      "Organisation",
      "Portability"
    ],
    "priorityTags": [
      "value",
      "quality"
    ],
    "tags": [
      "wallet",
      "travel wallet",
      "passport",
      "cards",
      "organiser",
      "organizer"
    ]
  },
  {
    "id": "demo-59",
    "category": "Accessories",
    "name": "Minimal Hoop Earrings",
    "brand": "Mysa Edit",
    "price": 349,
    "mrp": 549,
    "description": "Minimal hoop earrings with a lightweight-looking profile and simple finish. They are designed as an understated accessory for everyday outfits or gifting.",
    "useCases": [
      "Everyday use",
      "Gifting",
      "Special occasion"
    ],
    "features": [
      "Hoop earring shape",
      "Minimal design",
      "Lightweight-style profile",
      "Jewellery accessory"
    ],
    "strengths": [
      "Easy styling",
      "Gift appeal"
    ],
    "priorityTags": [
      "design",
      "value"
    ],
    "tags": [
      "earrings",
      "hoops",
      "jewellery",
      "jewelry",
      "fashion accessory"
    ]
  },
  {
    "id": "demo-60",
    "category": "Accessories",
    "name": "Classic Baseball Cap",
    "brand": "Dayframe",
    "price": 449,
    "mrp": 699,
    "description": "A classic baseball cap for casual outfits, sunny-day outings and travel. Its simple shape makes it an easy everyday accessory and a small gift.",
    "useCases": [
      "Everyday use",
      "Travel",
      "Fitness and sports",
      "Gifting"
    ],
    "features": [
      "Baseball-cap shape",
      "Curved-brim style",
      "Casual headwear",
      "Easy outfit pairing"
    ],
    "strengths": [
      "Everyday versatility",
      "Outdoor styling"
    ],
    "priorityTags": [
      "design",
      "value"
    ],
    "tags": [
      "cap",
      "hat",
      "baseball cap",
      "sportswear",
      "sun",
      "travel"
    ]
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
  const [finderCategory, setFinderCategory] = useState("All categories");
  const [finderSearch, setFinderSearch] = useState("");
  const [finderBudget, setFinderBudget] = useState("");
  const [finderPurpose, setFinderPurpose] = useState("Everyday use");
  const [finderPriority, setFinderPriority] = useState("Best overall value");
  const [finderDetails, setFinderDetails] = useState("");
  const [finderResult, setFinderResult] = useState(false);
  const [finderVisibleCount, setFinderVisibleCount] = useState(12);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [productSearch, setProductSearch] = useState("");
  const [productSort, setProductSort] = useState("featured");
  const [catalogueBudget, setCatalogueBudget] = useState("any");
  const [catalogueBrand, setCatalogueBrand] = useState("all");
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [shortlistHydrated, setShortlistHydrated] = useState(false);
  const [collections, setCollections] = useState<SavedCollection[]>([]);
  const [collectionsHydrated, setCollectionsHydrated] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState("");
  const [collectionNotice, setCollectionNotice] = useState("");
  const [collectionModalProductId, setCollectionModalProductId] = useState<string | null>(null);
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);
  const [priceWatches, setPriceWatches] = useState<PriceWatch[]>([]);
  const [priceWatchesHydrated, setPriceWatchesHydrated] = useState(false);
  const [offerDrafts, setOfferDrafts] = useState<Record<string, { retailer: string; price: string }>>({});
  const [priceNotice, setPriceNotice] = useState("");
  const [shortlistOnly, setShortlistOnly] = useState(false);
  const [selectedColours, setSelectedColours] = useState<Record<string, string>>({});
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [compareSelection, setCompareSelection] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareNotice, setCompareNotice] = useState("");

  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem("shopintel:saved-products:v1") ?? "[]") as unknown;
      if (Array.isArray(stored)) {
        setShortlist(stored.filter((id): id is string =>
          typeof id === "string" && demoProducts.some((product) => product.id === id)
        ));
      }
    } catch {
      // Saved products remain usable for this session if browser storage is unavailable.
    } finally {
      setShortlistHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!shortlistHydrated) return;
    try {
      window.localStorage.setItem("shopintel:saved-products:v1", JSON.stringify(shortlist));
    } catch {
      // Keep the in-memory shortlist available when storage is full or restricted.
    }
  }, [shortlist, shortlistHydrated]);

  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem("shopintel:collections:v1") ?? "[]") as unknown;
      if (Array.isArray(stored)) {
        setCollections(stored
          .filter((item): item is SavedCollection =>
            Boolean(item && typeof item === "object" &&
              typeof item.id === "string" && typeof item.name === "string" &&
              Array.isArray(item.productIds) && typeof item.createdAt === "number")
          )
          .map((item) => ({
            ...item,
            productIds: item.productIds.filter((id): id is string =>
              typeof id === "string" && demoProducts.some((product) => product.id === id)
            ),
          }))
        );
      }
    } catch {
      // Collections remain available in memory if browser storage cannot be read.
    } finally {
      setCollectionsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!collectionsHydrated) return;
    try {
      window.localStorage.setItem("shopintel:collections:v1", JSON.stringify(collections));
    } catch {
      // Keep the current collections in memory when browser storage is unavailable.
    }
  }, [collections, collectionsHydrated]);

  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem("shopintel:price-watches:v1") ?? "[]") as unknown;
      if (Array.isArray(stored)) {
        setPriceWatches(stored
          .filter((item): item is PriceWatch =>
            Boolean(item && typeof item === "object" &&
              typeof item.productId === "string" &&
              typeof item.targetPrice === "string" &&
              Array.isArray(item.observations) &&
              demoProducts.some((product) => product.id === item.productId))
          )
          .map((item) => ({
            ...item,
            observations: item.observations.filter((observation): observation is PriceObservation =>
              Boolean(observation && typeof observation === "object" &&
                typeof observation.retailer === "string" &&
                typeof observation.price === "number" && Number.isFinite(observation.price) &&
                typeof observation.recordedAt === "number")
            ),
          }))
        );
      }
    } catch {
      // Keep the price watchlist available in memory if browser storage cannot be read.
    } finally {
      setPriceWatchesHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!priceWatchesHydrated) return;
    try {
      window.localStorage.setItem("shopintel:price-watches:v1", JSON.stringify(priceWatches));
    } catch {
      // Keep the current watchlist in memory when browser storage is unavailable.
    }
  }, [priceWatches, priceWatchesHydrated]);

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
    setActiveCollectionId(null);
    setProductSearch("");
    setCatalogueBudget("any");
    setCatalogueBrand("all");
    setShortlistOnly(false);
    setCompareNotice("");
  }

  function runGlobalSearch(value: string) {
    const searchTerm = value.trim();
    setActiveCollectionId(null);
    setQuery(searchTerm);
    const budgetMatch = searchTerm.match(/\b(?:under|below|less than|up to|upto|max(?:imum)?)\s*(?:₹|rs\.?)?\s*([\d,]+)/i);
    const budgetValue = budgetMatch ? Number(budgetMatch[1].replace(/,/g, "")) : null;
    const productQuery = budgetMatch ? searchTerm.replace(budgetMatch[0], "").trim() : searchTerm;
    const exactMatch = categories.find((category) =>
      category.name.toLowerCase() === productQuery.toLowerCase()
    );

    if (!searchTerm) {
      setActiveCategory(null);
      setProductSearch("");
    } else if (exactMatch && budgetValue === null) {
      setActiveCategory(exactMatch.name);
      setProductSearch("");
    } else {
      setActiveCategory("All products");
      setProductSearch(productQuery);
    }

    setShortlistOnly(false);
    setCatalogueBudget(budgetValue !== null && Number.isFinite(budgetValue) && budgetValue >= 0 ? String(budgetValue) : "any");
    setCatalogueBrand("all");
    setCompareNotice("");
    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runGlobalSearch(query);
  }

  function handleFinderSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFinderResult(true);
  }

  function togglePriceWatch(productId: string) {
    setPriceWatches((current) => {
      if (current.some((watch) => watch.productId === productId)) {
        return current.filter((watch) => watch.productId !== productId);
      }
      return [...current, { productId, targetPrice: "", observations: [] }];
    });
    setPriceNotice("");
  }

  function updatePriceTarget(productId: string, targetPrice: string) {
    setPriceWatches((current) => current.map((watch) =>
      watch.productId === productId ? { ...watch, targetPrice } : watch
    ));
  }

  function recordPriceObservation(productId: string) {
    const draft = offerDrafts[productId];
    const retailer = draft?.retailer.trim() ?? "";
    const price = Number(draft?.price);
    if (!retailer || !Number.isFinite(price) || price <= 0) {
      setPriceNotice("Enter a retailer name and a valid price above ₹0.");
      return;
    }
    setPriceWatches((current) => current.map((watch) =>
      watch.productId === productId
        ? { ...watch, observations: [...watch.observations, { retailer, price, recordedAt: Date.now() }].slice(-40) }
        : watch
    ));
    setOfferDrafts((current) => ({ ...current, [productId]: { retailer: "", price: "" } }));
    setPriceNotice("Price observation saved. It is user-entered and not independently verified.");
  }

  function toggleShortlist(productId: string) {
    setShortlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  }

  function openCollection(collectionId: string) {
    setActiveCategory("My collections");
    setActiveCollectionId(collectionId);
    setProductSearch("");
    setCatalogueBudget("any");
    setCatalogueBrand("all");
    setShortlistOnly(false);
    setCompareOpen(false);
    setCompareNotice("");
    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
  }

  function toggleProductInCollection(collectionId: string, productId: string) {
    setCollections((current) => current.map((collection) => {
      if (collection.id !== collectionId) return collection;
      const containsProduct = collection.productIds.includes(productId);
      return {
        ...collection,
        productIds: containsProduct
          ? collection.productIds.filter((id) => id !== productId)
          : [...collection.productIds, productId],
      };
    }));
  }

  function handleCreateCollection(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = newCollectionName.trim();
    if (!name) return;
    if (collections.some((collection) => collection.name.toLowerCase() === name.toLowerCase())) {
      setCollectionNotice("A collection with that name already exists.");
      return;
    }
    const productId = collectionModalProductId;
    const id = `collection-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setCollections((current) => [
      ...current,
      { id, name, productIds: productId ? [productId] : [], createdAt: Date.now() },
    ]);
    setNewCollectionName("");
    setCollectionNotice(productId ? "Collection created and product added." : "Collection created.");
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

  const activeCollection = collections.find((collection) => collection.id === activeCollectionId) ?? null;

  const visibleProducts = useMemo(() => {
    const term = productSearch.trim();
    const matchingIds = term
      ? new Set(searchProductList(demoProducts, term).map((product) => product.id))
      : null;
    const filtered = demoProducts.filter((product) => {
      const matchesCategory = activeCollectionId
        ? Boolean(activeCollection?.productIds.includes(product.id))
        : activeCategory === "All products" || product.category === activeCategory;
      const matchesTerm = !matchingIds || matchingIds.has(product.id);
      const matchesBudget = catalogueBudget === "any" || product.price <= Number(catalogueBudget);
      const matchesBrand = catalogueBrand === "all" || product.brand === catalogueBrand;
      const matchesShortlist = !shortlistOnly || shortlist.includes(product.id);
      return matchesCategory && matchesTerm && matchesBudget && matchesBrand && matchesShortlist;
    });

    if (productSort === "price-low") filtered.sort((a, b) => a.price - b.price);
    else if (productSort === "price-high") filtered.sort((a, b) => b.price - a.price);
    else if (term && (activeCategory === "All products" || activeCategory === "My collections")) {
      const rankedIds = searchProductList(demoProducts, term).map((product) => product.id);
      const rank = new Map(rankedIds.map((id, index) => [id, index]));
      filtered.sort((a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999));
    }
    return filtered;
  }, [activeCategory, activeCollectionId, activeCollection, productSearch, productSort, catalogueBudget, catalogueBrand, shortlist, shortlistOnly]);


  const finderMatches = useMemo(() => {
    const budget = finderBudget.trim() ? Number(finderBudget) : null;
    const budgetIsValid = budget === null || (Number.isFinite(budget) && budget >= 0);
    const priorityTags: Record<string, string> = {
      "Best overall value": "value",
      "Lowest price": "value",
      "Quality and durability": "quality",
      "Design and style": "design",
      "Performance and features": "performance",
    };
    const priorityTag = priorityTags[finderPriority] ?? "value";
    const stopWords = new Set(["the", "and", "for", "with", "that", "this", "from", "you", "your", "any", "use", "need", "want", "find", "show", "best", "all", "type", "types", "kind", "kinds", "of"]);
    const searchMatches = finderSearch.trim() ? searchProductList(demoProducts, finderSearch) : [];
    const searchMatchesById = new Map(searchMatches.map((match) => [match.id, match] as const));
    const detailTerms = finderDetails.toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((term) => term.length > 2 && !stopWords.has(term));

    const ranked = demoProducts
      .filter((product) =>
        (finderCategory === "All categories" || product.category === finderCategory) &&
        budgetIsValid &&
        (budget === null || product.price <= budget)
      )
      .map((product) => {
        const searchText = [
          product.name,
          product.brand,
          product.category,
          product.description,
          ...product.useCases,
          ...product.features,
          ...product.strengths,
          ...product.tags,
          ...(productColours[product.category] ?? []).map((colour) => colour.name),
        ].join(" ").toLowerCase();
        const searchMatch = searchMatchesById.get(product.id);
        const matchedSearchTermCount = searchMatch?.matchedSearchTermCount ?? 0;
        const matchedDetailTerms = detailTerms.filter((term) => searchText.includes(term)).length;
        const useCaseMatch = product.useCases.includes(finderPurpose);
        const priorityMatch = product.priorityTags.includes(priorityTag);
        const score =
          (searchMatch?.finderScore ?? 0) +
          (useCaseMatch ? 7 : 0) +
          (priorityMatch ? 5 : 0) +
          matchedDetailTerms * 3 +
          Math.min(product.useCases.length, 4) * 0.25 +
          (budget !== null && budget > 0 ? ((budget - product.price) / budget) * 0.5 : 0);

        return {
          ...product,
          finderScore: score,
          useCaseMatch,
          priorityMatch,
          matchedDetailTerms,
          matchedSearchTermCount,
        };
      })
      .filter((product) => !finderSearch.trim() || product.matchedSearchTermCount > 0);

    if (finderPriority === "Lowest price") {
      ranked.sort((a, b) => b.matchedSearchTermCount - a.matchedSearchTermCount || a.price - b.price || b.finderScore - a.finderScore);
    } else {
      ranked.sort((a, b) => b.finderScore - a.finderScore || a.price - b.price);
    }
    return finderSearch.trim() ? ranked : ranked.slice(0, 4);
  }, [finderCategory, finderSearch, finderBudget, finderPurpose, finderPriority, finderDetails]);

  const visibleFinderMatches = finderMatches.slice(0, finderVisibleCount);
  const selectedProductData = demoProducts.find((product) => product.id === selectedProduct);
  const compareProducts = demoProducts.filter((product) => compareSelection.includes(product.id));
  const catalogueBrands = [...new Set(demoProducts
    .filter((product) => activeCollectionId
      ? Boolean(activeCollection?.productIds.includes(product.id))
      : activeCategory === "All products" || product.category === activeCategory)
    .map((product) => product.brand))].sort();
  const closeMenu = () => setMenuOpen(false);
  const showAllCategories = () => {
    setActiveCategory(null);
    setActiveCollectionId(null);
    setProductSearch("");
    setCatalogueBudget("any");
    setCatalogueBrand("all");
    setShortlistOnly(false);
    closeMenu();
  };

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
          <a href="#categories" onClick={showAllCategories}>Categories <ChevronDown size={14} /></a>
          <a href="#finder" onClick={closeMenu}>Smart Finder</a>
          <a href="#categories" onClick={showAllCategories}>Browse products</a>
          <a href="#collections" onClick={closeMenu}>Collections ({collections.length})</a>
          <a href="#price-intelligence" onClick={closeMenu}>Price watch ({priceWatches.length})</a>
          <a href="#categories" onClick={() => { setActiveCategory("All products"); setActiveCollectionId(null); setProductSearch(""); setCatalogueBudget("any"); setCatalogueBrand("all"); setShortlistOnly(true); setCompareOpen(false); closeMenu(); }}>Saved ({shortlist.length})</a>
          <a href="#categories" onClick={() => { setCompareOpen(true); closeMenu(); }}>Compare</a>
          <a href="#finder" onClick={closeMenu}>Shopping guide</a>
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
              data-shopintel-search
              placeholder="Explore fashion, footwear, electronics..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit">Explore <ArrowRight size={17} /></button>
          </form>
          <div className="hero-quick-searches" aria-label="Popular searches">
            <span>Popular:</span>
            {["T-shirts", "Sneakers", "Earbuds", "Watches"].map((term) => (
              <button type="button" key={term} onClick={() => runGlobalSearch(term)}>{term}</button>
            ))}
          </div>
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

      <PersonalizedDiscovery
        products={demoProducts}
        shortlist={shortlist}
        onOpenProduct={setSelectedProduct}
        onToggleShortlist={toggleShortlist}
      />

      <section className="collections-section" id="collections">
        <div className="collections-heading">
          <div>
            <span className="section-kicker">YOUR PERSONAL SHOPPING SPACE</span>
            <h2>Keep good finds <em>in their place.</em></h2>
            <p>Create named collections to organise ideas, plans and products. They stay saved in this browser.</p>
          </div>
          <span className="collections-count"><FolderHeart size={15} /> {collections.length} collection{collections.length === 1 ? "" : "s"}</span>
        </div>
        <form className="collection-create-form" onSubmit={handleCreateCollection}>
          <label htmlFor="new-collection-name">Create a collection</label>
          <div>
            <input
              id="new-collection-name"
              value={newCollectionName}
              onChange={(event) => { setNewCollectionName(event.target.value); setCollectionNotice(""); }}
              maxLength={36}
              placeholder="E.g. College essentials"
              aria-label="New collection name"
            />
            <button type="submit" disabled={!newCollectionName.trim()}><FolderPlus size={15} /> Create collection</button>
          </div>
          {collectionNotice && !collectionModalProductId && <p role="status">{collectionNotice}</p>}
        </form>
        {collectionsHydrated && collections.length > 0 ? (
          <div className="collections-grid">
            {collections.map((collection) => {
              const collectionProducts = demoProducts.filter((product) => collection.productIds.includes(product.id));
              return (
                <article className="collection-card" key={collection.id}>
                  <div className="collection-card-top"><span><FolderHeart size={17} /></span><small>{collectionProducts.length} saved item{collectionProducts.length === 1 ? "" : "s"}</small></div>
                  <h3>{collection.name}</h3>
                  <p>{collectionProducts.length
                    ? collectionProducts.slice(0, 2).map((product) => product.name).join(" · ")
                    : "Your collection is ready for its first find."}</p>
                  <button type="button" onClick={() => openCollection(collection.id)}>Open collection <ArrowUpRight size={15} /></button>
                </article>
              );
            })}
          </div>
        ) : collectionsHydrated ? (
          <div className="collections-empty"><FolderHeart size={20} /><div><strong>Your collections will appear here.</strong><p>Start with a list like “College essentials”, “Style ideas” or “Gift ideas”.</p></div></div>
        ) : (
          <div className="collections-empty">Loading your collections…</div>
        )}
      </section>

      <section className="price-intelligence-section" id="price-intelligence">
        <div className="price-intelligence-heading">
          <div>
            <span className="section-kicker">PRICE INTELLIGENCE</span>
            <h2>Watch prices.<br /><em>Choose with context.</em></h2>
            <p>Set a target for a product and keep your own retailer price observations together. Your watchlist stays in this browser.</p>
          </div>
          <div className="price-intelligence-summary">
            <span><Target size={16} /> {priceWatches.length} watched</span>
            <span><History size={16} /> {priceWatches.reduce((total, watch) => total + watch.observations.length, 0)} observations</span>
          </div>
        </div>
        <div className="price-intelligence-notice">
          <BellRing size={17} />
          <p><strong>Data status:</strong> Catalogue prices are fictional samples. Retailer observations below are entered by you, not fetched or verified by ShopIntel. Automatic live price tracking and notifications are not connected yet.</p>
        </div>
        {priceNotice && <p className="price-watch-notice" role="status">{priceNotice}</p>}
        {priceWatchesHydrated && priceWatches.length > 0 ? (
          <div className="price-watch-list">
            {priceWatches.map((watch) => {
              const product = demoProducts.find((item) => item.id === watch.productId);
              if (!product) return null;
              const target = Number(watch.targetPrice);
              const hasTarget = watch.targetPrice.trim() !== "" && Number.isFinite(target) && target > 0;
              const targetReached = hasTarget && product.price <= target;
              const lowestObservation = watch.observations.length
                ? [...watch.observations].sort((a, b) => a.price - b.price)[0]
                : null;
              const draft = offerDrafts[product.id] ?? { retailer: "", price: "" };
              return (
                <article className="price-watch-card" key={watch.productId}>
                  <div className="price-watch-product">
                    <span className="price-watch-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{product.brand} · Sample catalogue reference</p>
                    <div className="price-watch-current"><strong>₹{product.price.toLocaleString("en-IN")}</strong><span>Sample price</span></div>
                  </div>
                  <div className="price-watch-target">
                    <label htmlFor={"price-target-" + product.id}>Your target price</label>
                    <div><span>₹</span><input id={"price-target-" + product.id} type="number" min="1" step="1" placeholder="Set target" value={watch.targetPrice} onChange={(event) => updatePriceTarget(product.id, event.target.value)} /></div>
                    {targetReached
                      ? <small className="price-target-state"><CheckCircle2 size={13} /> Sample price is at or below your target</small>
                      : <small>Target status uses sample price only</small>}
                  </div>
                  <div className="price-watch-observations">
                    <div className="price-observation-heading"><strong><History size={14} /> Your price observations</strong><span>{watch.observations.length} saved</span></div>
                    {lowestObservation && <p className="price-lowest-observation"><TrendingDown size={14} /> Lowest entered: <strong>₹{lowestObservation.price.toLocaleString("en-IN")}</strong> at {lowestObservation.retailer}</p>}
                    {watch.observations.length > 0 ? (
                      <ul>{[...watch.observations].sort((a, b) => b.recordedAt - a.recordedAt).slice(0, 3).map((observation, index) => (
                        <li key={observation.recordedAt + "-" + index}><span>{observation.retailer}</span><strong>₹{observation.price.toLocaleString("en-IN")}</strong><time>{new Date(observation.recordedAt).toLocaleDateString("en-IN")}</time></li>
                      ))}</ul>
                    ) : <p className="price-observation-empty">No retailer observations yet. Add a price you have checked.</p>}
                    <div className="price-observation-entry">
                      <input aria-label={"Retailer name for " + product.name} placeholder="Retailer name" value={draft.retailer} onChange={(event) => setOfferDrafts((current) => ({ ...current, [product.id]: { ...draft, retailer: event.target.value } }))} />
                      <input aria-label={"Observed price for " + product.name} type="number" min="1" step="1" placeholder="Price ₹" value={draft.price} onChange={(event) => setOfferDrafts((current) => ({ ...current, [product.id]: { ...draft, price: event.target.value } }))} />
                      <button type="button" onClick={() => recordPriceObservation(product.id)}>Save observation</button>
                    </div>
                  </div>
                  <button type="button" className="price-watch-remove" onClick={() => togglePriceWatch(product.id)} aria-label={"Remove " + product.name + " from price watchlist"}>Remove</button>
                </article>
              );
            })}
          </div>
        ) : priceWatchesHydrated ? (
          <div className="price-watch-empty"><Target size={22} /><div><strong>Your price watchlist is empty.</strong><p>Open a product in the catalogue and choose “Watch price” to start tracking it.</p></div></div>
        ) : <div className="price-watch-empty">Loading your price watchlist…</div>}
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
          <form className="finder-form" onSubmit={(event) => { handleFinderSubmit(event); setFinderVisibleCount(12); }}>
            <label className="finder-field finder-field-wide">
              <span>Search for a product <small>Optional</small></span>
              <div className="finder-search-box">
                <Search size={17} aria-hidden="true" />
                <input
                  type="search"
                  aria-label="Search products in Smart Finder"
                  data-shopintel-search
                  placeholder="Try earphones, earbuds, headphones, sneakers..."
                  value={finderSearch}
                  onChange={(event) => { const value = event.target.value; setFinderSearch(value); setFinderVisibleCount(12); setFinderResult(Boolean(value.trim())); }}
                />
                {finderSearch && (
                  <button type="button" aria-label="Clear product search" onClick={() => { setFinderSearch(""); setFinderVisibleCount(12); setFinderResult(false); }}>
                    <X size={15} />
                  </button>
                )}
              </div>
            </label>
            <label className="finder-field">
              <span>What are you shopping for?</span>
              <select value={finderCategory} onChange={(event) => { setFinderCategory(event.target.value); setFinderVisibleCount(12); setFinderResult(Boolean(finderSearch.trim())); }}>
                <option value="All categories">All categories</option>
                {categories.map((category) => <option key={category.name} value={category.name}>{category.name}</option>)}
              </select>
            </label>
            <label className="finder-field">
              <span>What&apos;s your budget? <small>Optional</small></span>
              <div className="finder-budget"><span>₹</span><input type="number" min="0" step="100" inputMode="numeric" placeholder="Enter budget" value={finderBudget} onChange={(event) => { setFinderBudget(event.target.value); setFinderVisibleCount(12); setFinderResult(Boolean(finderSearch.trim())); }} /></div>
            </label>
            <label className="finder-field">
              <span>What will you use it for?</span>
              <select value={finderPurpose} onChange={(event) => { setFinderPurpose(event.target.value); setFinderVisibleCount(12); setFinderResult(Boolean(finderSearch.trim())); }}>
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
              <select value={finderPriority} onChange={(event) => { setFinderPriority(event.target.value); setFinderVisibleCount(12); setFinderResult(Boolean(finderSearch.trim())); }}>
                <option>Best overall value</option>
                <option>Lowest price</option>
                <option>Quality and durability</option>
                <option>Design and style</option>
                <option>Performance and features</option>
              </select>
            </label>
            <label className="finder-field finder-field-wide">
              <span>Any specific requirements? <small>Optional</small></span>
              <textarea rows={2} maxLength={240} placeholder="E.g. lightweight, neutral colours, long battery life..." value={finderDetails} onChange={(event) => { setFinderDetails(event.target.value); setFinderVisibleCount(12); setFinderResult(Boolean(finderSearch.trim())); }} />
            </label>
            <button className="finder-submit" type="submit">Build my shopping brief <ArrowRight size={17} /></button>
            <p className="finder-disclaimer">Matches are ranked against sample product descriptions, features and intended uses. Retailer stock and live prices are not connected.</p>
          </form>
        </div>
          {finderResult && (
            <div className="finder-result" aria-live="polite">
              <div className="finder-result-top"><span>YOUR SHOPPING BRIEF</span><CheckCircle2 size={19} /></div>
              <h4>Products that fit your brief.</h4>
              <div className="finder-result-grid">
                <div><small>CATEGORY</small><strong>{finderCategory}</strong></div>
                <div><small>BUDGET</small><strong>{finderBudget ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(finderBudget)) : "Flexible"}</strong></div>
                <div><small>INTENDED USE</small><strong>{finderPurpose}</strong></div>
                <div><small>TOP PRIORITY</small><strong>{finderPriority}</strong></div>
              </div>
              {finderDetails.trim() && <p className="finder-result-notes"><b>Your requirements:</b> {finderDetails.trim()}</p>}
              {finderSearch.trim() && <p className="finder-result-notes"><b>Product search:</b> {finderSearch.trim()}</p>}

              <div className="finder-matches-heading">
                <div><span>DEMO PRODUCT MATCHES</span><strong>{finderMatches.length} matching products</strong></div>
                <small>Ranked by your search, use, budget, details and priority</small>
              </div>
              {finderMatches.length > 0 ? (
                <>
                <div className="finder-match-grid">
                  {visibleFinderMatches.map((product, index) => (
                    <article
                      className="finder-match-card"
                      data-shopintel-product-id={product.id}
                      data-shopintel-product-category={product.category}
                      data-category={product.category.toLowerCase().replace(/[^a-z]+/g, "-")}
                      key={product.id}
                    >
                      <div className="finder-match-art" aria-hidden="true">
                        <span className="finder-match-rank">{String(index + 1).padStart(2, "0")} / {String(finderMatches.length).padStart(2, "0")}</span>
                        <strong className="finder-match-glyph">
                          {product.category === "Home & Living" ? "H/L" : product.category === "Electronics" ? "EL" : product.category.slice(0, 2).toUpperCase()}
                        </strong>
                        <span className="finder-match-art-caption">SHOPINTEL PICK</span>
                      </div>

                      <div className="finder-match-main">
                        <div className="finder-match-topline">
                          <span>{product.category}</span>
                          <small>{product.brand}</small>
                        </div>
                        <h5>{product.name}</h5>
                        <p>{product.description}</p>
                        <div className="finder-match-features">
                          {product.features.slice(0, 3).map((feature) => <span key={feature}>{feature}</span>)}
                        </div>
                        <div className="finder-match-reasons">
                          {product.useCaseMatch && <span><CheckCircle2 size={12} /> Fits intended use</span>}
                          {product.priorityMatch && <span><CheckCircle2 size={12} /> Fits your priority</span>}
                          {product.matchedSearchTermCount > 0 && <span><Search size={12} /> {product.matchedSearchTermCount} search match{product.matchedSearchTermCount === 1 ? "" : "es"}</span>}
                          {product.matchedDetailTerms > 0 && <span>{product.matchedDetailTerms} requirement match{product.matchedDetailTerms === 1 ? "" : "es"}</span>}
                        </div>
                      </div>

                      <div className="finder-match-side">
                        <div className="finder-match-price">
                          <small>DEMO PRICE</small>
                          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                        </div>
                        <button type="button" className="finder-match-detail" onClick={() => setSelectedProduct(product.id)}>
                          View details <ArrowUpRight size={14} />
                        </button>
                        <button type="button" className={shortlist.includes(product.id) ? "finder-match-save saved" : "finder-match-save"} onClick={() => toggleShortlist(product.id)}>
                          <Heart size={13} /> {shortlist.includes(product.id) ? "Saved" : "Save item"}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
                {finderMatches.length > visibleFinderMatches.length && (
                  <button type="button" className="finder-edit" onClick={() => setFinderVisibleCount((current) => current + 12)}>
                    Show 12 more products ({finderMatches.length - visibleFinderMatches.length} remaining)
                  </button>
                )}
                </>
              ) : (
                <p className="finder-no-matches">
                  {finderSearch.trim()
                    ? <>No demo products{finderCategory === "All categories" ? "" : ` in ${finderCategory}`} matched <strong>“{finderSearch.trim()}”</strong> within your selected budget. Try another keyword or adjust your filters.</>
                    : <>No demo products{finderCategory === "All categories" ? "" : ` in ${finderCategory}`} fit this budget. Increase the budget or change the category to see sample matches.</>}
                </p>
              )}
              <p className="finder-result-note">These are fictional test products with sample prices, not live retailer offers or verified availability.</p>
              <button type="button" className="finder-edit" onClick={() => setFinderResult(false)}>Edit my preferences</button>
            </div>
          )}
      </section>

      <section className="categories-section" id="categories">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-kicker">01 — THE CATEGORY DIRECTORY</span>
            <h2>{activeCategory === "All products"
            ? "Search results."
            : activeCategory === "My collections"
              ? (activeCollection?.name ?? "My collection") + "."
              : activeCategory ? activeCategory + " collection." : "Good finds start here."}</h2>
          </div>
          <p>{activeCategory === "All products"
            ? "Explore matches across every category, refine your search, save products or compare your favourites."
            : activeCategory === "My collections"
              ? "Your own saved list. Add or remove products from a collection using each product's list button."
              : activeCategory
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
                  data-shopintel-category={category.name}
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
            <p className="category-directory-note">{demoProducts.length} fictional test listings · Demo data only</p>
          </>
        ) : (
          <div className="category-catalogue" id="products" data-category={activeCategory.toLowerCase().replace(/[^a-z]+/g, "-")} aria-live="polite">
            <div className="catalogue-topline">
              <button type="button" className="catalogue-back" onClick={() => {
                const returnToCollections = Boolean(activeCollectionId);
                setActiveCategory(null);
                setActiveCollectionId(null);
                setQuery("");
                setProductSearch("");
                setCatalogueBudget("any");
                setCatalogueBrand("all");
                setShortlistOnly(false);
                setCompareOpen(false);
                setCompareNotice("");
                if (returnToCollections) document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
              }}>
                <ArrowRight size={15} /> {activeCollectionId ? "All collections" : "All categories"}
              </button>
              <span className="catalogue-count">{visibleProducts.length} of {activeCollectionId ? (activeCollection?.productIds.length ?? 0) : demoProducts.filter((product) => activeCategory === "All products" || product.category === activeCategory).length} items shown</span>
            </div>

            <div className="catalogue-toolbar">
              <label className="product-search">
                <Search size={16} />
                <input
                  aria-label={"Search " + activeCategory + " products"}
                  data-shopintel-search
                  placeholder={activeCategory === "All products" ? "Search across all categories..." : "Search in " + activeCategory + "..."}
                  value={productSearch}
                  onChange={(event) => setProductSearch(event.target.value)}
                />
              </label>
              <select aria-label="Sort category products" value={productSort} onChange={(event) => setProductSort(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
              <select aria-label="Filter by sample budget" value={catalogueBudget} onChange={(event) => setCatalogueBudget(event.target.value)}>
                <option value="any">Any budget</option>
                {catalogueBudget !== "any" && !["500", "1000", "2000", "5000"].includes(catalogueBudget) && (
                  <option value={catalogueBudget}>Under ₹{Number(catalogueBudget).toLocaleString("en-IN")}</option>
                )}
                <option value="500">Under ₹500</option>
                <option value="1000">Under ₹1,000</option>
                <option value="2000">Under ₹2,000</option>
                <option value="5000">Under ₹5,000</option>
              </select>
              <select aria-label="Filter by brand" value={catalogueBrand} onChange={(event) => setCatalogueBrand(event.target.value)}>
                <option value="all">All brands</option>
                {catalogueBrands.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
              </select>
              <button
                type="button"
                className={shortlistOnly ? "catalogue-toggle active" : "catalogue-toggle"}
                onClick={() => setShortlistOnly((current) => !current)}
              >
                <Heart size={15} /> {shortlistOnly ? "Showing shortlist" : "My shortlist"} ({shortlist.filter((id) => demoProducts.some((product) => product.id === id && (activeCategory === "All products" || product.category === activeCategory))).length})
              </button>
              <button type="button" className="catalogue-toggle compare-toggle" onClick={() => setCompareOpen((current) => !current)}>
                <SlidersHorizontal size={15} /> Compare ({compareSelection.length})
              </button>
            </div>

            {compareNotice && <p className="compare-notice" role="status">{compareNotice}</p>}

            <div className="products-meta">
              <span>{activeCollectionId ? activeCollection?.name ?? "Collection" : activeCategory === "All products" ? "All categories" : activeCategory} · {activeCollectionId ? (activeCollection?.productIds.length ?? 0) : demoProducts.filter((product) => activeCategory === "All products" || product.category === activeCategory).length} demo products</span>
              <span>Fictional sample prices · No retailer offers</span>
            </div>

            <div className="product-grid">
              {visibleProducts.map((product, index) => {
                const colours = productColours[product.category] ?? [];
                const chosenColour = colours.find((colour) => colour.name === selectedColours[product.id]) ?? colours[0];
                const categoryImage = categories.find((category) => category.name === product.category)?.image;
                return (
                  <article className="product-card" key={product.id} data-shopintel-product-id={product.id} data-shopintel-product-category={product.category} style={{ "--card-delay": (index % 4) * 45 + "ms" } as CSSProperties & { "--card-delay": string }}>
                    <button type="button" className="product-art-button" onClick={() => setSelectedProduct(product.id)} aria-label={"View " + product.name + " details"}>
                      <span className="product-art" style={{
                        "--product-tint": chosenColour?.hex ?? "#635BFF",
                        "--product-image": categoryImage ? `url("${categoryImage}")` : "none",
                      } as CSSProperties & { "--product-tint": string; "--product-image": string }}>
                        <span className="product-art-code">{product.category === "Home & Living" ? "H/L" : product.category.slice(0, 2).toUpperCase()}</span>
                        <span className="demo-tag">SAMPLE LISTING</span>
                        <span className="product-image-note">CATEGORY IMAGE</span>
                        <span className="product-orbit" />
                        <span className="product-art-open">View details <ArrowUpRight size={13} /></span>
                      </span>
                    </button>
                    <div className="product-card-body">
                      <div className="product-brand-row"><span>{product.brand}</span><span>{product.category}</span></div>
                      <button type="button" className="product-title-button" onClick={() => setSelectedProduct(product.id)}>{product.name}</button>
                      <p>{product.description}</p>
                      <div className="product-feature-preview">
                        {product.features.slice(0, 2).map((feature) => <span key={feature}>{feature}</span>)}
                      </div>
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
                        <button type="button" className="collection-product-button" onClick={() => { setCollectionModalProductId(product.id); setCollectionNotice(""); }}>
                          <BookmarkPlus size={13} /> Add to list
                        </button>
                        <button type="button" className={priceWatches.some((watch) => watch.productId === product.id) ? "price-watch-button active" : "price-watch-button"} onClick={() => togglePriceWatch(product.id)}>
                          <Target size={13} /> {priceWatches.some((watch) => watch.productId === product.id) ? "Watching price" : "Watch price"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            {visibleProducts.length === 0 && (
              <div className="empty-search">
                {activeCollectionId && !activeCollection?.productIds.length
                  ? "This collection is empty. Choose a product and use Add to list to start filling it."
                  : shortlistOnly
                    ? "No saved products yet. Save an item from any product card to build your shortlist."
                    : "No demo products match these filters. Try another search, brand or budget."}
              </div>
            )}
            <p className="products-disclaimer">DEMO DATA ONLY · Fictional names, brands and sample prices · Category images are editorial inspiration, not exact product photos · No real stock, retailer links or availability</p>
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
                  <thead><tr><th>Product</th><th>Category</th><th>Sample price</th><th>Best for</th><th>Key features</th><th>Selected colour</th><th /></tr></thead>
                  <tbody>
                    {compareProducts.map((product) => {
                      const colours = productColours[product.category] ?? [];
                      const chosenColour = colours.find((colour) => colour.name === selectedColours[product.id]) ?? colours[0];
                      return (
                        <tr key={product.id}>
                          <td><strong>{product.name}</strong><small>{product.brand}</small></td>
                          <td>{product.category}</td>
                          <td>₹{product.price.toLocaleString("en-IN")}</td>
                          <td>{product.useCases.slice(0, 2).join(" · ")}</td>
                          <td>{product.features.slice(0, 2).join(" · ")}</td>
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
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title" data-shopintel-product-id={selectedProductData.id} data-shopintel-product-category={selectedProductData.category} onClick={(event) => event.stopPropagation()}>
            <button type="button" className="product-modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close product details"><X size={19} /></button>
            <span className="section-kicker">DEMO PRODUCT DETAILS</span>
            <p className="product-modal-category">{selectedProductData.category} / {selectedProductData.brand}</p>
            <h3 id="product-modal-title">{selectedProductData.name}</h3>
            <p>{selectedProductData.description}</p>
            <div className="product-modal-specs">
              <div><small>BEST FOR</small><p>{selectedProductData.useCases.join(" · ")}</p></div>
              <div><small>KEY FEATURES</small><ul>{selectedProductData.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
              <div><small>STRENGTHS</small><p>{selectedProductData.strengths.join(" · ")}</p></div>
            </div>
            <div className="product-modal-price"><strong>₹{selectedProductData.price.toLocaleString("en-IN")}</strong><del>₹{selectedProductData.mrp.toLocaleString("en-IN")}</del><small>Illustrative sample price only</small></div>
            <p className="product-modal-note">This is a fictional test listing created for interface testing. It is not a live retailer offer and cannot be purchased here.</p>
            <div className="product-modal-actions">
              <button type="button" className="shortlist-button" onClick={() => toggleShortlist(selectedProductData.id)}>{shortlist.includes(selectedProductData.id) ? "♥ Shortlisted" : "+ Add to shortlist"}</button>
              <button type="button" className="compare-product-button" onClick={() => toggleCompare(selectedProductData.id)}>{compareSelection.includes(selectedProductData.id) ? "✓ Comparing" : "⇄ Add to compare"}</button>
              <button type="button" className="collection-product-button" onClick={() => { setCollectionModalProductId(selectedProductData.id); setCollectionNotice(""); }}><BookmarkPlus size={13} /> Add to list</button>
              <button type="button" className={priceWatches.some((watch) => watch.productId === selectedProductData.id) ? "price-watch-button active" : "price-watch-button"} onClick={() => { togglePriceWatch(selectedProductData.id); setSelectedProduct(null); document.getElementById("price-intelligence")?.scrollIntoView({ behavior: "smooth" }); }}><Target size={13} /> {priceWatches.some((watch) => watch.productId === selectedProductData.id) ? "Watching price" : "Watch price"}</button>
            </div>
          </section>
        </div>
      )}

      {collectionModalProductId && (
        <div className="collection-modal-backdrop" onClick={() => setCollectionModalProductId(null)}>
          <section className="collection-modal" role="dialog" aria-modal="true" aria-labelledby="collection-modal-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="collection-modal-close" onClick={() => setCollectionModalProductId(null)} aria-label="Close collection picker"><X size={18} /></button>
            <span className="section-kicker">ORGANISE YOUR FINDS</span>
            <h3 id="collection-modal-title">Add to a collection</h3>
            <p>{demoProducts.find((product) => product.id === collectionModalProductId)?.name}</p>
            {collections.length > 0 ? (
              <div className="collection-choice-list">
                {collections.map((collection) => {
                  const selected = collection.productIds.includes(collectionModalProductId);
                  return (
                    <label key={collection.id}>
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleProductInCollection(collection.id, collectionModalProductId)}
                      />
                      <span><strong>{collection.name}</strong><small>{collection.productIds.length} item{collection.productIds.length === 1 ? "" : "s"}</small></span>
                      <span className={selected ? "collection-choice-state selected" : "collection-choice-state"}>{selected ? "Added" : "Add"}</span>
                    </label>
                  );
                })}
              </div>
            ) : (
              <div className="collection-choice-empty">You haven&apos;t created a collection yet. Create one below and this product will be added to it.</div>
            )}
            <form className="collection-modal-create" onSubmit={handleCreateCollection}>
              <label htmlFor="modal-collection-name">Create a new collection</label>
              <div>
                <input id="modal-collection-name" value={newCollectionName} onChange={(event) => { setNewCollectionName(event.target.value); setCollectionNotice(""); }} maxLength={36} placeholder="E.g. Weekend ideas" />
                <button type="submit" disabled={!newCollectionName.trim()}><FolderPlus size={14} /> Create</button>
              </div>
              {collectionNotice && <p role="status">{collectionNotice}</p>}
            </form>
            <button type="button" className="collection-modal-done" onClick={() => setCollectionModalProductId(null)}>Done</button>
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
