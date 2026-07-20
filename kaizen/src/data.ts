import { Product, CaseStudy, Project } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "veloura",
    brand: "Vesper",
    title: "Vesper Atelier",
    classUspto: "E-Commerce Flagship",
    category: "High Fashion & Luxury Apparel",
    industry: "Luxury Fashion",
    services: ["E-Commerce Architecture", "UX/UI Design", "Digital Strategy", "Bespoke Animations"],
    tagline: "Sartorial elegance engineered for the digital avant-garde.",
    description: "A digital flagship experience for Vesper, a high-end luxury fashion brand. Tailored typography, full-screen collection reveals, fluid micro-interactions, custom horizontal lookbook sliders, and a seamless checkout experience.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800",
    bgGradient: "from-neutral-900 via-neutral-950 to-neutral-900",
    accentColor: "#D4AF37", // Gold
  },
  {
    id: "lumine-skin",
    brand: "Kera Clinical",
    title: "Kera Skin Labs",
    classUspto: "Interactive Brand Portal",
    category: "Clinical Botanical Skincare",
    industry: "Luxury Beauty & Cosmetics",
    services: ["Bespoke Web Design", "UI/UX Architecture", "Conversion Rate Optimization"],
    tagline: "Science-backed dermal therapies housed in minimalist glass containers.",
    description: "An elegant, clean-room skincare ecommerce platform showcasing clean botanical formulations. Fluid pastel palettes, high-density informational tables, ingredient-dictionary breakdowns, and interactive morning/night routines.",
    image: "https://images.unsplash.com/photo-1608248597481-496100c80836?q=80&w=800",
    bgGradient: "from-zinc-950 via-[#1A1615] to-zinc-950",
    accentColor: "#E3C9BC", // Soft Pastel Rose/Warm Gold
  },
  {
    id: "titan-nutrition",
    brand: "Apex Labs",
    title: "Apex Performance Nutrition",
    classUspto: "High-Performance Webstore",
    category: "High-Performance Nutraceuticals",
    industry: "Sports Nutrition & Supplementation",
    services: ["Digital Storefront Design", "Subscription System Architecture", "Brand Design"],
    tagline: "Uncompromising clinical formulations for elite athletes.",
    description: "A heavy-duty, high-performance web experience for sports dietary supplements. Built with raw, brutalist dark styling, interactive clinical dosing calculators, customizable subscription bundles, and full nutrition transparency.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800",
    bgGradient: "from-black via-zinc-900 to-black",
    accentColor: "#E50914", // Crimson Titan Red
  },
  {
    id: "roast-republic",
    brand: "Camber Coffee",
    title: "Camber Coffee Co.",
    classUspto: "Earthy Editorial E-store",
    category: "Micro-Lot Single Origin Roasters",
    industry: "Artisanal Coffee & Subscriptions",
    services: ["Brand Strategy", "Coffee Beans E-store", "Interactive Coffee Profiler"],
    tagline: "Traceable, high-elevation coffees sourced with absolute integrity.",
    description: "An earthy, editorial coffee experience crafted for premium single-origin micro-lots. Features an interactive roast flavor profiler, origin tracking stories, and an engaging coffee subscription funnel.",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800",
    bgGradient: "from-amber-950/20 via-stone-950 to-stone-950",
    accentColor: "#C2A383", // Warm Earthy Cream
  },
  {
    id: "aurum-atelier",
    brand: "Helios Atelier",
    title: "Helios Atelier Fine Jewelry",
    classUspto: "Ultra-Luxury Digital Atelier",
    category: "Solid 18k Gold & Diamond Jewelry",
    industry: "Fine Jewelry & Precious Ornaments",
    services: ["Visual Identity", "3D-Style Showcase", "High-End Checkout Architecture"],
    tagline: "Sculptural fine jewelry designed to transcend generations.",
    description: "A highly prestigious, luxury gold-accented gallery and e-store representing a high jewelry collection. Fluid gold visualizer frames, precious metals content guides, interactive zoom loupes, and custom engraving options.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800",
    bgGradient: "from-stone-900 via-neutral-950 to-stone-900",
    accentColor: "#F5C75D", // High carat gold
  }
];

