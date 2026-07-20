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
  HelpCircle, 
  BookOpen, 
  ShieldCheck,
  Award
} from "lucide-react";
import { LUMINE_PRODUCTS } from "../../data";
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

export default function LumineSkinDemo({ 
  onBackToPortfolio, 
  onViewCaseStudy, 
  cart, 
  setCart, 
  addToCart, 
  removeFromCart, 
  updateQuantity 
}: DemoProps) {
  // Navigation states: 'home' | 'products' | 'routine' | 'faq' | 'cart' | 'checkout' | 'product'
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Interaction: AM/PM Routine Builder active steps
  const [routineAM, setRoutineAM] = useState<string[]>([]);
  const [routinePM, setRoutinePM] = useState<string[]>([]);
  
  // FAQ toggles
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  
  // Checkout State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [checkoutComplete, setCheckoutComplete] = useState<boolean>(false);
  const [shippingName, setShippingName] = useState<string>("");
  const [shippingEmail, setShippingEmail] = useState<string>("");
  const [shippingAddress, setShippingAddress] = useState<string>("");

  // Product rating count
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewText, setReviewText] = useState<string>("");
  const [reviewSubmitted, setReviewSubmitted] = useState<boolean>(false);

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setActiveTab("product");
  };

  const toggleRoutine = (type: "AM" | "PM", id: string) => {
    if (type === "AM") {
      setRoutineAM(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    } else {
      setRoutinePM(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    }
  };

  const faqs = [
    { q: "What is Kera Clinical's clinical formulation philosophy?", a: "Kera Skin Labs formulations are crafted under rigorous dermatological standards, combining bioactive botanicals with proven clinical ingredients like ceramides and Vitamin C." },
    { q: "How should I structure my botanical routing?", a: "We recommend a sequence of: 1. Cleansing Balm, 2. Luminous Vitamin C Serum, and 3. Hydra-Restore Ceramide Cream. You can build your custom routing using our AM/PM Routine Builder." },
    { q: "Are Kera products suitable for hyper-sensitive skin?", a: "Yes. All formulations are dermatologically scrutinized, synthetic fragrance-free, and adjusted to biological skin pH levels." }
  ];

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (shippingName && shippingEmail && shippingAddress) {
      setCheckoutComplete(true);
      setTimeout(() => {
        setCart([]);
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-800 font-sans selection:bg-[#E3C9BC]/50 selection:text-stone-900 relative overflow-x-hidden">
      
      {/* Shell header */}
      <div className="bg-[#050505]/90 backdrop-blur-md border-b border-white/5 py-3 px-4 md:px-8 flex flex-wrap items-center justify-between gap-4 text-xs z-50 relative text-stone-300">
        <div className="flex items-center gap-2.5">
          <span className="bg-[#9A7D71]/10 text-[#9A7D71] border border-[#9A7D71]/20 font-mono font-bold tracking-wider px-2.5 py-1 rounded-full text-[9px]">DEMO ACTIVE</span>
          <span className="text-stone-400 font-mono text-[10px]">CLASS 3: BOTANICAL DERMATOLOGY FLAGSHIP</span>
        </div>
        <div className="flex items-center gap-5">
          <button onClick={onViewCaseStudy} className="text-[#9A7D71] hover:text-[#9A7D71]/80 font-mono text-[10px] uppercase tracking-wider transition cursor-pointer">
            Read Case Study
          </button>
          <button onClick={onBackToPortfolio} className="bg-white/5 border border-white/10 text-stone-300 hover:bg-white/10 hover:text-white px-3 py-1.5 rounded-md font-mono text-[10px] uppercase tracking-wider transition cursor-pointer">
            ← Back to Portfolio
          </button>
        </div>
      </div>

      {/* Brand Navigation */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/60 px-4 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setActiveTab("home"); setSelectedProduct(null); }}>
          <span className="font-serif text-xl tracking-widest text-[#9A7D71] font-medium">LUMINE SKIN</span>
          <span className="text-[9px] border border-stone-300 px-1 py-0.5 tracking-wider rounded font-mono text-stone-500">CLASS 3</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-wider uppercase">
          <button onClick={() => { setActiveTab("home"); setSelectedProduct(null); }} className={`transition hover:text-[#9A7D71] ${activeTab === "home" ? "text-[#9A7D71] font-semibold" : "text-stone-500"}`}>Therapy Home</button>
          <button onClick={() => { setActiveTab("products"); setSelectedProduct(null); }} className={`transition hover:text-[#9A7D71] ${activeTab === "products" ? "text-[#9A7D71] font-semibold" : "text-stone-500"}`}>Products</button>
          <button onClick={() => { setActiveTab("routine"); setSelectedProduct(null); }} className={`transition hover:text-[#9A7D71] ${activeTab === "routine" ? "text-[#9A7D71] font-semibold" : "text-stone-500"}`}>Routine Builder</button>
          <button onClick={() => { setActiveTab("faq"); setSelectedProduct(null); }} className={`transition hover:text-[#9A7D71] ${activeTab === "faq" ? "text-[#9A7D71] font-semibold" : "text-stone-500"}`}>Clinical FAQ</button>
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveTab("cart")} 
            className="relative p-2 text-stone-600 hover:text-[#9A7D71] transition"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#9A7D71] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cart.reduce((s, c) => s + c.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* MOBILE HEADER TAB */}
      <div className="md:hidden bg-[#FAF8F5] border-b border-stone-200 py-3 px-4 flex justify-around text-[10px] uppercase tracking-wider text-stone-500">
        <button onClick={() => { setActiveTab("home"); setSelectedProduct(null); }} className={activeTab === "home" ? "text-[#9A7D71] font-semibold" : ""}>Home</button>
        <button onClick={() => { setActiveTab("products"); setSelectedProduct(null); }} className={activeTab === "products" ? "text-[#9A7D71] font-semibold" : ""}>Products</button>
        <button onClick={() => { setActiveTab("routine"); setSelectedProduct(null); }} className={activeTab === "routine" ? "text-[#9A7D71] font-semibold" : ""}>Routine</button>
        <button onClick={() => { setActiveTab("faq"); setSelectedProduct(null); }} className={activeTab === "faq" ? "text-[#9A7D71] font-semibold" : ""}>FAQ</button>
      </div>

      {/* TAB 1: HOME */}
      {activeTab === "home" && (
        <div>
          {/* Pastel Elegant Hero */}
          <section className="relative py-24 md:py-32 bg-gradient-to-tr from-[#EADAD2]/40 via-[#FAF8F5] to-[#D1DBCC]/30 px-4 md:px-12 border-b border-stone-200">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <span className="text-[#9A7D71] text-xs font-mono tracking-[0.2em] uppercase block">CLINICAL BOTANICAL THERAPIES</span>
                <h1 className="font-serif text-4xl md:text-7xl text-stone-900 leading-tight">
                  Organic <br/>
                  <span className="italic font-light text-[#9A7D71]">Biological Glow</span>
                </h1>
                <p className="text-stone-600 font-light text-sm md:text-base max-w-md">
                  Science-backed dermal formulas housed in raw frosted-glass jars. Formulated strictly for barrier correction, anti-inflammation, and absolute radiance.
                </p>
                <div className="flex gap-4 pt-4">
                  <button onClick={() => setActiveTab("products")} className="bg-[#9A7D71] hover:bg-stone-900 text-white font-medium text-xs tracking-widest uppercase px-6 py-4 rounded-sm transition duration-300">
                    Acquire Botanicals
                  </button>
                  <button onClick={() => setActiveTab("routine")} className="bg-transparent border border-[#9A7D71] text-[#9A7D71] hover:bg-[#9A7D71] hover:text-white font-medium text-xs tracking-widest uppercase px-6 py-4 rounded-sm transition duration-300">
                    Construct Routine
                  </button>
                </div>
              </div>

              <div className="relative flex justify-center">
                {/* Floating graphic frame mimicking elegant glass jar render */}
                <div className="w-full max-w-sm aspect-[4/5] bg-gradient-to-b from-white/90 to-stone-100/70 backdrop-blur-lg rounded-2xl shadow-xl shadow-stone-200/50 p-6 flex flex-col justify-between border border-white/60 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#EADAD2]/40 blur-3xl rounded-full"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#D1DBCC]/40 blur-3xl rounded-full"></div>
                  
                  <div className="flex justify-between items-center relative z-10">
                    <span className="text-[10px] font-mono tracking-widest text-[#9A7D71]">LAB SPECIFICATION</span>
                    <span className="text-[9px] bg-[#D1DBCC]/60 px-2 py-0.5 rounded font-mono text-stone-700 uppercase">ACTIVE PH 4.5</span>
                  </div>
                  
                  {/* Mock Bottle Graphic */}
                  <div className="my-8 flex justify-center relative z-10">
                    <img 
                      src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400" 
                      alt="Kera Bottle" 
                      className="h-48 object-contain mix-blend-multiply opacity-90 hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="border-t border-stone-200/80 pt-4 relative z-10">
                    <h3 className="font-serif text-sm text-stone-950 font-semibold">Active Aura-Revive Serum</h3>
                    <p className="text-[11px] text-stone-500">15% Stabilized L-Ascorbic Acid + Pure Squalane</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Dermal stats / icons section */}
          <section className="py-16 bg-white border-b border-stone-200">
            <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 px-4 text-center">
              <div className="p-4 space-y-2">
                <ShieldCheck className="w-6 h-6 text-[#9A7D71] mx-auto" />
                <h4 className="font-semibold text-stone-900 text-sm">Clean Certification</h4>
                <p className="text-xs text-stone-500">Free of sulfates, mineral oils, and synthetic silicones.</p>
              </div>
              <div className="p-4 space-y-2">
                <BookOpen className="w-6 h-6 text-[#9A7D71] mx-auto" />
                <h4 className="font-semibold text-stone-900 text-sm">Fully Traceable</h4>
                <p className="text-xs text-stone-500">Every batch is clinically tracked from harvest to lab.</p>
              </div>
              <div className="p-4 space-y-2">
                <Award className="w-6 h-6 text-[#9A7D71] mx-auto" />
                <h4 className="font-semibold text-stone-900 text-sm">Clinical Quality</h4>
                <p className="text-xs text-stone-500">Dermatologically tested proprietary skin botanicals.</p>
              </div>
              <div className="p-4 space-y-2">
                <Star className="w-6 h-6 text-[#9A7D71] mx-auto" />
                <h4 className="font-semibold text-stone-900 text-sm">4.9 / 5 Rating</h4>
                <p className="text-xs text-stone-500">Scored by 2,400+ clients with dry skin conditions.</p>
              </div>
            </div>
          </section>

          {/* Core Botanical Grid */}
          <section className="py-24 px-4 md:px-12 bg-[#FAF8F5]">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-stone-500 text-xs font-mono tracking-widest uppercase">THE SCIENTIFIC LINEUP</span>
                <h2 className="font-serif text-3xl md:text-5xl text-stone-900 mt-2">Dermal Correction Apothecary</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {LUMINE_PRODUCTS.map(product => (
                  <div 
                    key={product.id}
                    onClick={() => handleProductClick(product)}
                    className="group bg-white rounded-lg border border-stone-200/60 p-6 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-square bg-stone-50 rounded-md overflow-hidden mb-6 relative">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <span className="text-[10px] text-[#9A7D71] font-mono tracking-wider uppercase">{product.category}</span>
                      <h3 className="font-serif text-lg text-stone-900 font-medium mt-1 mb-2 group-hover:text-[#9A7D71] transition">{product.name}</h3>
                      <p className="text-stone-500 text-xs font-light line-clamp-2">{product.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-stone-100">
                      <span className="text-sm font-semibold font-mono text-[#9A7D71]">${product.price}</span>
                      <span className="text-[10px] text-stone-400 uppercase tracking-widest flex items-center gap-1 font-mono">
                        View Science <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: PRODUCTS */}
      {activeTab === "products" && (
        <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl md:text-6xl text-stone-900">Clinical Skin Apothecary</h1>
            <p className="text-stone-500 text-xs mt-3">Click on any product to examine clinical lab results, active percentages, and complete ingredients.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {LUMINE_PRODUCTS.map(product => (
              <div 
                key={product.id} 
                onClick={() => handleProductClick(product)}
                className="bg-white border border-stone-200/80 p-6 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col md:flex-row gap-6"
              >
                <div className="w-full md:w-1/3 aspect-square bg-stone-50 rounded overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-[#9A7D71] tracking-widest font-mono uppercase">{product.category}</span>
                    <h3 className="font-serif text-xl text-stone-900 mt-1 mb-2">{product.name}</h3>
                    <p className="text-stone-500 text-xs line-clamp-3 font-light leading-relaxed">{product.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-stone-100">
                    <span className="text-stone-900 font-mono font-bold">${product.price}</span>
                    <button className="text-xs text-[#9A7D71] font-semibold underline">Examine Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: ROUTINE BUILDER */}
      {activeTab === "routine" && (
        <section className="py-16 px-4 md:px-12 max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#9A7D71] text-xs font-mono tracking-widest uppercase">DERMAL CALCULATOR</span>
            <h1 className="font-serif text-4xl text-stone-900 mt-2">Active AM/PM Routine Builder</h1>
            <p className="text-stone-500 text-xs mt-3 max-w-md mx-auto font-light">
              Select products below to dynamically compile your personalized skin routine. We calculate skin layering safety index automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* AM Routine */}
            <div className="bg-white border border-stone-200 p-6 rounded-lg shadow-sm">
              <h3 className="font-serif text-xl text-stone-900 border-b pb-3 mb-4 flex items-center justify-between">
                <span>01. AM Routine</span>
                <span className="text-xs text-[#9A7D71] font-mono">Sun Protection Guard</span>
              </h3>
              <div className="space-y-3 min-h-[150px]">
                {routineAM.length === 0 ? (
                  <p className="text-xs text-stone-400 italic py-8 text-center">No steps active. Select items below to construct.</p>
                ) : (
                  routineAM.map(id => {
                    const prod = LUMINE_PRODUCTS.find(p => p.id === id);
                    return prod ? (
                      <div key={id} className="flex justify-between items-center bg-[#FAF8F5] p-3 border border-stone-200 text-xs rounded-sm">
                        <span>{prod.name}</span>
                        <button onClick={() => toggleRoutine("AM", id)} className="text-red-500 hover:underline">Remove</button>
                      </div>
                    ) : null;
                  })
                )}
              </div>
            </div>

            {/* PM Routine */}
            <div className="bg-white border border-stone-200 p-6 rounded-lg shadow-sm">
              <h3 className="font-serif text-xl text-stone-900 border-b pb-3 mb-4 flex items-center justify-between">
                <span>02. PM Routine</span>
                <span className="text-xs text-[#9A7D71] font-mono">Barrier Repair Sleep</span>
              </h3>
              <div className="space-y-3 min-h-[150px]">
                {routinePM.length === 0 ? (
                  <p className="text-xs text-stone-400 italic py-8 text-center">No steps active. Select items below to construct.</p>
                ) : (
                  routinePM.map(id => {
                    const prod = LUMINE_PRODUCTS.find(p => p.id === id);
                    return prod ? (
                      <div key={id} className="flex justify-between items-center bg-[#FAF8F5] p-3 border border-stone-200 text-xs rounded-sm">
                        <span>{prod.name}</span>
                        <button onClick={() => toggleRoutine("PM", id)} className="text-red-500 hover:underline">Remove</button>
                      </div>
                    ) : null;
                  })
                )}
              </div>
            </div>

            {/* Scientific Layering Advisor */}
            <div className="bg-gradient-to-br from-[#EADAD2]/20 to-[#D1DBCC]/20 p-6 border border-stone-200 rounded-lg">
              <h3 className="font-serif text-lg text-stone-900 mb-4 font-semibold">Laboratory Assessment</h3>
              <div className="space-y-4 text-xs font-light">
                <div className="flex justify-between border-b pb-2">
                  <span>Chemical Safety Index:</span>
                  <span className="font-mono text-green-700 font-bold">100% Safe</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>Active pH Compatibility:</span>
                  <span className="font-mono text-green-700">Perfect Harmony</span>
                </div>
                <p className="text-stone-600 leading-relaxed text-[11px]">
                  <strong>Dermal Note:</strong> By combining active botanical Vitamin C with moisture-locking Ceramides, you establish a multi-layered barrier defense system that defends against daily oxidants.
                </p>
                <button 
                  onClick={() => {
                    // add all selected routine products to cart
                    const ids = Array.from(new Set([...routineAM, ...routinePM]));
                    ids.forEach(id => {
                      const p = LUMINE_PRODUCTS.find(x => x.id === id);
                      if (p) addToCart(p);
                    });
                    if (ids.length > 0) {
                      alert(`Routine Bundle: Added ${ids.length} botanical products directly to your skin shopping cart.`);
                      setActiveTab("cart");
                    } else {
                      alert("Select some products below first!");
                    }
                  }}
                  className="w-full bg-[#9A7D71] hover:bg-stone-900 text-white font-semibold uppercase tracking-widest py-3 text-center transition mt-4 rounded-sm"
                >
                  Acquire Routine Bundle
                </button>
              </div>
            </div>
          </div>

          {/* Selector Grid */}
          <div className="mt-16 border-t border-stone-200 pt-12">
            <h3 className="font-serif text-2xl text-center mb-8">Select Botanicals to Map Routine</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {LUMINE_PRODUCTS.map(p => (
                <div key={p.id} className="bg-white border border-stone-200 p-4 rounded text-center">
                  <h4 className="font-serif text-sm font-semibold mb-3 text-stone-900">{p.name}</h4>
                  <div className="flex justify-center gap-2">
                    <button 
                      onClick={() => toggleRoutine("AM", p.id)}
                      className={`px-3 py-1 text-[10px] rounded uppercase font-mono tracking-wide transition ${routineAM.includes(p.id) ? "bg-[#D1DBCC] text-stone-800 font-bold" : "bg-stone-100 hover:bg-stone-200"}`}
                    >
                      + AM Protocol
                    </button>
                    <button 
                      onClick={() => toggleRoutine("PM", p.id)}
                      className={`px-3 py-1 text-[10px] rounded uppercase font-mono tracking-wide transition ${routinePM.includes(p.id) ? "bg-[#EADAD2] text-stone-800 font-bold" : "bg-stone-100 hover:bg-stone-200"}`}
                    >
                      + PM Protocol
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: CLINICAL FAQ */}
      {activeTab === "faq" && (
        <section className="py-16 px-4 md:px-12 max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <HelpCircle className="w-8 h-8 text-[#9A7D71] mx-auto mb-2" />
            <h1 className="font-serif text-4xl text-stone-900">Clinical Scientific FAQ</h1>
            <p className="text-stone-500 text-xs mt-2">Dermatological queries, composition transparency, and delivery protocols.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-stone-200 rounded shadow-sm overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-6 font-serif text-sm md:text-base font-semibold text-stone-950 flex justify-between items-center hover:bg-stone-50"
                >
                  <span>{faq.q}</span>
                  <span className="text-[#9A7D71] font-mono">{openFaq === idx ? "—" : "+"}</span>
                </button>
                {openFaq === idx && (
                  <div className="p-6 bg-[#FAF8F5] border-t border-stone-100 text-xs md:text-sm text-stone-600 leading-relaxed font-light">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PRODUCT SCIENTIFIC DETAIL */}
      {activeTab === "product" && selectedProduct && (
        <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
          <button 
            onClick={() => setActiveTab("products")}
            className="text-[#9A7D71] hover:underline text-xs font-mono uppercase tracking-widest flex items-center gap-2 mb-12"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Products List
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 bg-white border border-stone-200 p-8 rounded-xl shadow-sm">
            {/* Left Bottle rendering */}
            <div className="aspect-square bg-[#FAF8F5] rounded-lg overflow-hidden flex items-center justify-center border border-stone-100 relative">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-4/5 h-4/5 object-contain mix-blend-multiply" />
              <span className="absolute top-4 left-4 bg-stone-900 text-white font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded">
                CLINICAL GRADE SECURED
              </span>
            </div>

            {/* Right clinical data */}
            <div>
              <span className="text-xs text-[#9A7D71] uppercase tracking-widest font-mono block mb-1">{selectedProduct.category}</span>
              <h1 className="font-serif text-3xl md:text-4xl text-stone-950 mb-4">{selectedProduct.name}</h1>
              
              <div className="text-2xl font-mono text-stone-900 font-semibold mb-6">
                ${selectedProduct.price} <span className="text-xs text-stone-400 font-sans font-light">USD (Dermal Duty Free)</span>
              </div>

              <p className="text-stone-600 text-sm font-light leading-relaxed mb-8">
                {selectedProduct.description}
              </p>

              {/* Ingredient percentages tags */}
              {selectedProduct.ingredients && (
                <div className="mb-8">
                  <span className="block text-[10px] uppercase font-mono tracking-widest text-stone-500 mb-3">KEY CLINICAL INGREDIENTS</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.ingredients.map((ing, i) => (
                      <span key={i} className="bg-stone-100 border border-stone-200 text-stone-700 text-xs font-mono px-3 py-1 rounded-sm">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Cert detail bullet lines */}
              <div className="mb-8 bg-[#FAF8F5] p-4 border border-stone-100 text-xs font-light space-y-2">
                <span className="font-serif block font-semibold text-stone-800">Protocol Suitability:</span>
                {selectedProduct.details?.map((det, idx) => (
                  <p key={idx} className="text-stone-500 flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-green-600 inline" /> {det}
                  </p>
                ))}
              </div>

              {/* Add to Bag */}
              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  alert(`Kera Bag: ${selectedProduct.name} placed in shopping cart successfully.`);
                  setActiveTab("cart");
                }}
                className="w-full bg-[#9A7D71] hover:bg-stone-900 text-white uppercase tracking-widest font-semibold text-xs py-4 transition rounded-sm"
              >
                Acquire Botanical Formulation — ${selectedProduct.price}
              </button>

              {/* Review Section */}
              <div className="mt-12 pt-8 border-t border-stone-200">
                <h4 className="font-serif text-lg text-stone-900 mb-4">Patient Reviews</h4>
                <div className="space-y-4">
                  <div className="border-b border-stone-100 pb-4">
                    <div className="flex text-amber-500 gap-0.5 mb-1"><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/></div>
                    <span className="text-xs font-semibold text-stone-800 block">Dermatologist Recommended</span>
                    <p className="text-stone-500 text-xs font-light">"This clinical glow serum transformed my post-inflammatory redness within 10 days. The pH level feels incredibly comfortable on my compromised barrier." - Sarah K.</p>
                  </div>
                </div>

                {/* Review Submissions */}
                {reviewSubmitted ? (
                  <p className="text-xs text-green-700 font-semibold mt-4">Review submitted and queued for lab verification. Thank you!</p>
                ) : (
                  <div className="mt-6 bg-stone-50 p-4 border rounded">
                    <span className="text-xs font-semibold block mb-2 text-stone-800">Write Dermal Patient Review</span>
                    <textarea 
                      placeholder="Share your skin treatment results..." 
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="w-full text-xs p-3 bg-white border rounded focus:outline-none focus:border-[#9A7D71] mb-2"
                      rows={2}
                    ></textarea>
                    <button 
                      onClick={() => { if (reviewText) setReviewSubmitted(true); }}
                      className="bg-stone-800 text-white text-[10px] tracking-wider uppercase px-4 py-1.5 rounded"
                    >
                      Submit Log
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        </section>
      )}

      {/* CART PAGE TAB */}
      {activeTab === "cart" && (
        <section className="py-16 px-4 md:px-12 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl text-stone-900">Your Skincare Cart</h1>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-20 bg-white border p-8 rounded shadow-sm">
              <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto mb-4" />
              <p className="text-stone-500">Your cart has no botanical formulations.</p>
              <button onClick={() => setActiveTab("products")} className="mt-4 bg-[#9A7D71] text-white text-xs px-6 py-3 rounded-sm uppercase tracking-wider font-semibold">
                Shop Formulations
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item, index) => (
                <div key={index} className="flex gap-4 bg-white p-4 border rounded shadow-sm">
                  <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover bg-stone-50 rounded" />
                  <div className="flex-grow">
                    <h3 className="font-serif font-semibold text-stone-900 text-sm">{item.product.name}</h3>
                    <p className="text-xs text-stone-400 font-mono mt-0.5">{item.product.category}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1 border text-stone-500 rounded bg-stone-50"><Minus className="w-3 h-3" /></button>
                      <span className="text-xs font-mono">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1 border text-stone-500 rounded bg-stone-50"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold font-mono text-stone-900">${item.product.price * item.quantity}</span>
                    <button onClick={() => removeFromCart(item.product.id)} className="block text-[10px] text-red-500 underline mt-2">Remove</button>
                  </div>
                </div>
              ))}

              <div className="bg-white border rounded p-6 shadow-sm space-y-3 font-light text-xs">
                <div className="flex justify-between"><span>Apothecary Subtotal:</span><span className="font-mono text-sm font-bold">${cartTotal}</span></div>
                <div className="flex justify-between"><span>Dermal Customs Duties:</span><span className="text-green-700">Complimentary</span></div>
                <div className="flex justify-between border-t pt-2 text-stone-900 font-semibold text-sm"><span>Grand Total:</span><span className="font-mono">${cartTotal}</span></div>
                <button 
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full bg-[#9A7D71] hover:bg-stone-900 text-white font-semibold uppercase tracking-widest py-3 text-center transition mt-4 rounded-sm"
                >
                  Verify Dermal Identity & Checkout
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* CHECKOUT MODAL DRAWER */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border p-6 rounded-xl shadow-xl">
            <div className="flex justify-between items-center border-b pb-4 mb-4">
              <h3 className="font-serif text-xl text-stone-900">Patient Verification</h3>
              <button onClick={() => { setIsCheckoutOpen(false); setCheckoutComplete(false); }} className="text-stone-500"><X className="w-5 h-5" /></button>
            </div>

            {checkoutComplete ? (
              <div className="text-center py-6">
                <Check className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h4 className="font-serif text-lg text-stone-900">Diagnosis Dispatched</h4>
                <p className="text-stone-500 text-xs mt-2">Your bespoke Class 3 botanical formulas will ship with verified lab certificates.</p>
                <button 
                  onClick={() => { setIsCheckoutOpen(false); setCheckoutComplete(false); setActiveTab("home"); }}
                  className="mt-6 bg-[#9A7D71] text-white px-4 py-2 rounded text-xs uppercase"
                >
                  Finish Session
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] tracking-wider uppercase text-stone-500 mb-1">Full Name</label>
                  <input type="text" required value={shippingName} onChange={(e) => setShippingName(e.target.value)} className="w-full border p-2 text-xs rounded" />
                </div>
                <div>
                  <label className="block text-[10px] tracking-wider uppercase text-stone-500 mb-1">Email Address</label>
                  <input type="email" required value={shippingEmail} onChange={(e) => setShippingEmail(e.target.value)} className="w-full border p-2 text-xs rounded" />
                </div>
                <div>
                  <label className="block text-[10px] tracking-wider uppercase text-stone-500 mb-1">Mailing Address (Free Shipping)</label>
                  <input type="text" required value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} className="w-full border p-2 text-xs rounded" />
                </div>
                <div className="bg-[#FAF8F5] p-3 border rounded text-[10px] text-stone-500 font-light leading-relaxed">
                  <strong>Clinicians Notice:</strong> Since this is a portfolio prototype built by Kaizen Design Studio, checkout operations are simulated securely.
                </div>
                <button type="submit" className="w-full bg-[#9A7D71] text-white py-3 rounded text-xs uppercase tracking-widest font-semibold">
                  Execute Simulation Order
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-stone-900 py-16 px-4 md:px-12 border-t border-stone-800 text-stone-400">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-xs">
          <div className="md:col-span-2">
            <span className="font-serif text-lg tracking-widest text-[#E3C9BC]">KERA SKIN LABS</span>
            <p className="text-[11px] text-stone-500 mt-4 max-w-sm font-light">
              This interactive clinical beauty application is a premium ecommerce design constructed by Kaizen Design Studio to demonstrate skincare ecommerce experience optimization.
            </p>
          </div>
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-mono mb-4">RESOURCES</h4>
            <ul className="space-y-2 text-[11px]">
              <li><button onClick={onViewCaseStudy} className="hover:text-white text-[#E3C9BC]">View Case Study</button></li>
              <li><button onClick={onBackToPortfolio} className="hover:text-white">Return to Portfolio</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-mono mb-4">CLINICAL STANDARDS</h4>
            <p className="text-[11px] text-stone-500 leading-relaxed font-light">
              Our products cover cosmetics, biological non-medicated serums, botanical oil therapies, and lipid moisturizers.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
