import React, { useState } from "react";
import { 
  ShoppingBag, 
  ChevronRight, 
  ArrowLeft, 
  X, 
  Plus, 
  Minus, 
  SlidersHorizontal, 
  Heart, 
  Check, 
  Instagram, 
  Send,
  Star
} from "lucide-react";
import { VELOURA_PRODUCTS } from "../../data";
import { Product, CartItem } from "../../types";

interface DemoProps {
  onBackToPortfolio: () => void;
  onViewCaseStudy: () => void;
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  addToCart: (product: Product, size?: string, color?: string) => void;
  removeFromCart: (productId: string, size?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string) => void;
}

export default function VelouraDemo({ 
  onBackToPortfolio, 
  onViewCaseStudy, 
  cart, 
  setCart, 
  addToCart, 
  removeFromCart, 
  updateQuantity 
}: DemoProps) {
  // Navigation tabs: 'home' | 'shop' | 'collection' | 'about' | 'contact' | 'product-detail'
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Product Page States
  const [selectedSize, setSelectedSize] = useState<string>("S");
  const [selectedColor, setSelectedColor] = useState<string>("Onyx");
  const [addedAnimation, setAddedAnimation] = useState<boolean>(false);

  // Cart Open State
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  
  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);
  
  // Contact Form State
  const [contactName, setContactName] = useState<string>("");
  const [contactEmail, setContactEmail] = useState<string>("");
  const [contactMsg, setContactMsg] = useState<string>("");
  const [contactSuccess, setContactSuccess] = useState<boolean>(false);

  // Wishlist State
  const [wishlist, setWishlist] = useState<string[]>([]);
  
  const toggleWishlist = (id: string) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(wId => wId !== id) : [...prev, id]
    );
  };

  const categories = ["All", "Outerwear", "Dresses", "Knitwear", "Trousers"];

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize("S");
    setSelectedColor("Onyx");
    setActiveTab("product-detail");
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product, selectedSize, selectedColor);
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      setIsCartOpen(true);
    }, 800);
  };

  const filteredProducts = selectedCategory === "All"
    ? VELOURA_PRODUCTS
    : VELOURA_PRODUCTS.filter(p => p.category === selectedCategory);

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-stone-200 font-sans selection:bg-[#D4AF37]/30 selection:text-[#D4AF37] relative overflow-x-hidden">
      
      {/* Dynamic Shell Banner at the very top */}
      <div className="bg-[#050505]/90 backdrop-blur-md border-b border-white/5 py-3 px-4 md:px-8 flex flex-wrap items-center justify-between gap-4 text-xs z-50 relative">
        <div className="flex items-center gap-2.5">
          <span className="bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 font-mono font-bold tracking-wider px-2.5 py-1 rounded-full text-[9px]">DEMO ACTIVE</span>
          <span className="text-stone-400 font-mono text-[10px]">CLASS 25: LUXURY APPAREL FLAGSHIP</span>
        </div>
        <div className="flex items-center gap-5">
          <button 
            onClick={onViewCaseStudy} 
            className="text-[#D4AF37] hover:text-[#D4AF37]/80 font-mono text-[10px] uppercase tracking-wider transition cursor-pointer flex items-center gap-1"
          >
            Read Case Study
          </button>
          <button 
            onClick={onBackToPortfolio} 
            className="bg-white/5 border border-white/10 text-stone-300 hover:bg-white/10 hover:text-white px-3 py-1.5 rounded-md font-mono text-[10px] uppercase tracking-wider transition cursor-pointer"
          >
            ← Back to Portfolio
          </button>
        </div>
      </div>

      {/* Brand Navigation */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/85 backdrop-blur-md border-b border-stone-900 px-4 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab("home")}>
          <span className="font-serif text-2xl tracking-widest text-[#D4AF37]">VELOURA</span>
          <span className="text-[9px] border border-stone-700 px-1 py-0.5 tracking-wider rounded font-mono text-stone-400">CLASS 25</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase">
          <button 
            onClick={() => { setActiveTab("home"); setSelectedProduct(null); }} 
            className={`transition hover:text-[#D4AF37] ${activeTab === "home" ? "text-[#D4AF37] border-b border-[#D4AF37] pb-1" : "text-stone-400"}`}
          >
            Home
          </button>
          <button 
            onClick={() => { setActiveTab("shop"); setSelectedProduct(null); }} 
            className={`transition hover:text-[#D4AF37] ${activeTab === "shop" ? "text-[#D4AF37] border-b border-[#D4AF37] pb-1" : "text-stone-400"}`}
          >
            Shop
          </button>
          <button 
            onClick={() => { setActiveTab("collection"); setSelectedProduct(null); }} 
            className={`transition hover:text-[#D4AF37] ${activeTab === "collection" ? "text-[#D4AF37] border-b border-[#D4AF37] pb-1" : "text-stone-400"}`}
          >
            The Lookbook
          </button>
          <button 
            onClick={() => { setActiveTab("about"); setSelectedProduct(null); }} 
            className={`transition hover:text-[#D4AF37] ${activeTab === "about" ? "text-[#D4AF37] border-b border-[#D4AF37] pb-1" : "text-stone-400"}`}
          >
            Our Story
          </button>
          <button 
            onClick={() => { setActiveTab("contact"); setSelectedProduct(null); }} 
            className={`transition hover:text-[#D4AF37] ${activeTab === "contact" ? "text-[#D4AF37] border-b border-[#D4AF37] pb-1" : "text-stone-400"}`}
          >
            Contact
          </button>
        </nav>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-stone-300 hover:text-[#D4AF37] transition"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cart.reduce((s, c) => s + c.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* MOBILE NAV BAR */}
      <div className="md:hidden bg-[#0F0F0F] border-b border-stone-900 py-3 px-4 flex justify-around text-[10px] uppercase tracking-widest text-stone-400">
        <button onClick={() => { setActiveTab("home"); setSelectedProduct(null); }} className={activeTab === "home" ? "text-[#D4AF37] font-semibold" : ""}>Home</button>
        <button onClick={() => { setActiveTab("shop"); setSelectedProduct(null); }} className={activeTab === "shop" ? "text-[#D4AF37] font-semibold" : ""}>Shop</button>
        <button onClick={() => { setActiveTab("collection"); setSelectedProduct(null); }} className={activeTab === "collection" ? "text-[#D4AF37] font-semibold" : ""}>Lookbook</button>
        <button onClick={() => { setActiveTab("about"); setSelectedProduct(null); }} className={activeTab === "about" ? "text-[#D4AF37] font-semibold" : ""}>Story</button>
        <button onClick={() => { setActiveTab("contact"); setSelectedProduct(null); }} className={activeTab === "contact" ? "text-[#D4AF37] font-semibold" : ""}>Contact</button>
      </div>

      {/* CORE PAGES ROUTER */}

      {/* TAB 1: HOME */}
      {activeTab === "home" && (
        <div>
          {/* Hero Section */}
          <section className="relative h-[85vh] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.95) 100%), url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600')" }}>
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
              <span className="text-[#D4AF37] text-xs font-mono uppercase tracking-[0.3em] block mb-4 animate-fade-in">AUTUMN / WINTER COLLECTION 2026</span>
              <h1 className="font-serif text-5xl md:text-8xl text-white tracking-tight leading-none mb-6">
                Sartorial <br/>
                <span className="italic text-[#D4AF37]">Symmetry</span>
              </h1>
              <p className="text-stone-400 text-sm md:text-base max-w-lg mx-auto font-light mb-8">
                Designed to flow. Tailored in rare Italian silks, alpacas, and fine cashmere. Luxury garments built to transcend.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button 
                  onClick={() => setActiveTab("shop")}
                  className="bg-[#D4AF37] text-black font-semibold text-xs tracking-widest uppercase px-8 py-4 hover:bg-white transition"
                >
                  Explore Collection
                </button>
                <button 
                  onClick={() => setActiveTab("collection")}
                  className="border border-stone-600 hover:border-white text-white font-semibold text-xs tracking-widest uppercase px-8 py-4 transition"
                >
                  View Lookbook
                </button>
              </div>
            </div>
            <div className="absolute bottom-10 left-10 hidden lg:block text-left">
              <span className="font-serif text-[#D4AF37] text-xl block">01 / 05</span>
              <span className="text-xs text-stone-500 tracking-wider">PRESTIGE PROTOTYPE</span>
            </div>
          </section>

          {/* Featured Showcase */}
          <section className="py-24 px-4 md:px-12 bg-[#0E0E0E]">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                <div>
                  <span className="text-[#D4AF37] text-xs font-mono tracking-widest uppercase">THE ATELIER CAPSULE</span>
                  <h2 className="font-serif text-3xl md:text-5xl text-white mt-2">Sculpted Silhouettes</h2>
                </div>
                <button 
                  onClick={() => setActiveTab("shop")}
                  className="text-stone-400 hover:text-[#D4AF37] text-xs uppercase tracking-widest font-mono flex items-center gap-1 mt-4 md:mt-0"
                >
                  Shop Entire Range <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {VELOURA_PRODUCTS.slice(0, 3).map((product) => (
                  <div 
                    key={product.id} 
                    className="group bg-[#0A0A0A] border border-stone-900 overflow-hidden relative cursor-pointer"
                    onClick={() => handleProductClick(product)}
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-stone-950 relative">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                        className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-2 rounded-full hover:text-[#D4AF37] text-stone-400 transition"
                      >
                        <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? "fill-[#D4AF37] text-[#D4AF37]" : ""}`} />
                      </button>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <span className="bg-[#D4AF37]/25 text-[#D4AF37] border border-[#D4AF37]/50 text-[9px] uppercase px-2 py-0.5 tracking-wider font-mono">
                          {product.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-lg text-white mb-1 group-hover:text-[#D4AF37] transition">{product.name}</h3>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-stone-400 font-mono text-sm">${product.price}</span>
                        <span className="text-xs text-stone-500 font-light tracking-wide">Class 25 Registered</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Brand Philosophy Video Overlay placeholder */}
          <section className="py-24 px-4 md:px-12 bg-[#0A0A0A] border-t border-stone-900">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-video lg:aspect-[4/5] bg-stone-900 overflow-hidden border border-stone-800">
                <img 
                  src="https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?q=80&w=800" 
                  alt="Craftsmanship" 
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <span className="text-[#D4AF37] text-[10px] font-mono tracking-widest block mb-1">DESIGN CODE ATELIER</span>
                  <p className="font-serif text-xl italic text-white">"Every millimeter carefully structured, every thread responsibly placed."</p>
                </div>
              </div>
              <div>
                <span className="text-[#D4AF37] text-xs font-mono uppercase tracking-widest">DESIGN INTEGRITY</span>
                <h2 className="font-serif text-3xl md:text-5xl text-white mt-3 mb-6 leading-tight">
                  Premium Standards <br/>for Modern Ateliers
                </h2>
                <p className="text-stone-400 font-light leading-relaxed mb-6">
                  In a digital world oversaturated with template shops and disposable clothing, Vesper stands as a beacon of artisanal luxury. Our designs represent original creative expression made for discerning tastemakers.
                </p>
                <div className="space-y-4 border-l border-stone-800 pl-6 my-8">
                  <div>
                    <h4 className="text-white text-sm font-semibold tracking-wide">100% Traceable Italian Fabrics</h4>
                    <p className="text-stone-500 text-xs">Sourced directly from historical family looms in Biella and Prato.</p>
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-semibold tracking-wide">Asymmetric Pattern Work</h4>
                    <p className="text-stone-500 text-xs">Individually drafted patterns to drape dynamically with body motion.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab("about")}
                  className="bg-transparent hover:bg-white hover:text-black border border-stone-700 hover:border-white text-white text-xs uppercase tracking-widest font-semibold px-6 py-3.5 transition"
                >
                  Our Heritage Story
                </button>
              </div>
            </div>
          </section>

          {/* Instagram Look Showcase */}
          <section className="py-20 bg-[#0E0E0E] border-t border-stone-900">
            <div className="text-center mb-12">
              <Instagram className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
              <h3 className="font-serif text-2xl text-white">#VesperAtelier</h3>
              <p className="text-stone-500 text-xs tracking-wider">CURATED VISUAL FEED</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-1 px-1">
              <div className="aspect-square bg-stone-900 overflow-hidden"><img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=300" alt="Insta" className="w-full h-full object-cover hover:scale-105 transition duration-500" /></div>
              <div className="aspect-square bg-stone-900 overflow-hidden"><img src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=300" alt="Insta" className="w-full h-full object-cover hover:scale-105 transition duration-500" /></div>
              <div className="aspect-square bg-stone-900 overflow-hidden"><img src="https://images.unsplash.com/photo-1574164904299-3a102b110380?q=80&w=300" alt="Insta" className="w-full h-full object-cover hover:scale-105 transition duration-500" /></div>
              <div className="aspect-square bg-stone-900 overflow-hidden"><img src="https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?q=80&w=300" alt="Insta" className="w-full h-full object-cover hover:scale-105 transition duration-500" /></div>
              <div className="aspect-square bg-stone-900 overflow-hidden"><img src="https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?q=80&w=300" alt="Insta" className="w-full h-full object-cover hover:scale-105 transition duration-500" /></div>
            </div>
          </section>

          {/* Elegant Newsletter */}
          <section className="py-24 px-4 bg-[#0A0A0A] border-t border-stone-900 text-center">
            <div className="max-w-md mx-auto">
              <span className="text-[#D4AF37] text-xs font-mono tracking-widest uppercase block mb-3">EXCLUSIVITY ACCREDITED</span>
              <h3 className="font-serif text-3xl text-white mb-4">Join the Inner Circle</h3>
              <p className="text-stone-400 text-xs font-light mb-8">
                Receive private access to new luxury capsules, private lookbooks, and exclusive studio invitations before public launch.
              </p>
              {newsletterSubscribed ? (
                <div className="bg-stone-900 border border-[#D4AF37]/30 p-6 text-center">
                  <Check className="w-8 h-8 text-[#D4AF37] mx-auto mb-2" />
                  <span className="text-sm font-semibold text-white block">Invitation Dispatched</span>
                  <p className="text-stone-400 text-xs mt-1">Check your inbox for exclusive collections access protocols.</p>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => { e.preventDefault(); if (newsletterEmail) setNewsletterSubscribed(true); }}
                  className="flex border-b border-stone-700 pb-2"
                >
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                    className="bg-transparent text-stone-100 placeholder-stone-600 focus:outline-none text-xs flex-grow py-2 text-center"
                  />
                  <button type="submit" className="text-stone-300 hover:text-[#D4AF37] transition">
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: SHOP */}
      {activeTab === "shop" && (
        <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase">E-COMMERCE IMMERSIVE</span>
            <h1 className="font-serif text-4xl md:text-6xl text-white mt-2">Atelier Flagship Store</h1>
            <p className="text-stone-400 text-xs mt-3 max-w-md mx-auto font-light">
              Refined filtering and sorting for luxury collections. Fully functional add to bag mechanisms.
            </p>
          </div>

          {/* Filtering controls */}
          <div className="flex flex-col md:flex-row items-center justify-between border-y border-stone-900 py-6 mb-12 gap-6">
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <SlidersHorizontal className="w-4 h-4 text-[#D4AF37] mr-2" />
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 text-xs uppercase tracking-widest transition rounded-sm ${selectedCategory === cat ? "bg-[#D4AF37] text-black font-semibold" : "text-stone-400 hover:text-white bg-stone-950 border border-stone-900"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="text-xs text-stone-500 font-mono">
              Showing {filteredProducts.length} Artisan Products
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                onClick={() => handleProductClick(product)}
                className="group cursor-pointer border border-stone-900 bg-[#0E0E0E] hover:border-stone-700 transition duration-300 relative"
              >
                <div className="aspect-[3/4] bg-stone-950 overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                    className="absolute top-4 right-4 bg-black/60 p-2 rounded-full hover:text-[#D4AF37] text-stone-400 transition"
                  >
                    <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? "fill-[#D4AF37] text-[#D4AF37]" : ""}`} />
                  </button>
                </div>
                <div className="p-6">
                  <span className="text-[10px] text-[#D4AF37] font-mono tracking-widest uppercase block mb-1">
                    {product.category}
                  </span>
                  <h3 className="font-serif text-lg text-white mb-2 group-hover:text-[#D4AF37] transition">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-white font-mono font-medium">${product.price}</span>
                    <span className="text-stone-500 text-[10px] uppercase font-mono tracking-wider">Pure Atelier</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: THE LOOKBOOK */}
      {activeTab === "collection" && (
        <section className="py-16">
          <div className="max-w-4xl mx-auto text-center px-4 mb-16">
            <span className="text-[#D4AF37] text-xs font-mono tracking-widest uppercase block">AUTUMN WINTER CAPSULE</span>
            <h1 className="font-serif text-4xl md:text-7xl text-white mt-2 mb-4">Symmetry in Motion</h1>
            <p className="text-stone-400 font-light text-sm max-w-lg mx-auto">
              A physical dialogue between fabric, drape, and lighting. Captured in Paris, September 2026.
            </p>
          </div>

          <div className="space-y-32">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto px-4">
              <div className="aspect-[4/5] bg-stone-900 overflow-hidden border border-stone-800">
                <img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800" alt="Look 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="md:pl-12">
                <span className="text-[#D4AF37] text-xs font-mono">LOOK 01 — THE COAT</span>
                <h3 className="font-serif text-2xl md:text-4xl text-white mt-2 mb-4">Drape Silhouette</h3>
                <p className="text-stone-400 font-light mb-6">
                  Engineered with an exaggerated double-collar to hold structured shape while preserving the dramatic flow of cashmere-blend wool. Hand stitched borders.
                </p>
                <button onClick={() => { handleProductClick(VELOURA_PRODUCTS[0]); }} className="text-[#D4AF37] text-xs tracking-widest uppercase border-b border-[#D4AF37] pb-1 font-mono hover:text-white hover:border-white transition">
                  Acquire Garment
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto px-4 md:flex-row-reverse">
              <div className="md:order-2 aspect-[4/5] bg-stone-900 overflow-hidden border border-stone-800">
                <img src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800" alt="Look 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="md:pr-12 md:order-1 text-right">
                <span className="text-[#D4AF37] text-xs font-mono">LOOK 02 — THE SILK</span>
                <h3 className="font-serif text-2xl md:text-4xl text-white mt-2 mb-4">Liquid Mulberry</h3>
                <p className="text-stone-400 font-light mb-6">
                  Molded on the bias to follow physical curves dynamically, our sandwashed Mulberry silk flows like water under dim amber restaurant lights.
                </p>
                <button onClick={() => { handleProductClick(VELOURA_PRODUCTS[1]); }} className="text-[#D4AF37] text-xs tracking-widest uppercase border-b border-[#D4AF37] pb-1 font-mono hover:text-white hover:border-white transition inline-block">
                  Acquire Garment
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: OUR STORY */}
      {activeTab === "about" && (
        <section className="py-20 px-4 md:px-12 max-w-4xl mx-auto font-light text-stone-300">
          <div className="text-center mb-16">
            <span className="text-[#D4AF37] text-xs font-mono uppercase tracking-widest">ABOUT VESPER</span>
            <h1 className="font-serif text-4xl md:text-6xl text-white mt-2">Historical Heritage</h1>
          </div>
          <div className="space-y-8 leading-relaxed text-sm">
            <p>
              Born from a pursuit of sartorial perfection, Vesper Atelier crafts garments that balance mathematical structure and fluid biological motion. We operate with a dedicated registry of original design blueprints.
            </p>
            <p className="font-serif italic text-[#D4AF37] text-lg pl-6 border-l border-[#D4AF37]/40">
              "We do not build for single seasons; we structure items to survive generations. Our textiles are sourced from historic mills in Italy where loom techniques have been protected for centuries."
            </p>
            <p>
              Every garment undergoes over 40 hours of artisanal drafting and hand sewing in our Milan workshops. By marrying old-world craftsmanship with high-end modern digital ecommerce presentation, Kaizen Design Studio built an online experience worthy of the Vesper name.
            </p>
            <div className="grid grid-cols-3 gap-8 text-center pt-12 border-t border-stone-900 mt-12">
              <div>
                <span className="block text-xl md:text-3xl font-serif text-[#D4AF37]">Milan</span>
                <span className="text-[10px] text-stone-500 uppercase tracking-wider">Workshop Origin</span>
              </div>
              <div>
                <span className="block text-xl md:text-3xl font-serif text-[#D4AF37]">Class 25</span>
                <span className="text-[10px] text-stone-500 uppercase tracking-wider">Design Archive</span>
              </div>
              <div>
                <span className="block text-xl md:text-3xl font-serif text-[#D4AF37]">100%</span>
                <span className="text-[10px] text-stone-500 uppercase tracking-wider">Traceable Cashmere</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 5: CONTACT */}
      {activeTab === "contact" && (
        <section className="py-16 px-4 md:px-12 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#D4AF37] text-xs font-mono uppercase tracking-widest">ENQUIRIES & ADVISORY</span>
            <h1 className="font-serif text-4xl text-white mt-2">Reach the Atelier</h1>
            <p className="text-stone-400 text-xs mt-2">Private clients, wholesale inquiries, or general support requests.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-serif text-2xl text-[#D4AF37] mb-6">Contact Details</h3>
              <ul className="space-y-4 text-xs font-mono text-stone-400">
                <li>
                  <span className="text-stone-600 block">HEADQUARTERS</span>
                  Via della Spiga, 22, Milan, Italy
                </li>
                <li>
                  <span className="text-stone-600 block">DIGITAL PORTAL SUPPORT</span>
                  vesper@kaizen-agency.demo
                </li>
                <li>
                  <span className="text-stone-600 block">ATELIER DIRECT</span>
                  Class 25 Registered Agent: #492-A
                </li>
              </ul>
            </div>

            <div className="bg-[#0E0E0E] p-8 border border-stone-900">
              {contactSuccess ? (
                <div className="text-center py-8">
                  <Check className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
                  <h4 className="font-serif text-xl text-white">Transmission Received</h4>
                  <p className="text-stone-400 text-xs mt-2">Our concierge will review your inquiry and follow up within 12 hours.</p>
                  <button 
                    onClick={() => { setContactSuccess(false); setContactName(""); setContactEmail(""); setContactMsg(""); }}
                    className="mt-6 text-xs text-[#D4AF37] underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => { e.preventDefault(); if (contactName && contactEmail) setContactSuccess(true); }}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-500 uppercase mb-2">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 text-stone-100 text-xs px-4 py-3 focus:outline-none focus:border-[#D4AF37]" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-500 uppercase mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 text-stone-100 text-xs px-4 py-3 focus:outline-none focus:border-[#D4AF37]" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-500 uppercase mb-2">Message</label>
                    <textarea 
                      rows={4}
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 text-stone-100 text-xs p-4 focus:outline-none focus:border-[#D4AF37]"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-[#D4AF37] hover:bg-white text-black font-semibold text-xs tracking-widest uppercase py-4 transition"
                  >
                    Send Transmission
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      )}

      {/* PRODUCT DETAIL VIEW */}
      {activeTab === "product-detail" && selectedProduct && (
        <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
          <button 
            onClick={() => setActiveTab("shop")}
            className="text-stone-400 hover:text-white text-xs uppercase tracking-widest font-mono flex items-center gap-2 mb-12"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Shop
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Gallery Left */}
            <div className="aspect-[3/4] bg-stone-950 overflow-hidden border border-stone-900 relative">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name} 
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 bg-black/70 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-mono uppercase tracking-widest px-3 py-1">
                Authentic Class 25
              </span>
            </div>

            {/* Config details right */}
            <div>
              <span className="text-[#D4AF37] text-xs font-mono tracking-widest uppercase block mb-1">
                {selectedProduct.category} — VELOURA PREMIUM
              </span>
              <h1 className="font-serif text-3xl md:text-5xl text-white mb-4">
                {selectedProduct.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl font-mono text-[#D4AF37]">${selectedProduct.price}</span>
                <span className="text-stone-600">|</span>
                <div className="flex items-center gap-1 text-[#D4AF37]">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-xs font-mono text-stone-300">{selectedProduct.rating} / 5.0</span>
                </div>
              </div>

              <p className="text-stone-400 text-sm font-light leading-relaxed mb-8">
                {selectedProduct.description}
              </p>

              {/* Size Selector */}
              <div className="mb-6">
                <span className="block text-[10px] uppercase font-mono tracking-widest text-stone-500 mb-3">SELECT SIZE</span>
                <div className="flex gap-3">
                  {["XS", "S", "M", "L", "XL"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-sm text-xs font-mono tracking-widest border transition ${selectedSize === size ? "bg-white text-black border-white font-bold" : "border-stone-800 text-stone-400 hover:border-stone-600 bg-stone-950"}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selector */}
              <div className="mb-8">
                <span className="block text-[10px] uppercase font-mono tracking-widest text-stone-500 mb-3">SELECT COLOR</span>
                <div className="flex gap-3">
                  {["Onyx", "Ivory", "Sartorial Gold"].map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-xs font-mono border transition ${selectedColor === color ? "border-[#D4AF37] text-[#D4AF37]" : "border-stone-800 text-stone-400 hover:border-stone-600 bg-stone-950"}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart button with feedback */}
              <button 
                onClick={() => handleAddToCart(selectedProduct)}
                disabled={addedAnimation}
                className={`w-full py-4 tracking-widest uppercase font-semibold text-xs transition-all flex items-center justify-center gap-2 ${addedAnimation ? "bg-stone-800 text-[#D4AF37] scale-[0.98]" : "bg-[#D4AF37] text-black hover:bg-white"}`}
              >
                {addedAnimation ? (
                  <>
                    <Check className="w-4 h-4 animate-bounce" /> Dispatching to Bag...
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add To Shopping Bag — ${selectedProduct.price}
                  </>
                )}
              </button>

              {/* Details specifications tabs */}
              <div className="mt-12 pt-8 border-t border-stone-900 space-y-4 text-xs">
                <h4 className="text-white font-serif uppercase tracking-widest">Garment Specifications</h4>
                <ul className="list-disc list-inside space-y-2 text-stone-400 font-light">
                  {selectedProduct.details?.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="bg-black py-16 px-4 md:px-12 border-t border-stone-900 text-stone-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <span className="font-serif text-lg tracking-widest text-[#D4AF37]">VESPER</span>
            <p className="text-xs text-stone-600 mt-4 max-w-sm font-light">
              This interactive ecommerce application is a prestige conceptual design constructed by Kaizen Design Studio to showcase peak luxury fashion e-commerce architectures.
            </p>
          </div>
          <div>
            <h4 className="text-stone-300 text-xs tracking-widest uppercase font-mono mb-4">NAVIGATOR</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setActiveTab("home")} className="hover:text-white transition">Home</button></li>
              <li><button onClick={() => setActiveTab("shop")} className="hover:text-white transition">Shop Collections</button></li>
              <li><button onClick={() => setActiveTab("collection")} className="hover:text-white transition">The Lookbook</button></li>
              <li><button onClick={() => setActiveTab("about")} className="hover:text-white transition">Heritage Story</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-stone-300 text-xs tracking-widest uppercase font-mono mb-4">RESOURCES</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={onViewCaseStudy} className="hover:text-white transition text-[#D4AF37]">View Case Study</button></li>
              <li><button onClick={onBackToPortfolio} className="hover:text-white transition">Return to Portfolio</button></li>
              <li className="text-[10px] text-stone-700">COLLECTION: High Fashion Outerwear</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-stone-900 mt-12 pt-8 text-center text-[10px] text-stone-700">
          © 2026 VESPER ATELIER. BUILT BY KAIZEN DESIGN STUDIO. ALL DEMO ACTIONS COMMITTED SECURELY.
        </div>
      </footer>

      {/* CART DRAWER BACKDROP */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-md bg-[#0D0D0D] border-l border-stone-800 h-full flex flex-col p-6 animate-slide-left relative">
            
            <div className="flex items-center justify-between border-b border-stone-900 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-serif text-lg text-white">Your Shopping Bag</h3>
                <span className="text-xs text-stone-500">({cart.length})</span>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-stone-400 hover:text-white p-2"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto space-y-4 pr-2">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-stone-500">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-4 stroke-[1] text-stone-700" />
                  <p className="text-sm">Your atelier bag is empty.</p>
                  <button 
                    onClick={() => { setIsCartOpen(false); setActiveTab("shop"); }}
                    className="mt-4 text-xs text-[#D4AF37] underline tracking-widest uppercase font-mono"
                  >
                    View Collections
                  </button>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={`${item.product.id}-${item.selectedSize}`} className="flex gap-4 bg-stone-950 p-4 border border-stone-900">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      className="w-16 h-20 object-cover bg-stone-900 border border-stone-800"
                    />
                    <div className="flex-grow">
                      <h4 className="text-xs text-white font-serif">{item.product.name}</h4>
                      <p className="text-[10px] text-[#D4AF37] font-mono mt-0.5">
                        Size: {item.selectedSize || "S"} | Color: {item.selectedColor || "Onyx"}
                      </p>
                      
                      <div className="flex items-center gap-3 mt-3">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedSize)}
                          className="p-1 bg-stone-900 hover:bg-stone-800 text-stone-400"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono text-white">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedSize)}
                          className="p-1 bg-stone-900 hover:bg-stone-800 text-stone-400"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right flex flex-col justify-between">
                      <span className="text-xs font-mono text-white">${item.product.price * item.quantity}</span>
                      <button 
                        onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                        className="text-[10px] text-red-500 hover:underline font-mono"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Total Calc Section */}
            {cart.length > 0 && (
              <div className="border-t border-stone-900 pt-6 mt-6 space-y-4">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-stone-500">Vesper Subtotal</span>
                  <span className="text-white">${cartTotal}</span>
                </div>
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-stone-500">Vesper Courier Service</span>
                  <span className="text-[#D4AF37] uppercase">Complimentary</span>
                </div>
                <div className="flex justify-between text-sm font-mono border-t border-stone-900 pt-3 text-white">
                  <span>Grand Total</span>
                  <span className="text-[#D4AF37] font-semibold">${cartTotal}</span>
                </div>

                <button 
                  onClick={() => alert("Checkout Simulator: Secure transaction simulated for Vesper Atelier collections. Real orders are blocked.")}
                  className="w-full bg-[#D4AF37] hover:bg-white text-black text-xs font-semibold uppercase tracking-widest py-4 transition"
                >
                  Proceed to Private Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
