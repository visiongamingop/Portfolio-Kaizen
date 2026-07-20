import React, { useState } from "react";
import { 
  ShoppingBag, 
  ChevronRight, 
  ArrowLeft, 
  X, 
  Plus, 
  Minus, 
  Check, 
  Star, 
  Sparkles, 
  ShieldAlert, 
  Award,
  Heart
} from "lucide-react";
import { JEWELRY_PRODUCTS } from "../../data";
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

export default function AurumAtelierDemo({ 
  onBackToPortfolio, 
  onViewCaseStudy, 
  cart, 
  setCart, 
  addToCart, 
  removeFromCart, 
  updateQuantity 
}: DemoProps) {
  // Navigation tabs: 'home' | 'collections' | 'wishlist' | 'gallery' | 'contact' | 'product' | 'cart'
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Live Engraving text state
  const [engravingText, setEngravingText] = useState<string>("");
  
  // Wishlist item IDs
  const [wishlist, setWishlist] = useState<string[]>([]);

  // GIA Authenticator toggle checklist
  const [isGiaCertified, setIsGiaCertified] = useState<boolean>(true);

  // Contact form state
  const [contactSuccess, setContactSuccess] = useState<boolean>(false);

  // Cart open drawer
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const toggleWishlist = (id: string) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(wId => wId !== id) : [...prev, id]
    );
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setActiveTab("product");
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#EADDC3] font-sans selection:bg-[#F5C75D]/30 selection:text-[#F5C75D] relative overflow-x-hidden">
      
      {/* Shell header */}
      <div className="bg-[#050505]/90 backdrop-blur-md border-b border-white/5 py-3 px-4 md:px-8 flex flex-wrap items-center justify-between gap-4 text-xs z-50 relative text-stone-300">
        <div className="flex items-center gap-2.5">
          <span className="bg-[#F5C75D]/10 text-[#F5C75D] border border-[#F5C75D]/20 font-mono font-bold tracking-wider px-2.5 py-1 rounded-full text-[9px]">DEMO ACTIVE</span>
          <span className="text-stone-400 font-mono text-[10px]">CLASS 14: LUXURY FINE JEWELRY STORE</span>
        </div>
        <div className="flex items-center gap-5">
          <button onClick={onViewCaseStudy} className="text-[#F5C75D] hover:text-[#F5C75D]/80 font-mono text-[10px] uppercase tracking-wider transition cursor-pointer">
            Read Case Study
          </button>
          <button onClick={onBackToPortfolio} className="bg-white/5 border border-white/10 text-stone-300 hover:bg-white/10 hover:text-white px-3 py-1.5 rounded-md font-mono text-[10px] uppercase tracking-wider transition cursor-pointer">
            ← Back to Portfolio
          </button>
        </div>
      </div>

      {/* Brand Header */}
      <header className="sticky top-0 z-40 bg-[#080808]/90 backdrop-blur-md border-b border-stone-900 px-4 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setActiveTab("home"); setSelectedProduct(null); }}>
          <span className="font-serif text-xl tracking-[0.2em] text-[#F5C75D] font-medium">HELIOS ATELIER</span>
          <span className="text-[9px] border border-stone-800 px-1 py-0.5 tracking-wider rounded font-mono text-stone-500">CLASS 14</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase">
          <button onClick={() => { setActiveTab("home"); setSelectedProduct(null); }} className={`transition hover:text-[#F5C75D] ${activeTab === "home" ? "text-[#F5C75D]" : "text-stone-400"}`}>The Maison</button>
          <button onClick={() => { setActiveTab("collections"); setSelectedProduct(null); }} className={`transition hover:text-[#F5C75D] ${activeTab === "collections" ? "text-[#F5C75D]" : "text-stone-400"}`}>Collections</button>
          <button onClick={() => { setActiveTab("wishlist"); setSelectedProduct(null); }} className={`transition hover:text-[#F5C75D] ${activeTab === "wishlist" ? "text-[#F5C75D]" : "text-stone-400"}`}>My Vault ({wishlist.length})</button>
          <button onClick={() => { setActiveTab("gallery"); setSelectedProduct(null); }} className={`transition hover:text-[#F5C75D] ${activeTab === "gallery" ? "text-[#F5C75D]" : "text-stone-400"}`}>The Gallery</button>
          <button onClick={() => { setActiveTab("contact"); setSelectedProduct(null); }} className={`transition hover:text-[#F5C75D] ${activeTab === "contact" ? "text-[#F5C75D]" : "text-stone-400"}`}>Contact</button>
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsCartOpen(true)} 
            className="relative p-2 text-stone-300 hover:text-[#F5C75D] transition"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#F5C75D] text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cart.reduce((s, c) => s + c.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* MOBILE HEADER */}
      <div className="md:hidden bg-[#0A0A0A] border-b border-stone-900 py-3 px-4 flex justify-around text-[10px] uppercase tracking-widest text-stone-400">
        <button onClick={() => { setActiveTab("home"); setSelectedProduct(null); }} className={activeTab === "home" ? "text-[#F5C75D]" : ""}>Maison</button>
        <button onClick={() => { setActiveTab("collections"); setSelectedProduct(null); }} className={activeTab === "collections" ? "text-[#F5C75D]" : ""}>Collections</button>
        <button onClick={() => { setActiveTab("wishlist"); setSelectedProduct(null); }} className={activeTab === "wishlist" ? "text-[#F5C75D]" : ""}>Vault ({wishlist.length})</button>
        <button onClick={() => { setActiveTab("gallery"); setSelectedProduct(null); }} className={activeTab === "gallery" ? "text-[#F5C75D]" : ""}>Gallery</button>
      </div>

      {/* TAB 1: MAISON HOME */}
      {activeTab === "home" && (
        <div>
          {/* Black Gold Prestige Hero */}
          <section className="relative h-[85vh] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "linear-gradient(to bottom, rgba(8,8,8,0.4) 0%, rgba(8,8,8,0.98) 100%), url('https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1600')" }}>
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
              <span className="text-[#F5C75D] text-xs font-mono uppercase tracking-[0.3em] block mb-4">SOLID 18K GOLD & PRECIOUS STONES</span>
              <h1 className="font-serif text-5xl md:text-8xl text-white tracking-widest leading-none">
                Sculptural <br/>
                <span className="italic text-[#F5C75D] font-light">Elegance</span>
              </h1>
              <p className="text-stone-400 text-xs md:text-sm max-w-md mx-auto font-light leading-relaxed">
                Prestige fine jewelry pieces cast manually in solid 18-karat recycled gold and certified conflict-free diamonds. Crafted to survive generations.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                <button onClick={() => setActiveTab("collections")} className="bg-[#F5C75D] text-black font-semibold text-xs tracking-widest uppercase px-8 py-4 hover:bg-white transition">
                  Explore Collections
                </button>
                <button onClick={() => handleProductClick(JEWELRY_PRODUCTS[0])} className="border border-stone-700 hover:border-white text-white font-semibold text-xs tracking-widest uppercase px-8 py-4 transition">
                  View Signature Choker
                </button>
              </div>
            </div>
          </section>

          {/* Interactive Live Engraving Visualizer */}
          <section className="py-24 px-4 bg-[#0F0F0F] border-y border-stone-900">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <Sparkles className="w-8 h-8 text-[#F5C75D] mx-auto mb-2 animate-pulse" />
                <span className="text-[#F5C75D] text-xs font-mono uppercase tracking-widest">PERSONALIZATION ATELIER</span>
                <h2 className="font-serif text-3xl text-white mt-1">Virtual Pendant Engraving</h2>
                <p className="text-stone-400 text-xs mt-2">Type below to preview how your initials are hand-engraved onto the mirror gold surface.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-[#080808] p-8 border border-stone-800 rounded">
                <div className="space-y-6 flex flex-col justify-center">
                  <div>
                    <label className="block text-[10px] tracking-wider uppercase text-stone-500 mb-2 font-mono">ENTER ENGRAVING INITIALS (MAX 5 CHARS)</label>
                    <input 
                      type="text" 
                      maxLength={5}
                      value={engravingText}
                      onChange={(e) => setEngravingText(e.target.value.toUpperCase())}
                      placeholder="M.K."
                      className="w-full bg-[#121212] border border-stone-800 text-[#F5C75D] text-sm font-serif p-3 tracking-widest focus:outline-none focus:border-[#F5C75D]"
                    />
                  </div>
                  <p className="text-[11px] text-stone-500 font-light font-sans">
                    Every letter is engraved with a high-precision diamond tip chisel at our Parisian workshops to match absolute calligraphy specifications.
                  </p>
                </div>

                {/* Simulated Gold Pendant Visual Representation */}
                <div className="flex justify-center items-center">
                  <div className="relative w-44 h-44 rounded-full bg-gradient-to-tr from-[#B28B36] via-[#F5C75D] to-[#FFF4D0] shadow-2xl flex items-center justify-center border-4 border-[#8C6D23]">
                    {/* Ring Hook */}
                    <div className="absolute -top-4 w-8 h-8 rounded-full border-4 border-[#8C6D23] bg-[#080808]"></div>
                    {/* Glowing reflective moving light */}
                    <div className="absolute inset-2 bg-gradient-to-tr from-transparent via-[#FFF4D0]/40 to-transparent blur-sm rounded-full pointer-events-none animate-pulse"></div>
                    
                    {/* Engraved Text on Pendant */}
                    <span className="font-serif text-xl tracking-widest text-[#4A3912] font-semibold drop-shadow select-none">
                      {engravingText || "HELIOS"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Jewelry Collections masonry showcase */}
          <section className="py-24 px-4 md:px-12 max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-stone-500 text-xs font-mono uppercase tracking-widest">CURATED VAULT</span>
              <h2 className="font-serif text-3xl md:text-5xl text-white mt-2">The Atelier Catalog</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {JEWELRY_PRODUCTS.map(product => (
                <div 
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="bg-[#0C0C0C] border border-stone-900 hover:border-[#F5C75D] p-6 rounded transition duration-300 cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-square bg-black overflow-hidden mb-6 rounded relative">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                        className="absolute top-4 right-4 bg-black/60 p-2 rounded-full text-stone-400 hover:text-[#F5C75D] transition"
                      >
                        <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? "fill-[#F5C75D] text-[#F5C75D]" : ""}`} />
                      </button>
                    </div>
                    <span className="text-[#F5C75D] font-mono text-[10px] tracking-widest uppercase block mb-1">
                      {product.category}
                    </span>
                    <h3 className="font-serif text-xl text-white mt-1 group-hover:text-[#F5C75D] transition">{product.name}</h3>
                    <p className="text-stone-500 text-xs mt-2 line-clamp-2">{product.description}</p>
                  </div>
                  <div className="flex justify-between items-center mt-6 border-t border-stone-900 pt-4 font-mono text-xs">
                    <span className="text-white font-bold text-sm">${product.price} USD</span>
                    <span className="text-[10px] text-stone-500 uppercase">Prestige Line</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* GIA Specs and gold verification highlights */}
          <section className="py-24 px-4 bg-[#0A0A0A] border-t border-stone-900">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <span className="text-[#F5C75D] text-xs font-mono uppercase tracking-widest block">AUTHENTICITY ASSURED</span>
                <h2 className="font-serif text-3xl md:text-5xl text-white leading-tight">
                  Maison Gold Standards
                </h2>
                <p className="text-stone-400 font-light text-xs md:text-sm leading-relaxed">
                  Every jewelry artifact released from our studio carries official Hallmark stamping of 18-karat metal purity (75% pure gold) alongside individual serial registries.
                </p>
                <div className="space-y-4 pt-4 border-l border-stone-800 pl-6">
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-[#F5C75D]" />
                    <div>
                      <h4 className="text-white text-xs uppercase font-bold tracking-wider">GIA Certification Reports</h4>
                      <p className="text-stone-500 text-[11px]">All solitary diamonds above 0.50 carats are accompanied by GIA grading certificates.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600" />
                    <div>
                      <h4 className="text-white text-xs uppercase font-bold tracking-wider">Recycled 18k Casts</h4>
                      <p className="text-stone-500 text-[11px]">We smelt recycled precious metals only, reducing environmental mining footprint by 95%.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* GIA Authenticator Panel simulation */}
              <div className="bg-[#0C0C0C] border border-stone-800 p-6 rounded text-xs font-mono space-y-4">
                <h3 className="text-white font-serif uppercase tracking-widest text-sm border-b border-stone-900 pb-2">Diamond Authentication Specs</h3>
                <div className="space-y-2 text-stone-300">
                  <div className="flex justify-between"><span>Registry ID:</span><span className="text-stone-500 font-mono">#GIA-492-9599</span></div>
                  <div className="flex justify-between"><span>Carat Weight:</span><span className="text-white font-bold">0.75ct</span></div>
                  <div className="flex justify-between"><span>Clarity Rating:</span><span className="text-white font-bold">VVS2 (Virtually Flawless)</span></div>
                  <div className="flex justify-between"><span>Color Rating:</span><span className="text-white font-bold">E (Colorless Grade)</span></div>
                  <div className="flex justify-between"><span>Cut Precision:</span><span className="text-[#F5C75D] font-bold">Pear Brilliant Cut</span></div>
                </div>
                <div className="bg-black/60 border border-stone-900 p-3 text-[10px] text-stone-500 leading-relaxed font-sans rounded">
                  <strong>Verification Statement:</strong> Authentic diamond metrics synced dynamically with GIA blockchain databases to ensure origin specifications.
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: COLLECTIONS */}
      {activeTab === "collections" && (
        <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl md:text-6xl text-white">Curated Vault</h1>
            <p className="text-stone-400 text-xs mt-3">Examine our high-carat jewelry list. Click on any piece to configure engraving initials.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {JEWELRY_PRODUCTS.map(product => (
              <div 
                key={product.id} 
                onClick={() => handleProductClick(product)}
                className="bg-[#0C0C0C] border border-stone-900 hover:border-[#F5C75D] p-6 rounded transition cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded mb-4" />
                  <span className="text-[#F5C75D] text-[10px] font-mono uppercase">{product.category}</span>
                  <h3 className="font-serif text-xl text-white mt-1 mb-2">{product.name}</h3>
                  <p className="text-stone-400 text-xs leading-relaxed font-light">{product.description}</p>
                </div>
                <div className="flex justify-between items-center border-t border-stone-900 mt-6 pt-4 font-mono text-xs text-[#F5C75D]">
                  <span>${product.price} USD</span>
                  <span className="underline font-semibold">Examine Specs</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: WISHLIST VAULT */}
      {activeTab === "wishlist" && (
        <section className="py-16 px-4 md:px-12 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl text-white">Your Private Vault</h1>
            <p className="text-stone-400 text-xs mt-3">Curated high-ticket pieces saved in your session ledger.</p>
          </div>

          {wishlist.length === 0 ? (
            <div className="text-center py-20 bg-[#0C0C0C] border p-8 rounded shadow-sm text-stone-500">
              <Heart className="w-12 h-12 text-stone-700 mx-auto mb-4" />
              <p>Your private vault is empty.</p>
              <button onClick={() => setActiveTab("collections")} className="mt-4 bg-[#F5C75D] text-black text-xs px-6 py-3 rounded uppercase font-bold">
                Browse Masterpieces
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {wishlist.map(id => {
                const prod = JEWELRY_PRODUCTS.find(p => p.id === id);
                return prod ? (
                  <div key={id} className="bg-[#0C0C0C] border border-stone-900 p-6 rounded flex gap-4">
                    <img src={prod.image} alt={prod.name} className="w-20 h-20 object-cover rounded" />
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="font-serif text-sm text-white">{prod.name}</h4>
                        <span className="text-xs text-[#F5C75D] font-mono">${prod.price}</span>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <button onClick={() => handleProductClick(prod)} className="text-[10px] text-white underline">Configure</button>
                        <button onClick={() => toggleWishlist(id)} className="text-[10px] text-red-500 underline">Remove</button>
                      </div>
                    </div>
                  </div>
                ) : null;
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 4: THE GALLERY */}
      {activeTab === "gallery" && (
        <section className="py-16 max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-[#F5C75D] text-xs font-mono uppercase tracking-widest block">MAISON MEDIA ARCHIVES</span>
            <h1 className="font-serif text-4xl text-white mt-2">Atelier Gallery Showcase</h1>
            <p className="text-stone-400 text-xs mt-3">High-resolution photographic renders capturing light and pure form.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-[4/5] bg-stone-900 rounded overflow-hidden"><img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600" alt="Prestige" className="w-full h-full object-cover hover:scale-105 transition duration-500" /></div>
            <div className="aspect-[4/5] bg-stone-900 rounded overflow-hidden"><img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600" alt="Prestige" className="w-full h-full object-cover hover:scale-105 transition duration-500" /></div>
            <div className="aspect-[4/5] bg-stone-900 rounded overflow-hidden"><img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600" alt="Prestige" className="w-full h-full object-cover hover:scale-105 transition duration-500" /></div>
            <div className="aspect-[4/5] bg-stone-900 rounded overflow-hidden"><img src="https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=600" alt="Prestige" className="w-full h-full object-cover hover:scale-105 transition duration-500" /></div>
          </div>
        </section>
      )}

      {/* TAB 5: CONTACT */}
      {activeTab === "contact" && (
        <section className="py-16 px-4 md:px-12 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl text-white">Private Maison Advisor</h1>
            <p className="text-stone-400 text-xs mt-2">Connect with our luxury brand concierge for bespoke gold engraving requirements.</p>
          </div>

          <div className="bg-[#0C0C0C] border border-stone-800 p-8 max-w-md mx-auto rounded">
            {contactSuccess ? (
              <div className="text-center py-8">
                <Check className="w-12 h-12 text-[#F5C75D] mx-auto mb-4" />
                <h4 className="font-serif text-xl text-white">Concierge Notified</h4>
                <p className="text-stone-400 text-xs mt-2">Our private jewelry advisor will reach out to schedule your consultation call within 12 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setContactSuccess(true); }} className="space-y-4 text-xs font-mono">
                <div>
                  <label className="block text-[10px] uppercase text-stone-500 mb-1">Your Name</label>
                  <input type="text" required className="w-full bg-black border border-stone-800 text-white p-3 focus:outline-none focus:border-[#F5C75D]" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-stone-500 mb-1">Contact Email Address</label>
                  <input type="email" required className="w-full bg-black border border-stone-800 text-white p-3 focus:outline-none focus:border-[#F5C75D]" />
                </div>
                <button type="submit" className="w-full bg-[#F5C75D] text-black py-4 uppercase font-bold tracking-widest text-center transition hover:bg-white">
                  Schedule Consultation Call
                </button>
              </form>
            )}
          </div>
        </section>
      )}

      {/* PRODUCT DETAILED ENGRAVING PAGE */}
      {activeTab === "product" && selectedProduct && (
        <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
          <button 
            onClick={() => setActiveTab("collections")}
            className="text-stone-400 hover:text-white text-xs font-mono uppercase tracking-widest flex items-center gap-2 mb-12"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Curated Vault
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 bg-[#0C0C0C] border border-stone-900 p-8 rounded">
            <div className="aspect-square bg-[#080808] rounded overflow-hidden flex items-center justify-center border border-stone-800 relative">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-4/5 h-4/5 object-contain" />
              <span className="absolute top-4 left-4 bg-black border border-[#F5C75D]/40 text-[#F5C75D] text-[9px] font-mono uppercase tracking-widest px-3 py-1">
                FINE JEWELRY CERTIFIED
              </span>
            </div>

            <div className="space-y-6">
              <span className="text-[#F5C75D] text-xs font-mono uppercase tracking-widest block">{selectedProduct.category} — FINE MAISON JEWELRY</span>
              <h1 className="font-serif text-3xl md:text-4xl text-white">{selectedProduct.name}</h1>
              
              <div className="text-2xl font-mono text-white font-bold">
                ${selectedProduct.price} <span className="text-xs text-stone-500">USD</span>
              </div>

              <p className="text-stone-400 text-xs md:text-sm font-light leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Material specifications checklist */}
              {selectedProduct.materials && (
                <div className="border border-stone-800 bg-black p-4 rounded font-mono text-[11px] text-stone-300">
                  <span className="font-serif block font-bold text-white uppercase text-xs mb-2">Precious Metals Profile</span>
                  {selectedProduct.materials.map((mat, i) => (
                    <p key={i} className="text-stone-400 flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#F5C75D]" /> {mat}</p>
                  ))}
                </div>
              )}

              {/* Active engraving text visualizer on PDA view */}
              <div className="bg-black/60 p-4 border border-stone-800 rounded font-mono text-xs">
                <span className="font-serif block font-semibold text-[#F5C75D] uppercase text-xs mb-2">Custom Chisel Engraving preview</span>
                <input 
                  type="text" 
                  maxLength={5}
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value.toUpperCase())}
                  placeholder="ENGRAVING PROTOCOLS (A-Z)" 
                  className="w-full bg-[#121212] border border-stone-800 text-[#F5C75D] p-2 focus:outline-none focus:border-[#F5C75D] uppercase"
                />
                {engravingText && (
                  <p className="text-[10px] text-green-600 mt-2">✔ Live preview mapped: "{engravingText}" chisel configured successfully.</p>
                )}
              </div>

              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  alert(`${selectedProduct.name} (with Engraving: "${engravingText || "None"}") placed in your shopping cart successfully.`);
                  setIsCartOpen(true);
                }}
                className="w-full bg-[#F5C75D] text-black font-semibold text-xs tracking-widest uppercase py-4 transition hover:bg-white"
              >
                Acquire Masterpiece — ${selectedProduct.price}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="bg-black py-16 px-4 md:px-12 border-t border-stone-900 text-stone-500 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <span className="font-serif text-lg tracking-widest text-white">HELIOS ATELIER</span>
            <p className="text-xs text-stone-600 mt-4 max-w-sm">
              This interactive jewelry boutique is a prestige ecommerce prototype designed by Kaizen Design Studio to demonstrate high jewelry digital prestige e-commerce architectures.
            </p>
          </div>
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-mono mb-4">RESOURCES</h4>
            <ul className="space-y-2 text-[11px]">
              <li><button onClick={onViewCaseStudy} className="hover:text-white text-[#F5C75D] font-bold">View Case Study</button></li>
              <li><button onClick={onBackToPortfolio} className="hover:text-white">Return to Portfolio</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-mono mb-4">JEWELRY CATEGORY</h4>
            <p className="text-[11px] text-stone-600 leading-relaxed font-light">
              Our collections cover fine jewelry, horological instruments, solid gold casting, raw gemstones, and bespoke commemorative medals.
            </p>
          </div>
        </div>
      </footer>

      {/* CARTER DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-md bg-[#0C0C0C] border-l border-stone-800 h-full flex flex-col p-6 relative">
            
            <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-6">
              <h3 className="font-serif text-lg text-white uppercase tracking-wider">Your Vault Bag ({cart.length})</h3>
              <button onClick={() => setIsCartOpen(false)} className="text-stone-500 hover:text-white"><Minus className="w-5 h-5" /></button>
            </div>

            <div className="flex-grow overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-stone-600 font-mono">
                  <p>YOUR VAULT IS EMPTY.</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.product.id} className="flex gap-4 bg-[#080808] p-4 border border-stone-900 rounded">
                    <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover rounded bg-black" />
                    <div className="flex-grow space-y-1">
                      <h4 className="font-serif text-white uppercase text-xs">{item.product.name}</h4>
                      <p className="text-[10px] text-stone-500 font-mono">Qty: {item.quantity}</p>
                      <div className="flex gap-1.5 pt-1">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="px-1.5 py-0.5 bg-black text-[10px] border border-stone-800 rounded">-</button>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="px-1.5 py-0.5 bg-black text-[10px] border border-stone-800 rounded">+</button>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono text-white font-bold">${item.product.price * item.quantity}</span>
                      <button onClick={() => removeFromCart(item.product.id)} className="block text-[10px] text-red-500 underline mt-2">Remove</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-stone-850 pt-6 mt-6 space-y-3 text-xs font-mono">
                <div className="flex justify-between"><span>Vault Subtotal:</span><span>${cartTotal}</span></div>
                <div className="flex justify-between text-white font-bold text-sm"><span>Grand Total:</span><span>${cartTotal}</span></div>
                <button onClick={() => alert("Maison dispatch completed securely.")} className="w-full bg-[#F5C75D] text-black font-semibold text-xs tracking-widest uppercase py-4 transition mt-4">
                  Execute Simulation Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
