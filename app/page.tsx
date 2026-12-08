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
];;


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