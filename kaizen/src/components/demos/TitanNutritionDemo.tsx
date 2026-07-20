import React, { useState } from "react";
import { 
  ShoppingBag, 
  ChevronRight, 
  ArrowLeft, 
  Plus, 
  Minus, 
  Check, 
  Star, 
  Zap, 
  Dumbbell, 
  Activity, 
  Calendar,
  Sparkles
} from "lucide-react";
import { TITAN_PRODUCTS } from "../../data";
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

export default function TitanNutritionDemo({ 
  onBackToPortfolio, 
  onViewCaseStudy, 
  cart, 
  setCart, 
  addToCart, 
  removeFromCart, 
  updateQuantity 
}: DemoProps) {
  // Navigation states: 'home' | 'products' | 'subscriptions' | 'calculator' | 'about' | 'contact' | 'product' | 'cart'
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Subscription parameters
  const [subFrequency, setSubFrequency] = useState<number>(30); // 30 days, 45 days, 60 days
  const [subDiscountActive, setSubDiscountActive] = useState<boolean>(true);

  // Dosing volume calculator states
  const [athleteWeight, setAthleteWeight] = useState<number>(180); // lbs
  const [intensityLevel, setIntensityLevel] = useState<string>("extreme"); // 'moderate', 'intense', 'extreme'

  // Newsletter
  const [emailValue, setEmailValue] = useState<string>("");
  const [newsletterSubbed, setNewsletterSubbed] = useState<boolean>(false);

  // Cart Drawer State (inside demo)
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setActiveTab("product");
  };

  // Dynamic Dosing Formulas based on slider / select
  const calculateDoseMultiplier = () => {
    let weightFactor = athleteWeight / 150;
    let intensityFactor = intensityLevel === "extreme" ? 1.5 : intensityLevel === "intense" ? 1.2 : 0.8;
    return (weightFactor * intensityFactor).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-[#E50914]/40 selection:text-[#E50914] relative overflow-x-hidden">
      
      {/* Shell header */}
      <div className="bg-[#050505]/90 backdrop-blur-md border-b border-white/5 py-3 px-4 md:px-8 flex flex-wrap items-center justify-between gap-4 text-xs z-50 relative text-stone-300">
        <div className="flex items-center gap-2.5">
          <span className="bg-[#E50914]/10 text-[#E50914] border border-[#E50914]/20 font-mono font-bold tracking-wider px-2.5 py-1 rounded-full text-[9px]">DEMO ACTIVE</span>
          <span className="text-zinc-400 font-mono text-[10px]">CLASS 5: PERFORMANCE SPORTS NUTRITION</span>
        </div>
        <div className="flex items-center gap-5">
          <button onClick={onViewCaseStudy} className="text-[#E50914] hover:text-[#E50914]/80 font-mono text-[10px] uppercase tracking-wider transition cursor-pointer">
            Read Case Study
          </button>
          <button onClick={onBackToPortfolio} className="bg-white/5 border border-white/10 text-stone-300 hover:bg-white/10 hover:text-white px-3 py-1.5 rounded-md font-mono text-[10px] uppercase tracking-wider transition cursor-pointer">
            ← Back to Portfolio
          </button>
        </div>
      </div>

      {/* Brand Header */}
      <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-zinc-800 px-4 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setActiveTab("home"); setSelectedProduct(null); }}>
          <span className="font-extrabold text-2xl tracking-tighter text-white italic flex items-center gap-1">
            <Zap className="w-6 h-6 text-[#E50914] fill-current" /> APEX
          </span>
          <span className="text-[9px] border border-zinc-700 px-1 py-0.5 tracking-wider rounded font-mono text-zinc-400 uppercase">CLASS 5</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase font-semibold">
          <button onClick={() => { setActiveTab("home"); setSelectedProduct(null); }} className={`transition hover:text-[#E50914] ${activeTab === "home" ? "text-[#E50914]" : "text-zinc-400"}`}>Home</button>
          <button onClick={() => { setActiveTab("products"); setSelectedProduct(null); }} className={`transition hover:text-[#E50914] ${activeTab === "products" ? "text-[#E50914]" : "text-zinc-400"}`}>Products</button>
          <button onClick={() => { setActiveTab("subscriptions"); setSelectedProduct(null); }} className={`transition hover:text-[#E50914] ${activeTab === "subscriptions" ? "text-[#E50914]" : "text-zinc-400"}`}>Subscriptions</button>
          <button onClick={() => { setActiveTab("calculator"); setSelectedProduct(null); }} className={`transition hover:text-[#E50914] ${activeTab === "calculator" ? "text-[#E50914]" : "text-zinc-400"}`}>Dosing Engine</button>
          <button onClick={() => { setActiveTab("about"); setSelectedProduct(null); }} className={`transition hover:text-[#E50914] ${activeTab === "about" ? "text-[#E50914]" : "text-zinc-400"}`}>The Brand</button>
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsCartOpen(true)} 
            className="relative p-2 text-zinc-300 hover:text-[#E50914] transition"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#E50914] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cart.reduce((s, c) => s + c.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* MOBILE NAV */}
      <div className="md:hidden bg-zinc-950 border-b border-zinc-900 py-3 px-4 flex justify-around text-[10px] uppercase tracking-wider text-zinc-400">
        <button onClick={() => { setActiveTab("home"); setSelectedProduct(null); }} className={activeTab === "home" ? "text-[#E50914]" : ""}>Home</button>
        <button onClick={() => { setActiveTab("products"); setSelectedProduct(null); }} className={activeTab === "products" ? "text-[#E50914]" : ""}>Products</button>
        <button onClick={() => { setActiveTab("subscriptions"); setSelectedProduct(null); }} className={activeTab === "subscriptions" ? "text-[#E50914]" : ""}>Subscribe</button>
        <button onClick={() => { setActiveTab("calculator"); setSelectedProduct(null); }} className={activeTab === "calculator" ? "text-[#E50914]" : ""}>Dosing</button>
      </div>

      {/* TAB 1: HOME */}
      {activeTab === "home" && (
        <div>
          {/* Brutalist Massive Hero */}
          <section className="relative min-h-[80vh] flex items-center justify-center bg-zinc-950 px-4 md:px-12 border-b border-zinc-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-radial-gradient from-[#E50914]/10 via-transparent to-transparent opacity-70"></div>
            
            <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 py-16">
              <span className="bg-zinc-900 border border-zinc-700 text-[#E50914] text-[10px] font-mono uppercase tracking-[0.2em] px-4 py-1.5 rounded-full inline-block">
                ★ CERTIFIED CLINICAL DOSING (CLINICAL CATEGORY) ★
              </span>
              <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase text-white leading-none">
                UNCOMPROMISING <br/>
                <span className="text-[#E50914] italic">PERFORMANCE</span>
              </h1>
              <p className="text-zinc-400 text-sm md:text-lg max-w-2xl mx-auto font-light">
                Apex designs sports supplements with maximum active dosages, zero filler ingredients, and total label transparency. Built to feed elite athletic requirements.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                <button 
                  onClick={() => setActiveTab("products")}
                  className="bg-[#E50914] hover:bg-white hover:text-black text-white font-extrabold text-xs tracking-widest uppercase px-8 py-4 transition-all duration-300"
                >
                  Acquire Supplements
                </button>
                <button 
                  onClick={() => setActiveTab("calculator")}
                  className="border border-zinc-700 hover:border-white text-white font-semibold text-xs tracking-widest uppercase px-8 py-4 transition"
                >
                  Launch Dosing Engine
                </button>
              </div>
            </div>

            {/* Background absolute subtle text element */}
            <div className="absolute bottom-4 inset-x-0 text-center text-zinc-900 font-extrabold text-[8vw] select-none pointer-events-none tracking-tighter uppercase font-mono">
              APEX STRENGTH
            </div>
          </section>

          {/* Supplement showcase cards */}
          <section className="py-24 bg-zinc-950 px-4 md:px-12">
            <div className="max-w-7xl mx-auto">
              <div className="flex justify-between items-end mb-16 border-b border-zinc-800 pb-4">
                <div>
                  <span className="text-[#E50914] text-xs font-mono uppercase tracking-widest">CLINICAL LINE</span>
                  <h2 className="text-3xl md:text-5xl font-black uppercase text-white">Anabolic Supplements</h2>
                </div>
                <button 
                  onClick={() => setActiveTab("products")}
                  className="text-zinc-400 hover:text-[#E50914] text-xs font-semibold uppercase flex items-center gap-1"
                >
                  View Full Stack <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {TITAN_PRODUCTS.map(product => (
                  <div 
                    key={product.id}
                    onClick={() => handleProductClick(product)}
                    className="bg-zinc-900 border-2 border-zinc-800 hover:border-[#E50914] p-6 rounded transition duration-300 cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <div className="aspect-square bg-zinc-950 rounded overflow-hidden mb-6 relative">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition"
                        />
                      </div>
                      <span className="text-[#E50914] font-mono text-[10px] uppercase font-semibold">{product.category}</span>
                      <h3 className="text-xl font-bold uppercase text-white mt-1 group-hover:text-[#E50914] transition">{product.name}</h3>
                      <p className="text-zinc-500 text-xs mt-2 line-clamp-2">{product.description}</p>
                    </div>

                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-zinc-800">
                      <span className="font-mono text-white font-bold text-lg">${product.price}</span>
                      <span className="text-xs bg-[#E50914]/10 text-[#E50914] font-mono border border-[#E50914]/20 px-2 py-1 rounded">
                        View Specs
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Dosing engine callout */}
          <section className="py-20 bg-zinc-900 border-y border-zinc-800 px-4 md:px-12 text-center relative overflow-hidden">
            <div className="max-w-2xl mx-auto space-y-6 relative z-10">
              <Dumbbell className="w-10 h-10 text-[#E50914] mx-auto animate-bounce" />
              <h2 className="text-3xl md:text-5xl font-black uppercase text-white">Interactive Dosing Engine</h2>
              <p className="text-zinc-400 text-xs md:text-sm font-light">
                Never underdose again. Our calculator adjusts active ingredient requirements based on your specific bodyweight and physical exercise intensity logs.
              </p>
              <button 
                onClick={() => setActiveTab("calculator")}
                className="bg-[#E50914] hover:bg-white hover:text-black text-white font-extrabold text-xs tracking-widest uppercase px-6 py-3.5 transition"
              >
                Configure Dosage
              </button>
            </div>
          </section>

          {/* Transparent nutritional specs highlight banner */}
          <section className="py-24 bg-zinc-950 px-4 md:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <span className="text-[#E50914] text-xs font-mono uppercase tracking-widest block">ZERO FILLERS GUARANTEED</span>
                <h2 className="text-3xl md:text-5xl font-black uppercase text-white leading-tight">
                  CLINICALLY PROVEN LABEL ETHICS
                </h2>
                <p className="text-zinc-400 font-light text-xs md:text-sm leading-relaxed">
                  Apex supplies pharmaceutical-grade dietary, nutritional, and athletic supplements. We publish full third-party batch chromatography reports openly.
                </p>
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-[#E50914]" />
                    <div>
                      <h4 className="font-bold text-white text-xs uppercase">No Proprietary Blends</h4>
                      <p className="text-zinc-500 text-[11px]">We tell you exactly how many milligrams of each molecule you consume.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <div>
                      <h4 className="font-bold text-white text-xs uppercase">Informed-Sport Certified</h4>
                      <p className="text-zinc-500 text-[11px]">Every batch is analyzed for banned competitive performance drugs.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nutrition Facts table mockup */}
              <div className="bg-zinc-900 border-2 border-zinc-800 p-6 rounded font-mono text-xs text-zinc-300">
                <h3 className="text-xl font-bold uppercase border-b-4 border-white pb-1 text-white">Supplement Facts</h3>
                <p className="text-[10px] pb-2 border-b">Serving Size: 1 Level Scoop (12.5g)</p>
                <div className="space-y-2 py-4 border-b">
                  <div className="flex justify-between font-bold"><span>Amount Per Serving</span><span>% Daily Value</span></div>
                  <div className="flex justify-between border-t pt-1"><span>L-Citrulline Malate 2:1</span><span className="font-bold">8,000 mg *</span></div>
                  <div className="flex justify-between border-t pt-1"><span>Beta-Alanine</span><span className="font-bold">3,200 mg *</span></div>
                  <div className="flex justify-between border-t pt-1"><span>Betaine Anhydrous</span><span className="font-bold">2,500 mg *</span></div>
                  <div className="flex justify-between border-t pt-1"><span>Anhydrous Caffeine</span><span className="font-bold">350 mg *</span></div>
                </div>
                <p className="text-[9px] pt-2 text-zinc-500">* Daily Value (DV) not established. Zero sugars or binders.</p>
              </div>
            </div>
          </section>

          {/* Join Elite Club */}
          <section className="py-24 bg-zinc-900 border-t border-zinc-800 text-center px-4">
            <div className="max-w-md mx-auto space-y-6">
              <span className="text-[#E50914] text-xs font-mono tracking-widest uppercase block">JOIN THE STACK</span>
              <h3 className="text-2xl md:text-3xl font-black uppercase text-white">Apex Athlete Logbook</h3>
              <p className="text-zinc-400 text-xs font-light">
                Subscribe to get priority notifications on limited-run flavor restocks, clinical training schemas, and athlete profiles.
              </p>
              {newsletterSubbed ? (
                <div className="p-4 bg-zinc-950 border border-[#E50914]/40 text-[#E50914] text-xs font-bold uppercase rounded">
                  ✔ LOGBOOK REGISTRY SUCCESSFUL
                </div>
              ) : (
                <div className="flex border-b border-zinc-700 pb-2">
                  <input 
                    type="email" 
                    placeholder="ATHLETE_EMAIL@DOMAIN.COM" 
                    value={emailValue} 
                    onChange={(e) => setEmailValue(e.target.value)}
                    className="bg-transparent focus:outline-none text-xs text-white placeholder-zinc-600 flex-grow py-2 tracking-widest text-center" 
                  />
                  <button onClick={() => { if (emailValue) setNewsletterSubbed(true); }} className="text-[#E50914] font-bold text-xs uppercase px-4">Register</button>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: PRODUCTS */}
      {activeTab === "products" && (
        <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#E50914] text-xs font-mono uppercase tracking-[0.2em]">APEX ACTIVE SUPPLY</span>
            <h1 className="text-4xl md:text-6xl font-black uppercase text-white mt-2">HIGH-DOSAGE STACKS</h1>
            <p className="text-zinc-500 text-xs mt-3">Full-label transparency for extreme athletic performance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TITAN_PRODUCTS.map(p => (
              <div 
                key={p.id}
                onClick={() => handleProductClick(p)}
                className="bg-zinc-900 border-2 border-zinc-800 p-6 rounded hover:border-[#E50914] transition cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-square bg-black overflow-hidden rounded mb-4">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
                  </div>
                  <span className="text-[#E50914] text-[10px] font-mono uppercase">{p.category}</span>
                  <h3 className="text-xl font-black text-white mt-1 mb-2 group-hover:text-[#E50914] transition">{p.name}</h3>
                  <p className="text-zinc-400 text-xs leading-relaxed font-light">{p.description}</p>
                </div>
                <div className="flex items-center justify-between border-t border-zinc-800 mt-6 pt-4">
                  <span className="text-lg font-mono font-bold text-white">${p.price}</span>
                  <span className="text-xs font-bold text-[#E50914] underline">EXAMINE DOSING</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: SUBSCRIPTIONS */}
      {activeTab === "subscriptions" && (
        <section className="py-16 px-4 md:px-12 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#E50914] text-xs font-mono uppercase tracking-widest block">APEX CONCIERGE SYSTEM</span>
            <h1 className="text-4xl md:text-6xl font-black uppercase text-white mt-2">AUTOPILOT REPLENISH</h1>
            <p className="text-zinc-500 text-xs mt-3 font-light">
              Never let your muscle cells suffer from nutrient depletion. Set up an automated recurring supply and save 15% on every shipment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-zinc-900 border border-zinc-800 p-8 rounded-lg">
            <div className="space-y-6">
              <h3 className="text-2xl font-black uppercase text-white">Configure Autopilot Delivery</h3>
              
              <div>
                <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">SELECT SHIPMENT FREQUENCY</label>
                <div className="flex gap-4">
                  {[30, 45, 60].map(freq => (
                    <button
                      key={freq}
                      onClick={() => setSubFrequency(freq)}
                      className={`flex-1 py-3 border text-xs font-mono font-bold tracking-widest transition uppercase ${subFrequency === freq ? "bg-[#E50914] text-white border-[#E50914]" : "border-zinc-800 text-zinc-400 bg-black hover:border-zinc-600"}`}
                    >
                      Every {freq} Days
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-black border border-zinc-800 p-4 rounded text-xs space-y-2">
                <span className="font-bold text-white block">AUTOPILOT BENEFITS:</span>
                <p className="text-zinc-400 flex items-center gap-1.5"><Check className="w-4 h-4 text-[#E50914]" /> Save 15% automatically on every recurring tub.</p>
                <p className="text-zinc-400 flex items-center gap-1.5"><Check className="w-4 h-4 text-[#E50914]" /> Free priority dispatch shipping with ice packs included.</p>
                <p className="text-zinc-400 flex items-center gap-1.5"><Check className="w-4 h-4 text-[#E50914]" /> Cancel or modify frequency in your athlete dashboard with 1 click.</p>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div className="space-y-4">
                <h4 className="text-lg font-bold uppercase text-white">Active Subscription Stack</h4>
                {cart.length === 0 ? (
                  <p className="text-xs text-zinc-500 italic py-8 text-center border border-dashed border-zinc-800 rounded">No products inside active stack. Select products on shop view first.</p>
                ) : (
                  cart.map(item => (
                    <div key={item.product.id} className="flex justify-between text-xs bg-black p-3 border border-zinc-800">
                      <span>{item.product.name} (Qty {item.quantity})</span>
                      <span className="font-mono text-[#E50914] font-bold">${(item.product.price * 0.85 * item.quantity).toFixed(0)}</span>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-zinc-800 pt-6 mt-6 space-y-3 text-xs font-mono">
                  <div className="flex justify-between"><span>Autopilot Subtotal:</span><span>${(cartTotal * 0.85).toFixed(0)}</span></div>
                  <div className="flex justify-between text-[#E50914]"><span>Autopilot Discount (15%):</span><span>-${(cartTotal * 0.15).toFixed(0)}</span></div>
                  <div className="flex justify-between border-t border-zinc-800 pt-2 text-white font-bold text-sm"><span>Subscription Grand Total:</span><span>${(cartTotal * 0.85).toFixed(0)}</span></div>
                  <button onClick={() => alert("Autopilot Activated: Secure Subscription simulated successfully.")} className="w-full bg-[#E50914] text-white text-xs font-black uppercase py-4 transition tracking-widest mt-4">
                    Activate Autopilot Stack
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: DOSING ENGINE */}
      {activeTab === "calculator" && (
        <section className="py-16 px-4 md:px-12 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#E50914] text-xs font-mono uppercase tracking-[0.2em]">APEX LAB CALCULATOR</span>
            <h1 className="text-4xl md:text-6xl font-black uppercase text-white mt-2">Dosing Volume Engine</h1>
            <p className="text-zinc-500 text-xs mt-3 max-w-md mx-auto">Adjust weight and training parameters to get real scientific dietary requirements.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-zinc-900 border border-zinc-800 p-8 rounded-lg font-mono text-xs">
            <div className="space-y-6">
              <h3 className="text-lg font-bold uppercase text-white border-b border-zinc-800 pb-3">Input Parameters</h3>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-zinc-400">ATHLETE WEIGHT:</span>
                  <span className="text-[#E50914] font-bold">{athleteWeight} LBS</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="300" 
                  value={athleteWeight}
                  onChange={(e) => setAthleteWeight(parseInt(e.target.value))}
                  className="w-full accent-[#E50914] bg-zinc-950 h-2 rounded cursor-pointer"
                />
              </div>

              <div className="space-y-3">
                <span className="text-zinc-400 block">TRAINING INTENSITY LEVEL:</span>
                <div className="flex flex-col gap-2">
                  {[
                    { id: "moderate", label: "Moderate (Standard Gym Weightlifting)" },
                    { id: "intense", label: "Intense (High Intensity Powerlifting)" },
                    { id: "extreme", label: "Extreme (Comp-Prep Elite Anabolic Exertion)" }
                  ].map(lvl => (
                    <button
                      key={lvl.id}
                      onClick={() => setIntensityLevel(lvl.id)}
                      className={`text-left p-3 border tracking-wider transition ${intensityLevel === lvl.id ? "border-[#E50914] text-[#E50914] bg-black font-bold" : "border-zinc-800 text-zinc-500 bg-zinc-950"}`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-lg font-bold uppercase text-white border-b border-zinc-800 pb-3">Dosage Diagnosis</h3>
                <div className="space-y-3 text-zinc-400">
                  <div className="flex justify-between"><span>Recommended Scoop Volume:</span><span className="text-[#E50914] font-bold">{calculateDoseMultiplier()} SCOOPS</span></div>
                  <div className="flex justify-between"><span>Active Citrulline Dosing:</span><span className="text-white">{(8000 * parseFloat(calculateDoseMultiplier())).toFixed(0)} mg</span></div>
                  <div className="flex justify-between"><span>Beta-Alanine Active:</span><span className="text-white">{(3200 * parseFloat(calculateDoseMultiplier())).toFixed(0)} mg</span></div>
                  <div className="flex justify-between"><span>Caffeine Active Load:</span><span className="text-white">{(350 * parseFloat(calculateDoseMultiplier())).toFixed(0)} mg</span></div>
                </div>
                <p className="text-[10px] text-zinc-500 leading-relaxed font-sans mt-4">
                  <strong>Anabolic Note:</strong> High levels of caffeine require pacing hydration. Please ensure you consume at least 3.5 liters of water daily while operating at this specific intensity coefficient.
                </p>
              </div>

              <button 
                onClick={() => {
                  addToCart(TITAN_PRODUCTS[2]); // Pre-workout Ignite
                  alert("Pre-Workout Ignite Alpha added to active bag to fulfill your custom dosing formula.");
                  setActiveTab("cart");
                }}
                className="w-full bg-[#E50914] text-white text-xs font-black uppercase py-4 tracking-widest mt-6"
              >
                Acquire Ignite Powder
              </button>
            </div>
          </div>
        </section>
      )}

      {/* PRODUCT SCIENTIFIC SHEET VIEW */}
      {activeTab === "product" && selectedProduct && (
        <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
          <button 
            onClick={() => setActiveTab("products")}
            className="text-zinc-500 hover:text-white text-xs font-mono uppercase tracking-widest flex items-center gap-2 mb-12"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Supplements
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 bg-zinc-900 border border-zinc-800 p-8 rounded">
            {/* Left Box graphics */}
            <div className="aspect-square bg-zinc-950 rounded flex items-center justify-center border-2 border-zinc-800 relative group overflow-hidden">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-4/5 h-4/5 object-contain" />
              <span className="absolute top-4 left-4 bg-black border border-[#E50914]/40 text-[#E50914] text-[9px] font-mono uppercase tracking-widest px-3 py-1">
                CLINICALLY DOSED & CERTIFIED
              </span>
            </div>

            {/* Right clinical nutritional panel */}
            <div className="space-y-6">
              <span className="text-[#E50914] text-xs font-mono uppercase tracking-widest block">{selectedProduct.category} — ELITE PERFORMANCE</span>
              <h1 className="text-3xl md:text-4xl font-black uppercase text-white">{selectedProduct.name}</h1>
              
              <div className="text-2xl font-mono text-white font-bold">
                ${selectedProduct.price} <span className="text-xs text-zinc-500">USD</span>
              </div>

              <p className="text-zinc-400 text-xs md:text-sm font-light leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Nutrition Facts table inside detail */}
              {selectedProduct.nutritionFacts && (
                <div className="border border-zinc-800 bg-black p-4 rounded font-mono text-[11px] text-zinc-300">
                  <span className="font-extrabold text-white text-xs uppercase block border-b pb-1 mb-2">Supplement Values</span>
                  {Object.entries(selectedProduct.nutritionFacts).map(([metric, amount]) => (
                    <div key={metric} className="flex justify-between border-b border-zinc-900 py-1">
                      <span className="text-zinc-500">{metric}</span>
                      <span className="text-white font-bold">{amount}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Athlete directives specs list */}
              <div className="space-y-2 text-xs text-zinc-400 bg-zinc-950 p-4 border border-zinc-800">
                <span className="font-bold text-white block uppercase">ATHLETIC LAB LOGS:</span>
                {selectedProduct.details?.map((det, i) => (
                  <p key={i} className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#E50914]" /> {det}</p>
                ))}
              </div>

              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  alert(`${selectedProduct.name} added to athletic supply cart.`);
                  setIsCartOpen(true);
                }}
                className="w-full bg-[#E50914] hover:bg-white hover:text-black text-white uppercase tracking-widest font-black text-xs py-4 transition"
              >
                Acquire Clinical Tub — ${selectedProduct.price}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="bg-black py-16 px-4 md:px-12 border-t border-zinc-800 text-zinc-500 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <span className="font-serif text-lg tracking-widest text-white font-bold">APEX PERFORMANCE</span>
            <p className="text-xs text-zinc-600 mt-4 max-w-sm">
              This interactive brutalist application is a premium digital storefront conceptualized by Kaizen Design Studio to demonstrate elite sports nutrition branding and dosage calculation architectures.
            </p>
          </div>
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-mono mb-4">RESOURCES</h4>
            <ul className="space-y-2 text-[11px]">
              <li><button onClick={onViewCaseStudy} className="hover:text-white text-[#E50914] font-bold">View Case Study</button></li>
              <li><button onClick={onBackToPortfolio} className="hover:text-white">Return to Portfolio</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-mono mb-4">CLINICAL CATEGORY</h4>
            <p className="text-[11px] text-zinc-600 leading-relaxed font-light">
              Our formulations cover high-performance nutraceuticals, dietary proteins, minerals, and clean recovery supplements.
            </p>
          </div>
        </div>
      </footer>

      {/* INTERNAL CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-md bg-zinc-950 border-l border-zinc-800 h-full flex flex-col p-6 relative">
            
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
              <h3 className="text-lg font-bold uppercase text-white">Athletic Supply Bag ({cart.length})</h3>
              <button onClick={() => setIsCartOpen(false)} className="text-zinc-500 hover:text-white"><Minus className="w-5 h-5" /></button>
            </div>

            <div className="flex-grow overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-zinc-600 font-mono">
                  <p>YOUR STACK IS EMPTY.</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.product.id} className="flex gap-4 bg-zinc-900 p-4 border border-zinc-800 rounded">
                    <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover bg-black" />
                    <div className="flex-grow space-y-1">
                      <h4 className="font-bold text-white uppercase text-xs">{item.product.name}</h4>
                      <p className="text-[10px] text-zinc-500 font-mono">Qty: {item.quantity}</p>
                      <div className="flex gap-1.5 pt-1">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="px-1.5 py-0.5 bg-black text-[10px] border border-zinc-800 rounded">-</button>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="px-1.5 py-0.5 bg-black text-[10px] border border-zinc-800 rounded">+</button>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-mono text-white font-bold">${item.product.price * item.quantity}</span>
                      <button onClick={() => removeFromCart(item.product.id)} className="block text-[10px] text-red-500 underline mt-2">Remove</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-zinc-800 pt-6 mt-6 space-y-3 text-xs font-mono">
                <div className="flex justify-between"><span>Stack Subtotal:</span><span>${cartTotal}</span></div>
                <div className="flex justify-between text-white font-bold text-sm"><span>Grand Total:</span><span>${cartTotal}</span></div>
                <button onClick={() => alert("Simulation Order dispatched to athlete logs.")} className="w-full bg-[#E50914] text-white text-xs font-black uppercase py-4 transition tracking-widest mt-4">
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