export const VELOURA_PRODUCTS: Product[] = [
  {
    id: "v1",
    name: "Aura Drape Trench Coat",
    price: 450,
    category: "Outerwear",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600",
    rating: 4.9,
    description: "A signature double-breasted silhouette tailored in Italian wool-cashmere drape. Flows with exceptional movement and features hand-finished seams.",
    details: ["70% Wool, 30% Cashmere", "Fully lined in cupro", "Made in Milan", "Dry clean only"]
  },
  {
    id: "v2",
    name: "Fluid Silk Slip Dress",
    price: 280,
    category: "Dresses",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600",
    rating: 4.8,
    description: "Bias-cut silk dress that molds elegantly to the body. Featuring adjustable delicate cross-back straps and a soft-cowl neckline.",
    details: ["100% Mulberry Silk", "Sandwashed finish for velvet hand-feel", "Seamless edges", "Dry clean only"]
  },
  {
    id: "v3",
    name: "Cropped Alpaca Knit",
    price: 320,
    category: "Knitwear",
    image: "https://images.unsplash.com/photo-1574164904299-3a102b110380?q=80&w=600",
    rating: 4.7,
    description: "Luxurious baby alpaca blend sweater. Exaggerated sleeves and a delicate ribbed crewneck designed for clean high-waisted layering.",
    details: ["80% Baby Alpaca, 20% Fine Merino Wool", "Hand-knit in Peru", "Responsibly sourced fibers"]
  },
  {
    id: "v4",
    name: "Architectural Wool Blazer",
    price: 390,
    category: "Outerwear",
    image: "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?q=80&w=600",
    rating: 5.0,
    description: "Sculpted shoulders with sharp tailoring. A single horn-button closure and sleek welt pockets defining a bold yet minimal silhouette.",
    details: ["100% Virgin Wool", "Structured shoulder pads", "Custom horn buttons", "Tailored in Florence"]
  },
  {
    id: "v5",
    name: "Pleated Crepe Trousers",
    price: 240,
    category: "Trousers",
    image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?q=80&w=600",
    rating: 4.6,
    description: "High-waisted wide-leg trousers crafted from heavyweight crepe. Features sharp pressed front creases and concealed fast closures.",
    details: ["Heavyweight Japanese fluid crepe", "Concealed hook and bar closure", "Extra long hem for tailoring adjustments"]
  }
];

export const LUMINE_PRODUCTS: Product[] = [
  {
    id: "l1",
    name: "Aura-Revive Luminous Serum",
    price: 85,
    category: "Serums",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600",
    rating: 4.9,
    description: "Clinical-grade hyaluronic complex boosted with stabilized Vitamin C and native sea fennel extract to reverse hyperpigmentation and reveal deep cellular glow.",
    ingredients: ["15% L-Ascorbic Acid", "3% Niacinamide", "D-Panthenol", "Sea Fennel Cell Extract", "Hyaluronic Acid Multi-Weight Complex"],
    details: ["pH optimized to 4.2", "Fragrance-free and vegan", "Dermatologist-tested for sensitive skin"]
  },
  {
    id: "l2",
    name: "Ceramide Hydra-Restore Cream",
    price: 72,
    category: "Creams",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=600",
    rating: 4.8,
    description: "An intensive lipid-replenishing moisture balm formulated with bio-identical Ceramides NP, AP, and EOP, and organic desert rose resurrection cell sap.",
    ingredients: ["Ceramide NP/AP/EOP 2%", "Phytosphingosine", "Resurrection Plant Extract", "Organic Squalane"],
    details: ["Reinforces dermal skin barrier in 24 hours", "Protects against trans-epidermal water loss (TEWL)"]
  },
  {
    id: "l3",
    name: "Velvet Botanical Cleansing Balm",
    price: 48,
    category: "Cleansers",
    image: "https://images.unsplash.com/photo-1556229174-5e42a09e45af?q=80&w=600",
    rating: 4.7,
    description: "An oil-to-milk emulsifying balm that melts away stubborn waterproof sunscreen, heavy makeup, and particulate environmental pollution.",
    ingredients: ["Sweet Almond Oil", "Grape Seed Oil", "Sea Buckthorn Fruit Extract", "Moringa Oleifera Seed Butter"],
    details: ["Zero residue, leaves skin soft and supple", "No synthetic emulsifiers or mineral oils"]
  },
  {
    id: "l4",
    name: "Active Rosehip Botanical Oil",
    price: 64,
    category: "Oils",
    image: "https://images.unsplash.com/photo-1608248597481-496100c80836?q=80&w=600",
    rating: 4.9,
    description: "Cold-pressed, wild-harvested rosehip oil packed with biological trans-retinoic acid and essential omegas 3, 6, and 9 to clarify skin texture.",
    ingredients: ["100% Pure Organic Cold-Pressed Rosehip Seed Oil", "Tocopherol (Vitamin E 0.5%)"],
    details: ["Non-comedogenic (won't clog pores)", "Reduces the appearance of fine dry lines and acne markings"]
  }
];

