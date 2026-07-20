import React, { useState, useEffect, useRef } from "react";
import { 
  ArrowUpRight, 
  Layers, 
  Cpu, 
  LayoutTemplate, 
  Workflow, 
  Megaphone, 
  Search, 
  Compass, 
  Sparkles, 
  ChevronRight, 
  Star, 
  Clock, 
  Send,
  MessageSquare,
  ArrowUp,
  FileText,
  MousePointer,
  HelpCircle,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Target,
  Zap,
  TrendingUp,
  ShieldCheck
} from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";

interface PortfolioHomeProps {
  onSelectProject: (projectId: string, viewMode: "demo" | "case-study") => void;
}

export default function PortfolioHome({ onSelectProject }: PortfolioHomeProps) {
  // Preloader state
  const [loading, setLoading] = useState(true);
  const [loadingPercent, setLoadingPercent] = useState(0);
  const [loadingText, setLoadingText] = useState("CURATING DESIGN PORTFOLIO...");

  // Stat counters (simulated ticking)
  const [completedProjects, setCompletedProjects] = useState(0);
  const [happyClients, setHappyClients] = useState(0);
  const [yearsExperience, setYearsExperience] = useState(0);
  const [websitesDesigned, setWebsitesDesigned] = useState(0);

  // Scroll visibility
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Active service detail modal
  const [selectedService, setSelectedService] = useState<string | null>(null);

  // Filter category for services
  const [serviceCategory, setServiceCategory] = useState<"all" | "design" | "development" | "marketing">("all");

  // Project Planner Form State
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [selectedPlannerServices, setSelectedPlannerServices] = useState<string[]>([]);
  const [contactSuccess, setContactSuccess] = useState(false);

  // Custom cursor hover states
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");

  // Refs for scroll reveal animations
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Preloader simulation
    const preloaderInterval = setInterval(() => {
      setLoadingPercent((prev) => {
        if (prev >= 100) {
          clearInterval(preloaderInterval);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        
        // Dynamic status text updates
        if (prev === 25) setLoadingText("SYNCHRONIZING BESPOKE ASSETS...");
        if (prev === 55) setLoadingText("RENDERING HIGH-END INTERFACES...");
        if (prev === 85) setLoadingText("ALIGNING GRAPHIC GRIDS...");
        
        return prev + 1;
      });
    }, 12);

    // 2. Stat counters increment
    const duration = 1500;
    const steps = 50;
    const stepTime = duration / steps;
    let step = 0;

    const statsInterval = setInterval(() => {
      step++;
      setCompletedProjects(Math.min(Math.floor((24 / steps) * step), 24));
      setHappyClients(Math.min(Math.floor((18 / steps) * step), 18));
      setYearsExperience(Math.min(Math.floor((3 / steps) * step), 3));
      setWebsitesDesigned(Math.min(Math.floor((35 / steps) * step), 35));

      if (step >= steps) {
        clearInterval(statsInterval);
      }
    }, stepTime);

    // 3. Scroll listener
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearInterval(preloaderInterval);
      clearInterval(statsInterval);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const togglePlannerService = (serviceName: string) => {
    if (selectedPlannerServices.includes(serviceName)) {
      setSelectedPlannerServices(selectedPlannerServices.filter((s) => s !== serviceName));
    } else {
      setSelectedPlannerServices([...selectedPlannerServices, serviceName]);
    }
  };

  const services = [
    {
      id: "custom-web-design",
      title: "Custom Website Design",
      category: "design",
      icon: <LayoutTemplate className="w-6 h-6 text-yellow-500" />,
      desc: "Bespoke digital experiences matching your unique brand guidelines. Meticulous layouts, custom assets, and structural grids.",
      detailed: "Every single layout block is engineered from scratch. We combine asymmetrical grids, tailored typography hierarchies, and intentional spacing, guaranteeing your business stands out with immediate authority."
    },
    {
      id: "ui-ux-design",
      title: "UI/UX Design",
      category: "design",
      icon: <MousePointer className="w-6 h-6 text-emerald-400" />,
      desc: "Scientific screen architecture and user journey optimization. We map layouts based on user attention and accessibility.",
      detailed: "Comprehensive product design including detailed wireframing, high-fidelity UI systems, user flows, interactive prototypes, and custom components crafted with Figma and React."
    },
    {
      id: "landing-pages",
      title: "Landing Pages",
      category: "design",
      icon: <Workflow className="w-6 h-6 text-rose-500" />,
      desc: "High-density marketing landing pages engineered to boost visitor action and lower your cost-per-acquisition.",
      detailed: "Tailored specifically for campaigns, SaaS launches, or elite portfolios. We optimize psychological copy placement, visual call-to-actions, and interactive widgets."
    },
    {
      id: "ecommerce-websites",
      title: "E-commerce Websites",
      category: "development",
      icon: <Sparkles className="w-6 h-6 text-purple-400" />,
      desc: "Immersive digital storefronts with seamless checkouts, real-time cart synchronizations, and custom interactive selectors.",
      detailed: "Aesthetic shopping experiences optimized to maximize average cart value and purchase volume, utilizing fast headless and custom-coded solutions."
    },
    {
      id: "shopify-development",
      title: "Shopify Development",
      category: "development",
      icon: <Zap className="w-6 h-6 text-green-400" />,
      desc: "Custom Liquid styling, theme development, third-party App integration, and speed optimizations.",
      detailed: "Enjoy the raw administrative power of Shopify with a completely custom, responsive storefront tailored for luxury e-commerce and fast checkouts."
    },
    {
      id: "wordpress-development",
      title: "WordPress Development",
      category: "development",
      icon: <Layers className="w-6 h-6 text-blue-400" />,
      desc: "Robust WordPress builds built with super lightweight block architectures, ensuring seamless editorial capabilities.",
      detailed: "Flexible custom posts, high-security database schemas, and tailored templates that empower marketing teams to publish campaigns instantaneously."
    },
    {
      id: "webflow-development",
      title: "Webflow Development",
      category: "development",
      icon: <Cpu className="w-6 h-6 text-indigo-400" />,
      desc: "Pixel-perfect translations from raw interface designs into fully responsive, CMS-powered Webflow flagships.",
      detailed: "Clean, responsive styling with scroll-triggered visual animations and complex micro-interactions, completely ready for production handoff."
    },
    {
      id: "responsive-design",
      title: "Responsive Web Design",
      category: "design",
      icon: <Compass className="w-6 h-6 text-teal-400" />,
      desc: "Fluid layouts optimized specifically to look incredible across desktops, mobile viewports, and wide screens.",
      detailed: "We implement mobile-first media calculations, custom responsive grids, and strict touch-target scaling, ensuring zero functional compromises."
    },
    {
      id: "branding-identity",
      title: "Branding & Visual Identity",
      category: "design",
      icon: <Target className="w-6 h-6 text-orange-400" />,
      desc: "Prestige identity design. We build style guidelines, typography systems, and high-end brand books.",
      detailed: "Maison-level identity packages including strict color swatches, typographic hierarchy, spatial guidelines, and visual asset packages to achieve total coherence."
    },
    {
      id: "logo-design",
      title: "Logo Design",
      category: "design",
      icon: <Star className="w-6 h-6 text-amber-500" />,
      desc: "Iconic, minimalist vector marks, display wordmarks, and custom geometry representing your brand values.",
      detailed: "Crafting memorable emblems and custom typography designed for excellent legibility and premium impact across all print and screen sizes."
    },
    {
      id: "social-management",
      title: "Social Media Management",
      category: "marketing",
      icon: <Megaphone className="w-6 h-6 text-cyan-400" />,
      desc: "Curation and strategic planning of elegant social feeds, visual calendars, and cohesive post formats.",
      detailed: "Establish a beautiful brand tone across channels like Pinterest, Instagram, and LinkedIn with pre-scheduled campaigns and curated aesthetics."
    },
    {
      id: "social-design",
      title: "Social Media Design",
      category: "marketing",
      icon: <Layers className="w-6 h-6 text-pink-400" />,
      desc: "Dynamic, high-converting visual assets, presentation carousels, and engaging advertising templates.",
      detailed: "Custom layouts engineered to stop the scroll, utilizing premium gradients, beautiful product frames, and clear typography to drive engagement."
    },
    {
      id: "seo-optimization",
      title: "SEO Optimization",
      category: "marketing",
      icon: <Search className="w-6 h-6 text-yellow-600" />,
      desc: "Structured schema layouts, key phrase optimization, semantic markup, and technical search maps.",
      detailed: "Boost your organic footprint. We implement advanced search metadata, crawl schemas, and semantic page structures designed to secure top ranks."
    },
    {
      id: "speed-optimization",
      title: "Website Speed Optimization",
      category: "development",
      icon: <Clock className="w-6 h-6 text-sky-400" />,
      desc: "Performance analysis, image compression, lazy-loading triggers, and asset bundling to reach sub-second load times.",
      detailed: "We focus heavily on Core Web Vitals, achieving high PageSpeed scores to maximize visual engagement and dramatically decrease cart abandonment."
    },
    {
      id: "website-redesign",
      title: "Website Redesign",
      category: "design",
      icon: <Workflow className="w-6 h-6 text-violet-400" />,
      desc: "Modern transformations of legacy websites, upgrading visual styling, code structure, and conversion structures.",
      detailed: "Revitalize your online home. We replace outdated elements with fluid layouts, interactive galleries, and crisp brand typography."
    },
    {
      id: "conversion-optimization",
      title: "Conversion Optimization",
      category: "marketing",
      icon: <TrendingUp className="w-6 h-6 text-emerald-500" />,
      desc: "Funnel analyses, behavioral insights, clear pricing cards, and streamlined checkout sequences to boost results.",
      detailed: "We inspect layout leaks, simplify fields, and craft interactive forms to convert simple clicks into solid revenue streams."
    },
    {
      id: "website-maintenance",
      title: "Website Maintenance",
      category: "development",
      icon: <ShieldCheck className="w-6 h-6 text-slate-400" />,
      desc: "Technical support, security configurations, dependency upgrades, and rapid troubleshooting services.",
      detailed: "Keep peace of mind. We monitor code compliance, host speeds, domain mappings, and resolve visual anomalies with lightning speed."
    }
  ];

  const filteredServices = services.filter(
    (s) => serviceCategory === "all" || s.category === serviceCategory
  );

  return (
    <div className="min-h-screen bg-[#050505] text-[#E5E5E5] font-sans selection:bg-white/10 selection:text-white relative overflow-x-hidden">
      
      {/* 1. LOADING SCREEN / PRELOADER */}
      {loading && (
        <div className="fixed inset-0 bg-[#050505] z-50 flex flex-col justify-between p-8 md:p-16 transition-opacity duration-500 ease-out">
          <div className="flex justify-between items-center text-stone-500 font-mono text-[10px] tracking-widest uppercase">
            <span>KAIZEN DESIGN LABS</span>
            <span>PORTFOLIO v2.6</span>
          </div>
          <div className="space-y-4 max-w-xl">
            <div className="text-[10px] font-mono tracking-[0.2em] text-white/40 uppercase animate-pulse">
              {loadingText}
            </div>
            <div className="font-space text-4xl md:text-6xl text-white font-bold tracking-tighter flex items-baseline">
              {loadingPercent}%
            </div>
            <div className="w-full bg-white/5 h-[1px] relative overflow-hidden">
              <div 
                className="bg-white h-full transition-all duration-100 ease-out" 
                style={{ width: `${loadingPercent}%` }}
              ></div>
            </div>
          </div>
          <div className="text-stone-600 font-mono text-[9px] tracking-widest uppercase">
            CRAFTING HIGH-PERFORMANCE DIGITAL PRODUCTS. NO PLACEHOLDERS.
          </div>
        </div>
      )}

      {/* AMBIENT BACKGROUND GLOWS (IMMERSIVE LUXURY VISUALS) */}
      <div className="absolute top-0 left-1/4 w-[650px] h-[650px] ambient-glow-1 rounded-full pointer-events-none opacity-50 mix-blend-screen filter blur-[90px]"></div>
      <div className="absolute top-[25%] right-[10%] w-[550px] h-[550px] ambient-glow-2 rounded-full pointer-events-none opacity-30 mix-blend-screen filter blur-[120px]"></div>
      <div className="absolute bottom-[20%] left-[5%] w-[750px] h-[750px] ambient-glow-1 rounded-full pointer-events-none opacity-25 mix-blend-screen filter blur-[150px]"></div>

      {/* STICKY NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 py-5 px-4 md:px-12 flex justify-between items-center transition-all">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-serif text-lg font-bold text-white shadow-lg backdrop-blur-md">
            K
          </div>
          <div>
            <span className="font-space font-bold text-base tracking-wider text-white block leading-none">KAIZEN</span>
            <span className="text-[9px] text-stone-500 font-mono tracking-widest uppercase mt-1 block">DESIGN LABS • CREATIVE</span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-8 text-xs tracking-widest uppercase font-mono">
          <a href="#services" className="text-stone-400 hover:text-white transition duration-200">Capabilities</a>
          <a href="#about" className="text-stone-400 hover:text-white transition duration-200">About Studio</a>
          <a href="#projects" className="text-stone-400 hover:text-white transition duration-200">Featured Portfolios</a>
          <a href="#stats" className="text-stone-400 hover:text-white transition duration-200">Analytics</a>
          <a href="#faq" className="text-stone-400 hover:text-white transition duration-200">Philosophy FAQ</a>
        </nav>

        <a 
          href="#planner"
          className="bg-white hover:bg-neutral-200 text-neutral-950 font-mono font-bold text-xs uppercase tracking-widest px-6 py-3 transition duration-300 shadow-[0_0_15px_rgba(255,255,255,0.1)] rounded-sm"
          onMouseEnter={() => { setIsHovered(true); setCursorText("TALK"); }}
          onMouseLeave={() => { setIsHovered(false); setCursorText(""); }}
        >
          Project Planner →
        </a>
      </header>

      {/* HERO SECTION */}
      <section ref={heroRef} className="relative min-h-[90vh] flex flex-col justify-center px-4 md:px-12 max-w-7xl mx-auto py-20">
        <div className="space-y-8 max-w-5xl relative z-10">
          <span className="text-stone-400 text-xs font-mono tracking-[0.25em] uppercase block bg-white/5 border border-white/10 px-4 py-1.5 rounded-full w-fit backdrop-blur-md">
            PREMIUM DIGITAL EXPERIENCE & UX/UI DESIGN STUDIO
          </span>
          <h1 className="font-space text-5xl md:text-8xl text-white font-bold tracking-tighter leading-[0.95] bg-gradient-to-r from-white via-stone-100 to-stone-400 bg-clip-text text-transparent">
            Award-Winning <br/>
            <span className="italic font-light font-serif text-stone-300">Digital Experiences</span>
          </h1>
          <p className="text-stone-400 text-sm md:text-lg max-w-2xl font-light leading-relaxed">
            I build modern, high-performing websites, custom e-commerce storefronts, and tactile visual identities that help brands grow. Specializing in high-end UI/UX architecture, responsive optimization, and elite interaction design that captures conversion.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <a 
              href="#projects"
              className="bg-white hover:bg-neutral-200 text-neutral-950 font-mono font-bold text-xs uppercase tracking-widest px-8 py-4 text-center transition duration-300 shadow-[0_0_25px_rgba(255,255,255,0.15)] rounded-sm"
              onMouseEnter={() => { setIsHovered(true); setCursorText("VIEW"); }}
              onMouseLeave={() => { setIsHovered(false); setCursorText(""); }}
            >
              Explore Portfolio Roster
            </a>
            <a 
              href="#planner"
              className="border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-stone-300 font-mono text-xs uppercase tracking-widest px-8 py-4 text-center transition duration-300 backdrop-blur-md rounded-sm"
            >
              Launch Interactive Planner
            </a>
          </div>
        </div>

        {/* Floating high-performance metric panel */}
        <div className="absolute bottom-6 right-6 max-w-xs immersive-card p-5 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] hidden xl:block text-xs">
          <div className="flex gap-2 text-emerald-400 font-mono mb-2 items-center">
            <Zap className="w-4 h-4 animate-bounce" /> CORE WEB VITALS 100%
          </div>
          <p className="text-stone-400 font-light leading-relaxed">
            We code for sub-second speeds, optimizing media rendering and lazy-load bundles to guarantee high conversion retainment.
          </p>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-[#080808] border-y border-white/5 px-4 md:px-12 relative">
        <div className="absolute top-1/2 left-1/3 w-[450px] h-[450px] ambient-glow-2 rounded-full pointer-events-none opacity-40 filter blur-[120px]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="text-stone-500 text-xs font-mono tracking-widest uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full w-fit backdrop-blur-md">STUDIO CAPABILITIES</span>
              <h2 className="font-space text-4xl md:text-6xl text-white font-bold tracking-tight mt-3">Interactive Capabilities</h2>
              <p className="text-stone-400 text-sm mt-3 max-w-md font-light leading-relaxed">
                A highly cohesive suite of design and development solutions built to elevate business scaling.
              </p>
            </div>

            {/* Category selection bar */}
            <div className="flex flex-wrap gap-2 text-[10px] font-mono tracking-widest uppercase">
              {(["all", "design", "development", "marketing"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setServiceCategory(cat)}
                  className={`px-4 py-2 rounded-full border transition cursor-pointer ${
                    serviceCategory === cat
                      ? "bg-white text-black border-white font-bold"
                      : "bg-white/5 border-white/10 text-stone-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((ser) => (
              <div 
                key={ser.id}
                onClick={() => setSelectedService(ser.id)}
                className="group immersive-card p-6 rounded-xl hover:border-white/20 transition-all duration-500 cursor-pointer flex flex-col justify-between hover:-translate-y-1.5 shadow-lg relative overflow-hidden"
                onMouseEnter={() => { setIsHovered(true); setCursorText("MORE"); }}
                onMouseLeave={() => { setIsHovered(false); setCursorText(""); }}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                    {ser.icon}
                  </div>
                  <h3 className="text-lg font-space font-semibold text-white group-hover:text-stone-300 transition-colors duration-300">{ser.title}</h3>
                  <p className="text-stone-400 text-xs leading-relaxed font-light line-clamp-3">{ser.desc}</p>
                </div>
                <div className="text-[10px] text-stone-500 font-mono tracking-widest uppercase mt-6 flex items-center gap-1 group-hover:text-white transition-colors duration-300">
                  Examine Service <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT STUDIO SECTION */}
      <section id="about" className="py-24 px-4 md:px-12 max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-stone-500 text-xs font-mono tracking-widest uppercase block bg-white/5 border border-white/10 px-3 py-1 rounded-full w-fit backdrop-blur-md">THE DESIGN ARCHITECT</span>
            <h2 className="font-space text-4xl md:text-6xl text-white font-bold tracking-tight leading-none bg-gradient-to-r from-white to-stone-300 bg-clip-text text-transparent">
              Elevating Brand Authority Through Crafted Interfaces
            </h2>
            <p className="text-stone-400 text-sm font-light leading-relaxed">
              In a digital environment saturated with boring, templated squares, businesses struggle to make a lasting impression. Speed index delays, poor visual hierarchy, and generic layouts dilute brand value and directly hurt client acquisition.
            </p>
            <p className="text-stone-400 text-sm font-light leading-relaxed">
              I create modern, high-performing websites and digital experiences that help businesses establish an elite online presence, optimize user experience, and grow their brand value. Every interface represents bespoke layouts, fluid animations, and absolute speed metrics.
            </p>
            <div className="border-l-2 border-white/10 pl-6 space-y-4 py-2">
              <div>
                <h4 className="font-space font-semibold text-white text-sm">Design Craftsmanship First</h4>
                <p className="text-stone-500 text-xs mt-1">We align editorial typography, generous spacing, and smooth animations to construct beautiful digital products.</p>
              </div>
              <div>
                <h4 className="font-space font-semibold text-white text-sm">Conversion-Optimized Code</h4>
                <p className="text-stone-500 text-xs mt-1">Built with clean React architectures, responsive views, and Core Web Vitals optimized for search engine authority.</p>
              </div>
            </div>
          </div>

          {/* Aesthetic bento collage representing high end design */}
          <div className="immersive-card p-8 grid grid-cols-2 gap-4 relative rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.6)] overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.01] blur-2xl rounded-full"></div>
            
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl flex flex-col justify-between min-h-[160px] hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md">
              <Layers className="w-8 h-8 text-stone-400" />
              <div>
                <span className="text-stone-500 font-mono text-[10px] uppercase tracking-wider">GRID DESIGN</span>
                <span className="text-white font-space block text-lg font-bold mt-1">Symmetrical Layouts</span>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl flex flex-col justify-between min-h-[160px] hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md">
              <Cpu className="w-8 h-8 text-stone-400" />
              <div>
                <span className="text-stone-500 font-mono text-[10px] uppercase tracking-wider">CODER METRICS</span>
                <span className="text-white font-space block text-lg font-bold mt-1">100% Mobile Speeds</span>
              </div>
            </div>
            <div className="col-span-2 bg-white/5 border border-white/10 p-6 rounded-xl flex flex-col justify-between min-h-[160px] relative overflow-hidden hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md">
              <div className="absolute top-0 right-0 w-16 h-16 bg-white/[0.02] blur-xl rounded-full"></div>
              <Compass className="w-8 h-8 text-stone-400" />
              <div>
                <span className="text-stone-500 font-mono text-[10px] uppercase tracking-wider">CREATIVE MISSION</span>
                <span className="text-white font-space block text-xl font-bold mt-1">Empowering Ambitious Brands Worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS SECTION */}
      <section id="stats" className="bg-[#080808] py-24 border-y border-white/5 px-4 md:px-12 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] ambient-glow-1 rounded-full pointer-events-none opacity-30 filter blur-[120px]"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          <div className="space-y-2 p-4 bg-white/[0.02] border border-white/5 rounded-xl backdrop-blur-md hover:border-white/10 transition-colors duration-300">
            <span className="block font-space text-4xl md:text-6xl text-white font-bold tracking-tight bg-gradient-to-b from-white to-stone-400 bg-clip-text text-transparent">{completedProjects}+</span>
            <span className="text-stone-500 text-xs font-mono uppercase tracking-widest block pt-1">Projects Completed</span>
          </div>
          <div className="space-y-2 p-4 bg-white/[0.02] border border-white/5 rounded-xl backdrop-blur-md hover:border-white/10 transition-colors duration-300">
            <span className="block font-space text-4xl md:text-6xl text-white font-bold tracking-tight bg-gradient-to-b from-white to-stone-400 bg-clip-text text-transparent">{happyClients}+</span>
            <span className="text-stone-500 text-xs font-mono uppercase tracking-widest block pt-1">Happy Clients</span>
          </div>
          <div className="space-y-2 p-4 bg-white/[0.02] border border-white/5 rounded-xl backdrop-blur-md hover:border-white/10 transition-colors duration-300">
            <span className="block font-space text-4xl md:text-6xl text-white font-bold tracking-tight bg-gradient-to-b from-white to-stone-400 bg-clip-text text-transparent">{yearsExperience}+</span>
            <span className="text-stone-500 text-xs font-mono uppercase tracking-widest block pt-1">Years Experience</span>
          </div>
          <div className="space-y-2 p-4 bg-white/[0.02] border border-white/5 rounded-xl backdrop-blur-md hover:border-white/10 transition-colors duration-300">
            <span className="block font-space text-4xl md:text-6xl text-white font-bold tracking-tight bg-gradient-to-b from-white to-stone-400 bg-clip-text text-transparent">{websitesDesigned}+</span>
            <span className="text-stone-500 text-xs font-mono uppercase tracking-widest block pt-1">Websites Designed</span>
          </div>
        </div>
      </section>

      {/* PORTFOLIO GRID SECTION */}
      <section id="projects" className="py-24 px-4 md:px-12 max-w-7xl mx-auto relative">
        <div className="absolute top-[20%] right-0 w-[450px] h-[450px] ambient-glow-1 rounded-full pointer-events-none opacity-40 filter blur-[90px]"></div>
        
        <div className="mb-20 text-center space-y-3 relative z-10">
          <span className="text-stone-500 text-xs font-mono tracking-widest uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full w-fit mx-auto backdrop-blur-md">STUDIO ARCHIVE</span>
          <h2 className="font-space text-4xl md:text-6xl text-white font-bold tracking-tight">5 Prestige Portfolios</h2>
          <p className="text-stone-400 text-sm max-w-md mx-auto font-light leading-relaxed">
            Each card represents a live bespoke prototype build. Open to review custom casing details, roles, responsive setups, and client metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
          {PROJECTS.map(proj => (
            <div 
              key={proj.id}
              className="group immersive-card rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between hover:scale-[1.01] transition-all duration-500 relative"
              onMouseEnter={() => { setIsHovered(true); setCursorText("GO"); }}
              onMouseLeave={() => { setIsHovered(false); setCursorText(""); }}
            >
              {/* Card visual rendering */}
              <div className="aspect-video relative overflow-hidden bg-black/60">
                <img 
                  src={proj.image} 
                  alt={proj.brand} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
                
                {/* Project Scope badge */}
                <span className="absolute top-4 left-4 bg-white/10 backdrop-blur-md border border-white/15 text-white font-mono text-[9px] uppercase px-3 py-1.5 tracking-widest rounded-full">
                  {proj.classUspto}
                </span>
                
                {/* Overlay details */}
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-stone-400 text-[10px] font-mono uppercase tracking-widest block mb-1">{proj.category}</span>
                  <h3 className="font-space text-3xl text-white font-bold tracking-tight">{proj.brand}</h3>
                </div>
              </div>

              {/* Bottom detail buttons */}
              <div className="p-6 space-y-4 bg-white/[0.01]">
                <p className="text-stone-400 text-xs font-light leading-relaxed">
                  {proj.description}
                </p>

                <div className="border-t border-white/5 pt-4 flex flex-wrap gap-2">
                  {proj.services.map((ser, i) => (
                    <span key={i} className="bg-white/5 text-stone-400 font-mono text-[9px] uppercase px-2.5 py-1 rounded border border-white/5">
                      {ser}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 font-mono">
                  <button 
                    onClick={() => onSelectProject(proj.id, "demo")}
                    className="bg-white hover:bg-neutral-200 text-neutral-950 font-space font-bold text-xs uppercase tracking-widest py-3.5 text-center transition duration-300 rounded-sm shadow-[0_4px_15px_rgba(255,255,255,0.1)] cursor-pointer"
                  >
                    Live Demo →
                  </button>
                  <button 
                    onClick={() => onSelectProject(proj.id, "case-study")}
                    className="border border-white/10 bg-white/5 hover:bg-white/10 text-stone-300 font-space font-semibold text-xs uppercase tracking-widest py-3.5 text-center transition duration-300 rounded-sm cursor-pointer"
                  >
                    Case Study
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE AN AWARD-WINNING DESIGN AGENCY FAQ */}
      <section id="faq" className="py-28 bg-[#080808] border-t border-white/5 px-4 md:px-12 relative">
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] ambient-glow-2 rounded-full pointer-events-none opacity-30 filter blur-[100px]"></div>
        
        <div className="max-w-4xl mx-auto space-y-12 relative z-10">
          <div className="text-center space-y-3">
            <HelpCircle className="w-8 h-8 text-stone-400 mx-auto animate-pulse" />
            <span className="text-stone-500 text-xs font-mono tracking-widest uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full w-fit mx-auto backdrop-blur-md">STUDIO PRINCIPLES</span>
            <h2 className="font-space text-3xl md:text-4xl text-white font-bold tracking-tight">The Premium Web Philosophy</h2>
            <p className="text-stone-400 text-xs">How bespoke interactive interfaces drive commercial growth and brand loyalty.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs md:text-sm font-light leading-relaxed text-stone-400">
            <div className="space-y-3 bg-white/[0.02] border border-white/5 p-8 rounded-xl backdrop-blur-md hover:border-white/10 transition-all duration-300">
              <h4 className="font-space font-bold text-white text-base">Aesthetic Superiority</h4>
              <p className="text-stone-400 leading-relaxed font-light">
                First impressions dictate trust. A generic website tells visitors your products are generic. A custom-curated editorial interface instantly raises the perceived value of your services and supports premium retail pricing with zero friction.
              </p>
            </div>
            <div className="space-y-3 bg-white/[0.02] border border-white/5 p-8 rounded-xl backdrop-blur-md hover:border-white/10 transition-all duration-300">
              <h4 className="font-space font-bold text-white text-base">Technical Purity & Velocity</h4>
              <p className="text-stone-400 leading-relaxed font-light">
                Every millisecond of delay costs revenue. Standard builders inject excessive script bloat that slows down browsers and ranks poorly on Google. Our hand-crafted, clean React code ensures sub-second speeds, boosting user retention and organic visibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT PLANNER / CONSULTATION CONTACT FORM */}
      <section id="planner" className="py-24 px-4 md:px-12 max-w-4xl mx-auto relative">
        <div className="immersive-card p-8 md:p-16 rounded-2xl relative overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.6)]">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/[0.02] blur-3xl rounded-full"></div>
          
          <div className="text-center mb-12 space-y-3 relative z-10">
            <MessageSquare className="w-8 h-8 text-stone-400 mx-auto" />
            <span className="text-stone-500 text-xs font-mono tracking-widest uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full w-fit mx-auto backdrop-blur-md">PROJECT PLANNER</span>
            <h2 className="font-space text-3xl md:text-4xl text-white font-bold tracking-tight">Initiate Digital Craft</h2>
            <p className="text-stone-400 text-xs font-light max-w-md mx-auto leading-relaxed">
              Let's create a world-class experience for your brand. Select your required capabilities below.
            </p>
          </div>

          {contactSuccess ? (
            <div className="text-center py-12 space-y-4 relative z-10 font-mono text-xs">
              <CheckCircle2 className="w-12 h-12 text-stone-300 mx-auto" />
              <h3 className="font-space text-2xl text-white font-bold">Proposal Dispatched Successfully</h3>
              <p className="text-stone-400 text-xs max-w-md mx-auto font-light leading-relaxed">
                Thank you, {contactName}. I have received your brand specifications and queued your interactive requirements. Expect an invitation link and calendar invite within 12 hours.
              </p>
              <button 
                onClick={() => { setContactSuccess(false); setContactName(""); setContactEmail(""); setContactMsg(""); setSelectedPlannerServices([]); }}
                className="text-stone-400 hover:text-white font-mono text-xs underline cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form 
              onSubmit={(e) => { e.preventDefault(); if (contactName && contactEmail) setContactSuccess(true); }}
              className="space-y-6 text-xs font-mono relative z-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase text-stone-500 mb-2 font-semibold">Your Name</label>
                  <input 
                    type="text" 
                    required 
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 text-white px-4 py-3.5 focus:outline-none focus:border-white/30 rounded-lg focus:ring-1 focus:ring-white/20 transition-all font-mono placeholder:text-stone-600" 
                    placeholder="ALEX MORGAN"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-stone-500 mb-2 font-semibold">Inquiry Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 text-white px-4 py-3.5 focus:outline-none focus:border-white/30 rounded-lg focus:ring-1 focus:ring-white/20 transition-all font-mono placeholder:text-stone-600" 
                    placeholder="CLIENT@COMPANY.COM"
                  />
                </div>
              </div>

              {/* Interactive Services Picker */}
              <div className="bg-black/40 p-6 border border-white/10 rounded-lg space-y-4">
                <label className="block text-[10px] uppercase text-stone-500 font-semibold tracking-wider">SELECT REQUIRED CAPABILITIES</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    "Custom Web Design",
                    "UI/UX Design",
                    "Landing Pages",
                    "E-commerce Websites",
                    "Shopify Development",
                    "Webflow Development",
                    "Branding & Visual Identity",
                    "SEO Optimization",
                    "Speed Optimization",
                    "Website Redesign",
                    "Conversion Rate Optimization"
                  ].map((srv) => (
                    <button
                      key={srv}
                      type="button"
                      onClick={() => togglePlannerService(srv)}
                      className={`p-3 text-left border rounded-lg transition-all cursor-pointer text-[10px] leading-tight ${
                        selectedPlannerServices.includes(srv)
                          ? "bg-white text-black border-white font-bold"
                          : "bg-white/5 border-white/5 text-stone-400 hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      {srv}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase text-stone-500 mb-2 font-semibold">Brief Brand Ambition</label>
                <textarea 
                  rows={4} 
                  required
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 text-white p-4 focus:outline-none focus:border-white/30 rounded-lg focus:ring-1 focus:ring-white/20 transition-all font-mono placeholder:text-stone-600" 
                  placeholder="Describe your project, timeline, and goals..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-white hover:bg-neutral-200 text-neutral-950 font-space font-bold text-xs uppercase tracking-widest py-4 rounded-md transition duration-300 shadow-lg cursor-pointer"
                onMouseEnter={() => { setIsHovered(true); setCursorText("SEND"); }}
                onMouseLeave={() => { setIsHovered(false); setCursorText(""); }}
              >
                Send Secure Inquiry Transmission
              </button>
            </form>
          )}
        </div>
      </section>

      {/* SERVICE DETAILS MODAL POPUP */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-2xl max-w-lg w-full relative shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 text-stone-500 hover:text-white p-2 transition cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-5">
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center">
                {services.find(s => s.id === selectedService)?.icon}
              </div>
              <h3 className="font-space text-2xl text-white font-bold">{services.find(s => s.id === selectedService)?.title}</h3>
              <p className="text-stone-300 font-light text-sm leading-relaxed">
                {services.find(s => s.id === selectedService)?.detailed}
              </p>
              <button 
                onClick={() => setSelectedService(null)}
                className="mt-6 bg-white hover:bg-stone-200 text-black font-space font-semibold text-xs uppercase tracking-widest px-6 py-3 transition rounded-sm cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BACK TO TOP BUTTON */}
      {showBackToTop && (
        <button 
          onClick={handleBackToTop}
          className="fixed bottom-6 right-6 bg-white text-neutral-950 p-3 rounded-full shadow-2xl z-40 hover:bg-[#E5E5E5] hover:scale-110 transition cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-20 px-4 md:px-12 bg-[#030303] text-stone-500 text-xs relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/[0.01] blur-2xl rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-space font-bold text-lg tracking-wider text-white">KAIZEN LABS</span>
            </div>
            <p className="max-w-sm font-light leading-relaxed text-stone-400">
              Award-winning digital experience design for startups, high-converting e-commerce businesses, and enterprise platforms worldwide.
            </p>
          </div>
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-mono mb-4 font-semibold">RESOURCES</h4>
            <ul className="space-y-2">
              <li><a href="#projects" className="hover:text-white transition">Explore Portfolios</a></li>
              <li><a href="#services" className="hover:text-white transition">Capabilities</a></li>
              <li><a href="#faq" className="hover:text-white transition">Philosophy FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-mono mb-4 font-semibold">DIGITAL EXPERIENCE</h4>
            <p className="leading-relaxed font-light text-stone-600">
              Disclaimer: Every brand showcased (Vesper, Kera, Apex, Camber, Helios) represents a live custom interactive prototype build.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-16 pt-8 text-center text-[10px] text-stone-700 font-mono tracking-widest">
          © 2026 KAIZEN DESIGN LABS. ALL DIGITAL CRAFT VERIFIED.
        </div>
      </footer>

    </div>
  );
}

// Inline Close Icon helper
function X({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
