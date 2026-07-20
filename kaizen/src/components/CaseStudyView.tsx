import React from "react";
import { ArrowLeft, CheckCircle2, ChevronRight, Hash, Layers, Pocket, Sliders, Type } from "lucide-react";
import { CASE_STUDIES } from "../data";

interface CaseStudyViewProps {
  projectId: string;
  onBackToPortfolio: () => void;
  onLaunchDemo: () => void;
}

export default function CaseStudyView({ projectId, onBackToPortfolio, onLaunchDemo }: CaseStudyViewProps) {
  const caseStudy = CASE_STUDIES[projectId];

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-immersive-bg text-white flex flex-col items-center justify-center p-8">
        <p className="text-stone-400 font-mono mb-4">Case study record not found in system.</p>
        <button onClick={onBackToPortfolio} className="bg-white text-black px-6 py-3 rounded font-space font-semibold uppercase tracking-widest text-xs cursor-pointer">
          Return to Portfolio
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-immersive-bg text-stone-200 font-sans selection:bg-white/10 selection:text-white relative overflow-x-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-[15%] left-[10%] w-[500px] h-[500px] ambient-glow-1 rounded-full pointer-events-none opacity-40 filter blur-[120px]"></div>
      <div className="absolute top-[50%] right-[10%] w-[450px] h-[450px] ambient-glow-2 rounded-full pointer-events-none opacity-30 filter blur-[100px]"></div>

      {/* Top Banner Navigation */}
      <div className="sticky top-0 z-40 bg-[#050505]/85 backdrop-blur-md border-b border-white/5 py-4 px-4 md:px-12 flex justify-between items-center">
        <button 
          onClick={onBackToPortfolio}
          className="text-stone-400 hover:text-white text-xs uppercase tracking-widest font-mono flex items-center gap-2 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Portfolio
        </button>
        <div className="flex items-center gap-6">
          <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase hidden md:inline-block">
            STUDIO CASE ARCHIVE: {caseStudy.classUspto}
          </span>
          <button 
            onClick={onLaunchDemo}
            className="bg-white hover:bg-neutral-200 text-neutral-950 font-space font-bold text-xs uppercase tracking-widest px-5 py-2.5 transition rounded-sm cursor-pointer shadow-[0_4px_12px_rgba(255,255,255,0.1)]"
          >
            Launch Prototype Demo →
          </button>
        </div>
      </div>

      {/* Main Container */}
      <article className="max-w-5xl mx-auto px-4 py-16 space-y-24 md:py-24 relative z-10">
        
        {/* Header Section */}
        <header className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-stone-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              {caseStudy.year} CASE LOG
            </span>
            <span className="text-xs font-mono text-stone-500 border-l border-white/10 pl-3">
              {caseStudy.industry}
            </span>
          </div>
          <h1 className="font-space text-4xl md:text-7xl text-white font-bold tracking-tight leading-none">
            {caseStudy.brand} <br/>
            <span className="text-stone-400 font-light text-2xl md:text-5xl block mt-2">{caseStudy.title}</span>
          </h1>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/5 font-mono text-xs">
            <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg">
              <span className="text-stone-600 block mb-1 uppercase text-[10px] tracking-wider">ROLE / POSITION</span>
              <span className="text-stone-300 font-medium">{caseStudy.role}</span>
            </div>
            <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg">
              <span className="text-stone-600 block mb-1 uppercase text-[10px] tracking-wider">PROJECT SCOPE</span>
              <span className="text-white font-bold">{caseStudy.classUspto}</span>
            </div>
            <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg">
              <span className="text-stone-600 block mb-1 uppercase text-[10px] tracking-wider">YEAR DISPATCHED</span>
              <span className="text-stone-300 font-medium">{caseStudy.year}</span>
            </div>
            <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg">
              <span className="text-stone-600 block mb-1 uppercase text-[10px] tracking-wider">SERVICES DELIVERED</span>
              <span className="text-stone-300 font-medium text-[10px] leading-relaxed">{caseStudy.services.join(", ")}</span>
            </div>
          </div>
        </header>

        {/* SECTION 1: PROBLEM */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-stone-400" />
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-stone-400">01. The Problem</h2>
          </div>
          <div className="immersive-card p-8 rounded-2xl border border-white/5 shadow-xl">
            <p className="text-stone-300 font-light text-sm md:text-base leading-relaxed">
              {caseStudy.problem}
            </p>
          </div>
        </section>

        {/* SECTION 2: RESEARCH & DISCOVERY */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Hash className="w-5 h-5 text-stone-400" />
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-stone-400">02. Discovery & Research</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudy.research.map((res, i) => (
              <div key={i} className="bg-white/[0.02] border border-white/5 hover:border-white/10 p-8 rounded-xl relative transition duration-300 backdrop-blur-md">
                <span className="font-space text-stone-700 text-3xl font-black block mb-4">0{i+1}</span>
                <p className="text-stone-400 text-xs font-light leading-relaxed">{res}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: DESIGN PROCESS */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-stone-400" />
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-stone-400">03. The Design Process</h2>
          </div>
          <div className="border-l border-white/10 pl-6 md:pl-12 space-y-12 py-4">
            {caseStudy.designProcess.map((proc, i) => (
              <div key={i} className="relative">
                {/* Timeline node */}
                <span className="absolute -left-[31px] md:-left-[55px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-neutral-950"></span>
                <p className="text-stone-300 font-light text-sm leading-relaxed">{proc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: COLOR PALETTE & TYPOGRAPHY */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 border-y border-white/5 py-16">
          {/* Colors */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Pocket className="w-5 h-5 text-stone-400" />
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-stone-400">Color System</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {caseStudy.colors.map((color, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/[0.02] p-4 border border-white/5 rounded-xl backdrop-blur-md">
                  <div className="w-10 h-10 rounded border border-white/10 shadow-inner shrink-0" style={{ backgroundColor: color.hex }}></div>
                  <div className="font-mono text-[11px] truncate">
                    <span className="text-white block font-semibold truncate">{color.name}</span>
                    <span className="text-stone-500">{color.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Type className="w-5 h-5 text-stone-400" />
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-stone-400">Typography Pairing</h3>
            </div>
            <div className="space-y-4">
              {caseStudy.typography.map((typo, i) => (
                <div key={i} className="bg-white/[0.02] p-4 border border-white/5 rounded-xl space-y-1 backdrop-blur-md">
                  <span className="text-stone-500 text-[10px] uppercase tracking-widest font-mono block">ROLE: {typo.usage}</span>
                  <span className="text-white font-space text-lg font-bold block">{typo.fontName}</span>
                  <span className="text-stone-400 italic text-xs block font-mono">Sample: "{typo.sample}"</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: WIREFRAME BLUEPRINTS */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-stone-400" />
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-stone-400">04. Wireframe Blueprints</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudy.wireframes.map((wire, idx) => (
              <div key={idx} className="bg-white/[0.02] border border-white/5 p-6 rounded-xl space-y-4 backdrop-blur-md">
                <span className="text-[10px] text-stone-500 font-mono uppercase tracking-widest block font-bold">VIEWPORT GRID {idx+1}</span>
                <p className="text-stone-300 text-xs font-light leading-relaxed min-h-[50px]">{wire}</p>
                <div className="aspect-[4/3] bg-black/40 border border-white/5 rounded-lg flex flex-col justify-around p-4 select-none shadow-inner">
                  {/* Visual mockup of wireframe */}
                  <div className="border border-white/5 h-2 bg-white/5 rounded w-3/4"></div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="border border-white/5 h-8 bg-white/5 rounded"></div>
                    <div className="border border-white/5 h-8 bg-white/5 rounded"></div>
                  </div>
                  <div className="border border-white/5 h-2 bg-white/5 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: KEY COMPONENTS */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-stone-400" />
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-stone-400">05. Coded Interactive Components</h2>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {caseStudy.components.map((comp, idx) => (
              <li key={idx} className="flex items-start gap-3 bg-white/[0.02] p-4 border border-white/5 rounded-xl text-xs md:text-sm text-stone-300 font-light backdrop-blur-md">
                <CheckCircle2 className="w-5 h-5 text-stone-500 shrink-0 mt-0.5" />
                <span>{comp}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* SECTION 7: FINAL RESULT */}
        <section className="space-y-6 border-t border-white/5 pt-16">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-stone-400" />
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-stone-400">06. The Final Result</h2>
          </div>
          <div className="p-8 bg-white text-neutral-950 rounded-xl space-y-5 shadow-2xl relative overflow-hidden">
            <p className="text-base md:text-xl font-space font-medium leading-relaxed italic">
              "{caseStudy.finalResult}"
            </p>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pt-6 border-t border-stone-200">
              <span className="text-[10px] font-mono tracking-widest text-stone-500 uppercase font-semibold">STATUS: VERIFIED & ACTIVE</span>
              <button 
                onClick={onLaunchDemo}
                className="bg-black hover:bg-neutral-800 text-white font-space text-xs uppercase font-bold tracking-widest px-6 py-3.5 transition rounded-sm cursor-pointer shadow-lg"
              >
                Experience Live Demo Site →
              </button>
            </div>
          </div>
        </section>

      </article>

    </div>
  );
}