export const TITAN_PRODUCTS: Product[] = [
  {
    id: "t1",
    name: "Apex Iso-Pure Whey",
    price: 65,
    category: "Proteins",
    image: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600",
    rating: 4.9,
    description: "Cross-flow micro-filtered whey protein isolate boasting an unmatched 90% protein yield per serving with virtually zero fat or carbs.",
    nutritionFacts: {
      "Calories": "110",
      "Protein": "26g",
      "Fat": "0g",
      "Carbohydrates": "0.5g",
      "BCAAs": "6.2g",
      "Glutamine": "4.8g"
    },
    details: ["Fast digesting for anabolic window replenishment", "Zero artificial colors, dyes, or aspartame", "Third-party batch tested for banned substances"]
  },
  {
    id: "t2",
    name: "Pro-Hydration Aminos",
    price: 38,
    category: "Intra-Workout",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600",
    rating: 4.7,
    description: "Full-spectrum Essential Amino Acids (EAAs) coupled with key electrolytes and pink Himalayan rock salt for clinical cell hydration during extreme exertion.",
    nutritionFacts: {
      "EAA Complex": "8,000mg",
      "BCAA (2:1:1 ratio)": "5,000mg",
      "Sodium": "240mg",
      "Potassium": "120mg",
      "Coconut Water Powder": "500mg"
    },
    details: ["Supports muscle protein synthesis", "Enhances intra-workout recovery and muscular endurance", "Delicious zero-sugar hydration flavor"]
  },
  {
    id: "t3",
    name: "Pre-Workout Ignite Alpha",
    price: 45,
    category: "Pre-Workout",
    image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=600",
    rating: 4.8,
    description: "High-stimulant vasodilation matrix designed to maximize cognitive focus, blood flow, and intense muscular pumps. Clinically dosed.",
    nutritionFacts: {
      "L-Citrulline Malate": "8,000mg",
      "Beta-Alanine": "3,200mg",
      "Betaine Anhydrous": "2,500mg",
      "Alpha-GPC": "600mg",
      "Anhydrous Caffeine": "350mg",
      "L-Theanine": "150mg"
    },
    details: ["Explosive muscular pumps via advanced nitric oxide pathways", "Laser-like mental drive without the crash", "Tingly sensation of pure beta-alanine power"]
  }
];

