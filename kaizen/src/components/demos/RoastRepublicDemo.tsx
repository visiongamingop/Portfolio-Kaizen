import React, { useState } from "react";
import { 
  ShoppingBag, 
  ChevronRight, 
  ArrowLeft, 
  Plus, 
  Minus, 
  Check, 
  Star, 
  Coffee, 
  MapPin, 
  Compass, 
  Leaf 
} from "lucide-react";
import { COFFEE_PRODUCTS } from "../../data";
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

export default function RoastRepublicDemo({ 
  onBackToPortfolio, 
  onViewCaseStudy, 
  cart, 
  setCart, 
  addToCart, 
  removeFromCart, 
  updateQuantity 
}: DemoProps) {
  // Navigation tabs: 'home' | 'beans' | 'subscriptions' | 'blog' | 'contact' | 'product' | 'cart'
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Flavor Profiler sliders
  const [acidityFilter, setAcidityFilter] = useState<number>(3); // 1 to 5
  const [roastLevel, setRoastLevel] = useState<number>(3); // 1 to 5

  // Coffee Bag Subscription Config
  const [coffeeSize, setCoffeeSize] = useState<string>("12oz"); // 12oz, 2lb, 5lb
  const [grindType, setGrindType] = useState<string>("Whole Bean"); // Whole Bean, Drip, Espresso, French Press
  const [frequency, setFrequency] = useState<string>("weekly"); // weekly, bi-weekly, monthly
  
  // Blog detailed views
  const [activeBlogId, setActiveBlogId] = useState<number | null>(null);

  // Contact Form
  const [contactName, setContactName] = useState<string>("");
  const [contactSuccess, setContactSuccess] = useState<boolean>(false);

  // Internal cart open
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setActiveTab("product");
  };

  const blogs = [
    {
      id: 1,
      title: "Sustainable Direct-Trade in Huehuetenango",
      excerpt: "Unpacking our physical partnership with the Perez family of El Tambo farm, where anaerobic fermentation preserves biological complexity.",
      content: "Deep in the high-elevation slopes of Huehuetenango, Guatemala, coffee farming is not simply a business—it is a heritage. We buy directly from the Perez family at 30% above Fair Trade prices. This direct trade investment funds water purification systems and solidifies shade-grown forest environments, ensuring biological bird-safe agricultural spaces.",
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=400",
      date: "September 12, 2026"
    },
    {
      id: 2,
      title: "The Physics of Light vs. Dark Roasting Profiles",
      excerpt: "Analyzing the molecular chemical breakdown of chlorogenic acids under heat curves, and how we target Agtron metrics for structural flavor clarity.",
      content: "Roasting single-origin microlot coffee is a strict mathematical game. A light roast (Agtron 85) preserves volatile organic flavor molecules, giving citrus and jasmine notes. A dark roast (Agtron 45) initiates caramelization of sugars, transforming bean structures into rich, chocolatey, low-acidity profiles. We monitor heat curves to a split second to preserve traceability.",
      image: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=400",
      date: "August 28, 2026"
    }
  ];

  return (
    <div className="min-h-screen bg-[#151210] text-[#F4EFEA] font-sans selection:bg-[#C2A383]/40 selection:text-[#C2A383] relative overflow-x-hidden">
      
      {/* Shell header */}
      <div className="bg-[#050505]/90 backdrop-blur-md border-b border-white/5 py-3 px-4 md:px-8 flex flex-wrap items-center justify-between gap-4 text-xs z-50 relative text-stone-300">
        <div className="flex items-center gap-2.5">
          <span className="bg-[#C2A383]/10 text-[#C2A383] border border-[#C2A383]/20 font-mono font-bold tracking-wider px-2.5 py-1 rounded-full text-[9px]">DEMO ACTIVE</span>
          <span className="text-stone-400 font-mono text-[10px]">CLASS 30: SPECIALTY COFFEE MICROLOTS</span>
        </div>
        <div className="flex items-center gap-5">
          <button onClick={onViewCaseStudy} className="text-[#C2A383] hover:text-[#C2A383]/80 font-mono text-[10px] uppercase tracking-wider transition cursor-pointer">
            Read Case Study
          </button>
          <button onClick={onBackToPortfolio} className="bg-white/5 border border-white/10 text-stone-300 hover:bg-white/10 hover:text-white px-3 py-1.5 rounded-md font-mono text-[10px] uppercase tracking-wider transition cursor-pointer">
            ← Back to Portfolio
          </button>
        </div>
      </div>

      {/* Brand Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#151210]/90 backdrop-blur-md border-b border-stone-900/60 px-4 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setActiveTab("home"); setSelectedProduct(null); }}>
          <Coffee className="w-6 h-6 text-[#C2A383]" />
          <span className="font-serif text-xl tracking-widest text-[#F4EFEA]">CAMBER COFFEE</span>
          <span className="text-[9px] border border-stone-800 px-1 py-0.5 tracking-wider rounded font-mono text-stone-500">CLASS 30</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase">
          <button onClick={() => { setActiveTab("home"); setSelectedProduct(null); }} className={`transition hover:text-[#C2A383] ${activeTab === "home" ? "text-[#C2A383]" : "text-stone-400"}`}>Roastery</button>
          <button onClick={() => { setActiveTab("beans"); setSelectedProduct(null); }} className={`transition hover:text-[#C2A383] ${activeTab === "beans" ? "text-[#C2A383]" : "text-stone-400"}`}>Our Beans</button>
          <button onClick={() => { setActiveTab("subscriptions"); setSelectedProduct(null); }} className={`transition hover:text-[#C2A383] ${activeTab === "subscriptions" ? "text-[#C2A383]" : "text-stone-400"}`}>Subscriptions</button>
          <button onClick={() => { setActiveTab("blog"); setSelectedProduct(null); }} className={`transition hover:text-[#C2A383] ${activeTab === "blog" ? "text-[#C2A383]" : "text-stone-400"}`}>Roastery Blog</button>
          <button onClick={() => { setActiveTab("contact"); setSelectedProduct(null); }} className={`transition hover:text-[#C2A383] ${activeTab === "contact" ? "text-[#C2A383]" : "text-stone-400"}`}>Contact</button>
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsCartOpen(true)} 
            className="relative p-2 text-stone-300 hover:text-[#C2A383] transition"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C2A383] text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cart.reduce((s, c) => s + c.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* MOBILE TABS */}
      <div className="md:hidden bg-[#1D1A18] border-b border-stone-900 py-3 px-4 flex justify-around text-[10px] uppercase tracking-widest text-stone-400">
        <button onClick={() => { setActiveTab("home"); setSelectedProduct(null); }} className={activeTab === "home" ? "text-[#C2A383]" : ""}>Roastery</button>
        <button onClick={() => { setActiveTab("beans"); setSelectedProduct(null); }} className={activeTab === "beans" ? "text-[#C2A383]" : ""}>Beans</button>
        <button onClick={() => { setActiveTab("subscriptions"); setSelectedProduct(null); }} className={activeTab === "subscriptions" ? "text-[#C2A383]" : ""}>Subscribe</button>
        <button onClick={() => { setActiveTab("blog"); setSelectedProduct(null); }} className={activeTab === "blog" ? "text-[#C2A383]" : ""}>Blog</button>
      </div>

      {/* TAB 1: HOME */}
      {activeTab === "home" && (
        <div>
          {/* Earthy Warm Hero */}
          <section className="relative h-[80vh] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "linear-gradient(to bottom, rgba(21,18,16,0.3) 0%, rgba(21,18,16,0.98) 100%), url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1600')" }}>
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
              <span className="text-[#C2A383] text-xs font-mono uppercase tracking-[0.3em] block">SINGLE-ORIGIN & MICRO-LOTS</span>
              <h1 className="font-serif text-5xl md:text-7xl text-white tracking-tight leading-none">
                Pure Altitude <br/>
                <span className="italic text-[#C2A383] font-light">Traceable Coffee</span>
              </h1>
              <p className="text-stone-300 text-xs md:text-sm max-w-md mx-auto font-light leading-relaxed">
                Direct-trade coffees sourced from micro-lot farms perched at 2,000+ meters elevation. Roasted with scientific precision, packed with absolute integrity.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                <button onClick={() => setActiveTab("beans")} className="bg-[#C2A383] text-[#151210] font-semibold text-xs tracking-widest uppercase px-6 py-4 hover:bg-white transition">
                  Acquire Roasts
                </button>
                <button onClick={() => setActiveTab("subscriptions")} className="border border-stone-600 hover:border-white text-white font-semibold text-xs tracking-widest uppercase px-6 py-4 transition">
                  Join Bean Subscription
                </button>
              </div>
            </div>
          </section>

          {/* Interactive Flavor Profiler Selector */}
          <section className="py-24 px-4 bg-[#1E1A17] border-y border-stone-900">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <Compass className="w-8 h-8 text-[#C2A383] mx-auto mb-2 animate-spin-slow" />
                <span className="text-[#C2A383] text-xs font-mono uppercase tracking-widest">BEAN FINDER PROFILER</span>
                <h2 className="font-serif text-3xl text-white mt-1">Configure Your Roast Dialect</h2>
                <p className="text-stone-400 text-xs mt-2">Adjust acidity and roast meters to dynamically find your perfect single-origin coffee bean.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-[#151210] p-8 border border-stone-800 rounded">
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-2">
                      <span>ACIDITY BAR:</span>
                      <span className="text-[#C2A383] font-bold">{acidityFilter === 5 ? "Floral/Fruit Bomb" : acidityFilter === 1 ? "Very Low / Chocolatey" : "Complex Balance"}</span>
                    </div>
                    <input 
                      type="range" min="1" max="5" value={acidityFilter} 
                      onChange={(e) => setAcidityFilter(parseInt(e.target.value))}
                      className="w-full bg-[#1E1A17] accent-[#C2A383] h-1" 
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono mb-2">
                      <span>ROAST RANGE:</span>
                      <span className="text-[#C2A383] font-bold">{roastLevel === 5 ? "Bold / Molasses" : roastLevel === 1 ? "Ultra Floral / Light" : "Medium-Light / Balanced"}</span>
                    </div>
                    <input 
                      type="range" min="1" max="5" value={roastLevel} 
                      onChange={(e) => setRoastLevel(parseInt(e.target.value))}
                      className="w-full bg-[#1E1A17] accent-[#C2A383] h-1" 
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between border-t md:border-t-0 md:border-l border-stone-800 pt-6 md:pt-0 md:pl-8">
                  <div>
                    <span className="text-[10px] text-stone-500 font-mono block">RECOMMENDED BATCH BIND:</span>
                    {acidityFilter >= 4 ? (
                      <div>
                        <h4 className="font-serif text-xl text-white mt-1">Aurora Borealis Light Roast</h4>
                        <p className="text-stone-400 text-xs mt-1">A dazzling floral light roast from Yirgacheffe, Ethiopia. Perfect for tea-like acidity lover.</p>
                      </div>
                    ) : acidityFilter <= 2 ? (
                      <div>
                        <h4 className="font-serif text-xl text-white mt-1">Midnight Bloom Espresso</h4>
                        <p className="text-stone-400 text-xs mt-1">A dark, rich, deeply caramelized espresso roast from Huehuetenango. Highly sweet, molasses and cacao notes.</p>
                      </div>
                    ) : (
                      <div>
                        <h4 className="font-serif text-xl text-white mt-1">Andes Velvet Single Origin</h4>
                        <p className="text-stone-400 text-xs mt-1">Smooth, velvety brown sugar, cinnamon, and red apple acidity from high slopes in Nariño, Colombia.</p>
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => {
                      const p = acidityFilter >= 4 ? COFFEE_PRODUCTS[2] : acidityFilter <= 2 ? COFFEE_PRODUCTS[0] : COFFEE_PRODUCTS[1];
                      addToCart(p);
                      alert(`${p.name} added to cart from your visual profiling selection.`);
                      setIsCartOpen(true);
                    }}
                    className="bg-[#C2A383] text-[#151210] font-semibold text-xs uppercase tracking-widest py-3 mt-6 text-center transition hover:bg-white"
                  >
                    Acquire Suggested Bean
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Beans roster lists */}
          <section className="py-24 px-4 md:px-12 max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-stone-500 text-xs font-mono uppercase tracking-widest">THE ROASTER'S MENU</span>
              <h2 className="font-serif text-3xl md:text-5xl text-white mt-2">Active Microlots</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {COFFEE_PRODUCTS.map(product => (
                <div 
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="bg-[#1C1816] border border-stone-900 hover:border-[#C2A383] p-6 rounded transition cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-square rounded overflow-hidden mb-6 relative">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
                      <div className="absolute top-4 left-4 bg-[#151210] border border-stone-800 text-[10px] font-mono uppercase text-[#C2A383] px-2.5 py-1 rounded">
                        {product.category}
                      </div>
                    </div>
                    <span className="text-stone-500 text-[10px] font-mono tracking-widest uppercase">TASTING NOTES: {product.notes}</span>
                    <h3 className="font-serif text-2xl text-white mt-1 group-hover:text-[#C2A383] transition">{product.name}</h3>
                    <p className="text-stone-400 text-xs mt-2 line-clamp-2">{product.description}</p>
                  </div>
                  <div className="flex justify-between items-center mt-6 border-t border-stone-900 pt-4 font-mono text-xs">
                    <span className="text-[#C2A383] font-bold text-sm">${product.price}</span>
                    <span className="text-stone-500 uppercase">Class 30 Registered</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Sourcing Sustainability Story */}
          <section className="py-24 px-4 md:px-12 bg-[#1A1614] border-t border-stone-900">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="aspect-[4/5] bg-stone-900 rounded overflow-hidden border border-stone-800 relative">
                <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600" alt="Sustainable Coffee farming" className="w-full h-full object-cover" />
                <div className="absolute bottom-6 left-6 right-6 bg-[#151210]/95 border border-stone-800 p-4">
                  <div className="flex gap-2 text-xs font-mono text-[#C2A383] mb-1"><Leaf className="w-4 h-4" /> DIRECT TRADE INTACT</div>
                  <span className="font-serif text-sm">Huehuetenango, Guatemala Elevation Map</span>
                </div>
              </div>

              <div className="space-y-6">
                <span className="text-[#C2A383] text-xs font-mono uppercase tracking-widest">TRACEABLE FARM TO CUP</span>
                <h2 className="font-serif text-3xl md:text-5xl text-white">Direct-Trade Ethics</h2>
                <p className="text-stone-300 font-light text-xs md:text-sm leading-relaxed">
                  We don't buy from large wholesale coffee brokers. Camber Coffee holds secure, traceable physical agreements with family roasters in Colombia and Ethiopia. We buy at 30% above Fair Trade prices, ensuring complete agricultural security.
                </p>
                <div className="border-l border-stone-800 pl-6 space-y-4 font-light text-xs py-4">
                  <div>
                    <h4 className="text-white font-semibold">Anaerobic Fermentation</h4>
                    <p className="text-stone-500">De-oxygenated cherry holding tank protocols to develop heavy floral complexity.</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">100% Shade-Grown</h4>
                    <p className="text-stone-500">Cultivated underneath indigenous rain-canopy trees to secure local bird habitats.</p>
                  </div>
                </div>
                <button onClick={() => setActiveTab("blog")} className="bg-[#C2A383] text-[#151210] font-semibold text-xs tracking-widest uppercase px-6 py-3.5 transition">
                  Examine Origin Blog
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: BEANS */}
      {activeTab === "beans" && (
        <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl md:text-6xl text-white">Spec Micro-Lots</h1>
            <p className="text-stone-400 text-xs mt-3">Click on any microlot bag to review elevation, washing chemistry, and roasting curves.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COFFEE_PRODUCTS.map(product => (
              <div 
                key={product.id} 
                onClick={() => handleProductClick(product)}
                className="bg-[#1C1816] border border-stone-900 hover:border-[#C2A383] p-6 rounded transition cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded mb-4" />
                  <span className="text-[#C2A383] text-[10px] font-mono uppercase">{product.category}</span>
                  <h3 className="font-serif text-xl text-white mt-1 mb-2">{product.name}</h3>
                  <p className="text-stone-400 text-xs leading-relaxed font-light">{product.description}</p>
                </div>
                <div className="flex justify-between items-center border-t border-stone-900 mt-6 pt-4 font-mono text-xs text-[#C2A383]">
                  <span>${product.price} USD</span>
                  <span className="underline font-semibold">Examine Specs</span>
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
            <span className="text-[#C2A383] text-xs font-mono uppercase tracking-widest block">ROASTERS DIRECT COURIER</span>
            <h1 className="font-serif text-4xl text-white mt-2">Bespoke Bean Subscriptions</h1>
            <p className="text-stone-400 text-xs mt-3 max-w-md mx-auto">Select bag weight, grinding, and shipping frequency to receive fresh batches straight after heat roasting.</p>
          </div>

          <div className="bg-[#1E1A17] border border-stone-800 rounded p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl text-white border-b border-stone-800 pb-3">Configure Delivery</h3>
              
              <div>
                <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-widest mb-2">1. BAG VOLUME WEIGHT</label>
                <div className="flex gap-2">
                  {["12oz", "2lb", "5lb"].map(sz => (
                    <button 
                      key={sz} onClick={() => setCoffeeSize(sz)}
                      className={`flex-1 py-2 text-xs border font-mono transition ${coffeeSize === sz ? "bg-[#C2A383] text-black font-semibold border-[#C2A383]" : "border-stone-800 text-stone-400 bg-[#151210]"}`}
                    >
                      {sz} Bag
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-widest mb-2">2. GRIND METHOD SPECIFICATION</label>
                <select 
                  value={grindType} onChange={(e) => setGrindType(e.target.value)}
                  className="w-full bg-[#151210] border border-stone-800 text-xs text-stone-300 p-2 focus:outline-none focus:border-[#C2A383]"
                >
                  <option>Whole Bean (Highly Recommended)</option>
                  <option>Drip Grind (Standard Paper Filters)</option>
                  <option>Fine Espresso (High Pressure Extraction)</option>
                  <option>Coarse French Press (Shade Steep)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-widest mb-2">3. RECURRING FREQUENCY</label>
                <div className="flex gap-2">
                  {["weekly", "bi-weekly", "monthly"].map(freq => (
                    <button 
                      key={freq} onClick={() => setFrequency(freq)}
                      className={`flex-1 py-2 text-xs border font-mono transition capitalize ${frequency === freq ? "bg-[#C2A383] text-black font-semibold border-[#C2A383]" : "border-stone-800 text-stone-400 bg-[#151210]"}`}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-serif text-lg text-white border-b border-stone-800 pb-3">Subscription Overview</h3>
                <div className="text-xs space-y-2 text-stone-300">
                  <div className="flex justify-between"><span>Package Target:</span><span>{coffeeSize} Bag ({grindType})</span></div>
                  <div className="flex justify-between"><span>Shipment Protocol:</span><span className="capitalize">Dispatched {frequency}</span></div>
                  <div className="flex justify-between border-t border-stone-800 pt-2 text-[#C2A383] font-semibold text-sm"><span>Monthly Simulated Cost:</span><span>$24 / Bag</span></div>
                </div>
                <p className="text-[10px] text-stone-500 leading-relaxed pt-4 font-light">
                  <strong>Roasters Guarantee:</strong> Fresh batches are heated, bagged, and stamped with our Class 30 certification, then sent with express delivery within 24 hours of cooling.
                </p>
              </div>

              <button 
                onClick={() => alert(`Subscription Simulated: Dispatched ${coffeeSize} Whole Bean subscription weekly.`)}
                className="w-full bg-[#C2A383] text-black font-semibold text-xs tracking-widest uppercase py-4 transition hover:bg-white"
              >
                Join Subscription Protocol
              </button>
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: BLOG */}
      {activeTab === "blog" && (
        <section className="py-16 px-4 md:px-12 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#C2A383] text-xs font-mono uppercase tracking-widest">ROASTERY JOURNALS</span>
            <h1 className="font-serif text-4xl text-white mt-2">Specialty Science Blogs</h1>
            <p className="text-stone-400 text-xs mt-3 font-light">Direct trade logs, coffee chemistry explanations, and sustainability reports.</p>
          </div>

          <div className="space-y-12">
            {blogs.map(blog => (
              <div key={blog.id} className="bg-[#1E1A17] border border-stone-800 p-6 rounded">
                <div className="flex justify-between text-xs text-stone-500 font-mono mb-2">
                  <span>{blog.date}</span>
                  <span className="text-[#C2A383] uppercase">Roastery Reports</span>
                </div>
                <h3 className="font-serif text-2xl text-white mb-4">{blog.title}</h3>
                <p className="text-stone-300 text-xs md:text-sm font-light leading-relaxed mb-6">
                  {activeBlogId === blog.id ? blog.content : blog.excerpt}
                </p>
                <button 
                  onClick={() => setActiveBlogId(activeBlogId === blog.id ? null : blog.id)}
                  className="text-[#C2A383] text-xs font-mono uppercase tracking-widest underline"
                >
                  {activeBlogId === blog.id ? "Collapse Story" : "Read Full Story"}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PRODUCT DETAILED TASTING PANEL */}
      {activeTab === "product" && selectedProduct && (
        <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
          <button 
            onClick={() => setActiveTab("beans")}
            className="text-stone-400 hover:text-white text-xs font-mono uppercase tracking-widest flex items-center gap-2 mb-12"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Roastery Menu
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 bg-[#1E1A17] border border-stone-800 p-8 rounded">
            <div className="aspect-square bg-[#151210] rounded overflow-hidden flex items-center justify-center border border-stone-800 relative">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-4/5 h-4/5 object-contain" />
              <span className="absolute top-4 left-4 bg-black/80 border border-[#C2A383]/40 text-[#C2A383] text-[9px] font-mono uppercase tracking-widest px-3 py-1">
                CLASS 30 CERTIFIED
              </span>
            </div>

            <div className="space-y-6">
              <span className="text-[#C2A383] text-xs font-mono uppercase tracking-widest block">{selectedProduct.category} — SINGLE-ORIGIN</span>
              <h1 className="font-serif text-3xl md:text-4xl text-white">{selectedProduct.name}</h1>
              
              <div className="text-2xl font-mono text-white font-bold">
                ${selectedProduct.price} <span className="text-xs text-stone-500">USD</span>
              </div>

              <p className="text-stone-300 text-xs md:text-sm font-light leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Coffee specs detail */}
              {selectedProduct.details && (
                <div className="border border-stone-800 bg-[#151210] p-4 rounded font-mono text-[11px] text-stone-300 space-y-1">
                  <span className="font-serif block font-bold text-white uppercase text-xs mb-2">Micro-Lot Specification</span>
                  {selectedProduct.details.map((det, i) => (
                    <div key={i} className="flex justify-between border-b border-stone-900 py-1">
                      <span>{det.split(":")[0]}</span>
                      <span className="text-white font-bold">{det.split(":")[1] || det}</span>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  alert(`${selectedProduct.name} placed in shopping cart.`);
                  setIsCartOpen(true);
                }}
                className="w-full bg-[#C2A383] text-black uppercase tracking-widest font-semibold text-xs py-4 transition hover:bg-white"
              >
                Acquire Coffee Bag — ${selectedProduct.price}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="bg-black py-16 px-4 md:px-12 border-t border-stone-900 text-stone-500 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <span className="font-serif text-lg tracking-widest text-white">CAMBER COFFEE</span>
            <p className="text-xs text-stone-600 mt-4 max-w-sm">
              This interactive coffee roasters application is a premium digital storefront conceptualized by Kaizen Design Studio to demonstrate single-origin specialty coffee digital experience systems.
            </p>
          </div>
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-mono mb-4">RESOURCES</h4>
            <ul className="space-y-2 text-[11px]">
              <li><button onClick={onViewCaseStudy} className="hover:text-white text-[#C2A383] font-bold">View Case Study</button></li>
              <li><button onClick={onBackToPortfolio} className="hover:text-white">Return to Portfolio</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-mono mb-4">COFFEE CATEGORY</h4>
            <p className="text-[11px] text-stone-600 leading-relaxed font-light">
              Our products cover coffee, herbal tea blends, artisanal spices, and organic cocoa preparations.
            </p>
          </div>
        </div>
      </footer>

      {/* INTERNAL CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-md bg-[#1E1A17] border-l border-stone-800 h-full flex flex-col p-6 relative">
            
            <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-6">
              <h3 className="font-serif text-lg text-white uppercase">Coffee Bean Bag ({cart.length})</h3>
              <button onClick={() => setIsCartOpen(false)} className="text-[#C2A383] hover:text-white"><Minus className="w-5 h-5" /></button>
            </div>

            <div className="flex-grow overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-stone-600 font-mono">
                  <p>YOUR COFFEE BIN IS EMPTY.</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.product.id} className="flex gap-4 bg-[#151210] p-4 border border-stone-900 rounded">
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
                      <span className="text-sm font-mono text-white font-bold">${item.product.price * item.quantity}</span>
                      <button onClick={() => removeFromCart(item.product.id)} className="block text-[10px] text-red-500 underline mt-2">Remove</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-stone-800 pt-6 mt-6 space-y-3 text-xs font-mono">
                <div className="flex justify-between"><span>Subtotal:</span><span>${cartTotal}</span></div>
                <div className="flex justify-between text-white font-bold text-sm"><span>Grand Total:</span><span>${cartTotal}</span></div>
                <button onClick={() => alert("Simulation Order completed successfully.")} className="w-full bg-[#C2A383] text-black font-semibold text-xs tracking-widest uppercase py-4 transition mt-4">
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