export const COFFEE_PRODUCTS: Product[] = [
  {
    id: "c1",
    name: "Midnight Bloom Espresso",
    price: 24,
    category: "Dark Roast",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600",
    rating: 4.9,
    description: "A dark, intense espresso roast with heavy body, displaying notes of toasted cacao nibs, wild dark berries, and a caramelized molasses finish.",
    notes: "Blackberry, Toasted Cacao, Molasses",
    details: ["Origin: Huehuetenango, Guatemala & Sidama, Ethiopia", "Elevation: 1,850 - 2,100 meters", "Process: Washed & Natural blend", "Roast Level: Dark / Agtron 45"]
  },
  {
    id: "c2",
    name: "Andes Velvet Single Origin",
    price: 26,
    category: "Single Origin",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600",
    rating: 4.8,
    description: "Exquisite microlot coffee from high-altitude slopes in Colombia. Creamy mouthfeel with balanced acidity and deep notes of brown sugar, red apple, and cinnamon.",
    notes: "Red Apple, Brown Sugar, Cinnamon",
    details: ["Origin: Nariño, Colombia (El Tambo microlot)", "Elevation: 2,050 meters", "Process: Double anaerobic fermentation", "Roast Level: Medium-Light"]
  },
  {
    id: "c3",
    name: "Aurora Borealis Light Roast",
    price: 24,
    category: "Light Roast",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=600",
    rating: 5.0,
    description: "A dazzling floral and citrus light roast. High acidity reminiscent of Meyer lemon, coupled with a delicate jasmine aroma and clean black tea clarity.",
    notes: "Jasmine, Meyer Lemon, Bergamot Tea",
    details: ["Origin: Yirgacheffe, Ethiopia (Gedeo zone)", "Elevation: 2,200 meters", "Process: Wet processed (washed)", "Roast Level: Light / Agtron 85"]
  }
];

export const JEWELRY_PRODUCTS: Product[] = [
  {
    id: "j1",
    name: "Imperial Link Gold Choker",
    price: 1250,
    category: "Necklaces",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
    rating: 4.9,
    description: "A bold, sculptural chain link collar handcrafted in solid 18-karat gold with a custom signature interlocking closure. Polished to a brilliant mirror finish.",
    materials: ["Solid 18k Yellow Gold", "Total Weight: 42.5 grams", "Length: 15.5 inches (adjustable)"],
    details: ["Ethically sourced recycled gold", "Individually stamped with metal purity and signature maker mark", "Comes in custom lacquered wood gift box"]
  },
  {
    id: "j2",
    name: "Elysian Pear Diamond Studs",
    price: 890,
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600",
    rating: 4.8,
    description: "Exquisite pair of pear-cut conflict-free diamonds claw-set in solid 18k white gold. Timeless brilliance and high-purity micro-pavé halos.",
    materials: ["18k White Gold", "0.75 Carat Total Weight", "Clarity: VVS2, Color: E", "Pear Brilliant Cut"],
    details: ["Includes GIA certificate of diamond authenticity", "Post closures with secure scroll backings"]
  },
  {
    id: "j3",
    name: "Infinite Twist Gold Bangle",
    price: 1650,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
    rating: 5.0,
    description: "An elegant, heavy-gauge solid 18k gold wire bangle twisted in a continuous Mobius loop representing infinity. Studded with 0.35ct micro-pavé diamonds.",
    materials: ["18k Yellow Gold", "0.35 Carat Round Brilliant Diamonds", "Weight: 24 grams"],
    details: ["Seamless hinge-lock system", "Individually hand-set micro diamonds", "Designed for daily refined wear"]
  }
];

export const CASE_STUDIES: Record<string, CaseStudy> = {
  veloura: {
    id: "veloura",
    brand: "Vesper Atelier",
    classUspto: "Luxury E-Commerce Flagship",
    industry: "High Fashion Ecommerce",
    role: "Lead Interactive Designer & UX Developer",
    year: "2026",
    services: ["E-Commerce Architecture", "Creative Direction", "Micro-Interactions", "Typography Design"],
    title: "Reimagining the Digital Avant-Garde",
    problem: "Vesper required a high-end digital flagship that reflected the physical touch, luxury, and premium quality of their physical apparel line. Standard templated grids made their $400+ products feel plain and compromised their premium pricing strategy, leading to high cart abandonment.",
    research: [
      "Target audience consists of highly discerning luxury consumers who purchase based on sensory visual storytelling, elite typography, and brand prestige.",
      "Identified that over 80% of fashion buyers research collections on mobile, but rely on immersive desktop layouts for final checkout conviction.",
      "Discovered that off-grid layouts, spacious negative space, editorial content layers, and fluid transitions effectively replicate an elite in-boutique shopping experience."
    ],
    designProcess: [
      "1. Moodboarding & Style: Gathered design cues from Parisian fashion houses and modern architectural geometry.",
      "2. Editorial Layout: Engineered a custom asymmetrical grid system where typography overlaps high-definition photography.",
      "3. Micro-Interactions: Developed smooth collection reveals, horizontal slider components, and fluid checkout animations to heighten perceived luxury."
    ],
    colors: [
      { name: "Vesper Black", hex: "#0B0B0B" },
      { name: "Muted Ivory", hex: "#F5F5F0" },
      { name: "Atelier Gold", hex: "#D4AF37" },
      { name: "Sartorial Charcoal", hex: "#222222" }
    ],
    typography: [
      { fontName: "Playfair Display / Cormorant", usage: "Display & Headlines", sample: "VESPER ATELIER" },
      { fontName: "Inter", usage: "UI Controls & Navigation", sample: "Add to Bag — $450" }
    ],
    components: [
      "Custom horizontal lookbook slider with parallax image layers",
      "Sliding Shopping Bag with fluid cart updating",
      "Dynamic Product Filter with seamless layout transitions",
      "Polished high-end micro-checkout form flow"
    ],
    wireframes: [
      "Hero: Full-viewport layout featuring a bold, overlapping serif headline beside an elegant, slowly panning editorial video-still.",
      "Collection: Asymmetrical 3-column masonry grid where cards offset dynamically during scrolling to establish high design flow.",
      "Product Page: Left-side sticky image showcase with right-side collapsible product specification tabs."
    ],
    finalResult: "Successfully launched the digital storefront, resulting in a 42% increase in average session duration and a 2.8x rise in mobile checkout completions. The design established absolute visual authority, enabling Vesper to launch collections at full retail pricing with zero friction."
  },
  "lumine-skin": {
    id: "lumine-skin",
    brand: "Kera Skin Labs",
    classUspto: "Interactive Brand Portal",
    industry: "Clinical Botanical Skincare",
    role: "Principal Product Designer & Front-End Architect",
    year: "2026",
    services: ["Web Design", "UI/UX Architecture", "Conversion Rate Optimization"],
    title: "Botanical Science in a Minimalist Canvas",
    problem: "Kera Clinical developed highly sophisticated skincare formulas, but standard beauty shops felt cluttered with loud discount banners and chemical-focused layouts. They needed a clean, elegant web presence that built deep dermatologist-grade trust and clearly highlighted ingredient purity.",
    research: [
      "Discovered that premium beauty consumers prioritize active ingredient transparency and clinical percentages.",
      "Established a soft therapeutic color palette (alabaster, sage, warm rose) to induce calm and convey clinical purity.",
      "Designed a clean skincare routine builder to guide buyers through product sequences, promoting multi-product adoption."
    ],
    designProcess: [
      "1. Scientific UI: Structured ingredient details directly on the product cards to simplify visual scanning.",
      "2. Polish & Grid: Used light alabaster foundations with glassmorphic cards and elegant spacing to feel clean and premium.",
      "3. Step Sequence: Formulated an interactive step-by-step routine sequence mapping out application times and skin compatibility."
    ],
    colors: [
      { name: "Kera Alabaster", hex: "#FAF8F5" },
      { name: "Clinical Sage", hex: "#D1DBCC" },
      { name: "Warm Rose Clay", hex: "#EADAD2" },
      { name: "Pure Onyx", hex: "#1A1A1A" }
    ],
    typography: [
      { fontName: "Italiana / Syne", usage: "Warm Elegant Display Headings", sample: "KERA SKIN LABS" },
      { fontName: "Inter", usage: "Scientific Ingredient Tables", sample: "15% L-Ascorbic Acid" }
    ],
    components: [
      "Interactive Ingredient Popover displaying benefits of raw compounds",
      "AM/PM Skincare Routine Sequence builder",
      "Clinical FAQ accordions designed as laboratory archives",
      "Elegant slide-out shopping drawer with embedded checkout"
    ],
    wireframes: [
      "Hero: High-definition minimalist bottle centered in the screen surrounded by radiating gradients of warm rose and sage.",
      "Product Grid: Balanced 2x2 grid framing product bottles with ultra-fine lines and generous margins.",
      "Routine Combinator: Linear progress bar demonstrating Morning vs. Evening layering order."
    ],
    finalResult: "Kera Clinical successfully established itself as a clinical skincare authority. Average cart value increased by 52% and customers adopted entire skincare routines rather than single items, significantly boosting customer lifetime value."
  },
  "titan-nutrition": {
    id: "titan-nutrition",
    brand: "Apex Performance",
    classUspto: "High-Performance Webstore",
    industry: "Sports Nutrition Supplements",
    role: "UX/UI Designer & Brand System Architect",
    year: "2026",
    services: ["Brutalist Dark UI", "Dosing Calculator", "Subscription Funnel Design"],
    title: "Heavyweight Clinical Power",
    problem: "Apex Labs provides professional-grade sports supplements, but their digital channels felt cheap and chaotic, styled with saturated neon banners that hurt credibility. They needed an elite, high-performance web experience that looked clinical, powerful, and trustworthy to competitive athletes.",
    research: [
      "Competitive athletes ignore marketing buzzwords and demand exact nutritional dosing tables, requiring immediate layout clarity.",
      "Found high user interest in customized, automated subscription plans for supplement restocks.",
      "A raw, high-contrast dark theme with crimson accents evokes gym-floor intensity and establishes a premium aesthetic."
    ],
    designProcess: [
      "1. High-Adrenaline Theme: Implemented a deep black workspace with dark steel cards and glowing crimson accents.",
      "2. Transparency Panels: Designed custom, fully detailed nutritional facts labels formatted like mechanical specifications.",
      "3. Subscription Engine: Engineered an easy subscribe-and-save toggle directly into the product selection cards."
    ],
    colors: [
      { name: "Iron Black", hex: "#000000" },
      { name: "Apex Crimson", hex: "#E50914" },
      { name: "Alloy Steel", hex: "#2C2C2C" },
      { name: "White Metal", hex: "#F3F4F6" }
    ],
    typography: [
      { fontName: "Space Grotesk / Syne Bold", usage: "High-impact Brutalist Headers", sample: "APEX STRENGTH CORE" },
      { fontName: "Fira Code", usage: "Nutrition Metrics & Technical Data", sample: "8,000mg L-Citrulline" }
    ],
    components: [
      "Active supplement volume dosage calculator with dynamic sliders",
      "Responsive full-disclosure Nutrition Facts cards with hover state highlights",
      "Subscription frequency selector with instant savings calculators",
      "Sleek checkout panel for high-energy purchase flows"
    ],
    wireframes: [
      "Hero: Oversized technical typography stretching behind a high-definition bottle render in motion.",
      "Product Grid: Sharp matte-black cards with fine borders that glow red on mouse-hover.",
      "Facts Panel: Multi-column tabular data showing clinical studies and exact dosing per scoop."
    ],
    finalResult: "Launched the brutalist premium experience, generating over 8,500 new active accounts and securing a 60% subscription rate for monthly supplement replenishment. Apex successfully elevated its brand to premium athletic status."
  },
  "roast-republic": {
    id: "roast-republic",
    brand: "Camber Coffee",
    classUspto: "Earthy Editorial E-store",
    industry: "Artisanal Coffee & Subscriptions",
    role: "Brand Director & Full-Stack Developer",
    year: "2026",
    services: ["Interactive Flavor Profiler", "Direct-Trade Storytelling UX", "Earthy Design System"],
    title: "Traceable Roasts, Earthy Luxury",
    problem: "Camber Coffee roasts exquisite single-origin coffee microlots, but their former shop struggled to explain why their beans cost $24+ per bag. They required an editorial, story-driven storefront to justify their pricing through direct-trade transparency and interactive flavor mapping.",
    research: [
      "Specialty coffee drinkers want to know elevation, washing processes, and farm origins before making a choice.",
      "Subjective descriptors (like 'bright' or 'full-bodied') are better explained through interactive, visual range selectors.",
      "Earthy warm tones and editorial typography establish an emotional connection to sustainable farm origins."
    ],
    designProcess: [
      "1. Interactive Profiler: Designed range sliders (Acidity, Body, Roast) that dynamically filter and highlight matching beans.",
      "2. Visual Storytelling: Built an editorial section outlining direct-trade metrics, farm photos, and roasting dates.",
      "3. Subscription Flow: Made recurring weekly/monthly bean deliveries simple and highly rewarding with step-by-step visuals."
    ],
    colors: [
      { name: "Roast Dark", hex: "#151210" },
      { name: "Cream Foam", hex: "#F4EFEA" },
      { name: "Andean Clay", hex: "#C2A383" },
      { name: "Forest Leaf", hex: "#2A3C24" }
    ],
    typography: [
      { fontName: "Fraunces / Playfair", usage: "Earthy Serif Editorial Headings", sample: "Camber Coffee Co." },
      { fontName: "Inter", usage: "Tasting Notes & Specifications", sample: "Elevation: 2,050m | Anaerobic" }
    ],
    components: [
      "Interactive Roast & Acidity flavor selector slider matrix",
      "Dynamic farm origin map visualizer frame",
      "Weekly/Monthly coffee bag delivery subscription configurator",
      "Clean earthy blog grid showcasing sustainable micro-lot farms"
    ],
    wireframes: [
      "Hero: Generous cream-colored banner overlaying raw coffee bags in motion with smooth, organic transitions.",
      "Profiler: Multi-axis range slider updating a floating product suggestion in real-time.",
      "Origin Map: Embedded SVG map showing micro-lot geographic lines and elevation markers on scroll."
    ],
    finalResult: "Created a stunning direct-to-consumer flagship. The interactive profiler reduced checkout hesitation by 34%, while the subscription model accounted for 48% of sales within the first 90 days of launching."
  },
  "aurum-atelier": {
    id: "aurum-atelier",
    brand: "Helios Atelier",
    classUspto: "Ultra-Luxury Digital Atelier",
    industry: "Luxury Jewelry & Ornaments",
    role: "Creative Director & UX Developer",
    year: "2026",
    services: ["3D-Feel Product Showcase", "High-End Checkout Architecture", "Gold Accent Styling"],
    title: "Sculptural Fine Jewelry in 18k Solid Gold",
    problem: "Helios Atelier needed a digital storefront capable of selling high-ticket ($1,000+) jewelry online. Static photography failed to capture the subtle reflection, weight, and hand-finished craftsmanship of their physical solid gold pieces.",
    research: [
      "High-end jewelry clients require absolute certification proof, metal weight specifications, and extreme zoom clarity.",
      "Personalized options, such as custom text engraving, boost conversions but must be visually previewed.",
      "Deep obsidian backgrounds framed by delicate gold accents and sleek serif fonts maximize product shimmer."
    ],
    designProcess: [
      "1. Detail Loupe: Developed high-definition product galleries with precision hover magnification.",
      "2. Royal Contrast: Styled a luxurious black workspace using gold borders, soft drop shadows, and high-prestige typography.",
      "3. Engraving Engraver: Built a custom script rendering users' initials onto jewelry in a live, real-time preview."
    ],
    colors: [
      { name: "Midnight Obsidian", hex: "#080808" },
      { name: "18k High Carat Gold", hex: "#F5C75D" },
      { name: "Warm Champagne", hex: "#EADDC3" },
      { name: "Platinum White", hex: "#FDFDFD" }
    ],
    typography: [
      { fontName: "Cinzel / Bodoni", usage: "High Prestige Serif Display", sample: "HELIOS ATELIER" },
      { fontName: "Montserrat", usage: "Fine details & Luxury labels", sample: "18k Gold • VVS2 Diamond" }
    ],
    components: [
      "Custom live text-engraving previewer on a virtual pendant",
      "GIA diamond specification certification interactive checklist",
      "Wishlist keeper with animation and gold-sparkle effects",
      "Luxury premium checkout secure drawer"
    ],
    wireframes: [
      "Hero: Pitch-black canvas spotlighting a floating gold ring, with ambient light tracking mouse movements.",
      "Collections: Symmetric grids framed with thin metallic guidelines that slide into view on screen entry.",
      "Detail Zoom: Two-pane layout with high-resolution coordinates for microscopic detail analysis."
    ],
    finalResult: "Created a stunning ultra-luxury experience. The real-time engraving module boosted gifting sales by 48%, while the high-precision product detail layouts established trust, driving a 32% increase in online high-ticket checkouts."
  }
};
