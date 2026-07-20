import React, { useState } from "react";
import PortfolioHome from "./components/PortfolioHome";
import CaseStudyView from "./components/CaseStudyView";
import VelouraDemo from "./components/demos/VelouraDemo";
import LumineSkinDemo from "./components/demos/LumineSkinDemo";
import TitanNutritionDemo from "./components/demos/TitanNutritionDemo";
import RoastRepublicDemo from "./components/demos/RoastRepublicDemo";
import AurumAtelierDemo from "./components/demos/AurumAtelierDemo";
import { Product, CartItem } from "./types";

export default function App() {
  // Navigation States: 'portfolio' | 'case-study' | 'demo'
  const [viewMode, setViewMode] = useState<"portfolio" | "case-study" | "demo">("portfolio");
  const [activeProjectId, setActiveProjectId] = useState<string>("veloura");

  // Shared Persistent Cart State for demo shops
  const [cart, setCart] = useState<CartItem[]>([]);

  // Cart Helper functions
  const addToCart = (product: Product, size?: string, color?: string) => {
    setCart((prevCart) => {
      // Find matching item by ID AND size/color (if applicable)
      const existingItemIndex = prevCart.findIndex(
        (item) => 
          item.product.id === product.id && 
          item.selectedSize === size && 
          item.selectedColor === color
      );

      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += 1;
        return updatedCart;
      } else {
        return [...prevCart, { product, quantity: 1, selectedSize: size, selectedColor: color }];
      }
    });
  };

  const removeFromCart = (productId: string, size?: string) => {
    setCart((prevCart) => 
      prevCart.filter((item) => !(item.product.id === productId && item.selectedSize === size))
    );
  };

  const updateQuantity = (productId: string, quantity: number, size?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.selectedSize === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleSelectProject = (projectId: string, mode: "demo" | "case-study") => {
    // Clear cart when changing demo brand to keep product types separated and pristine
    setCart([]);
    setActiveProjectId(projectId);
    setViewMode(mode);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="app-root" className="min-h-screen bg-black">
      {/* 1. PORTFOLIO WEBSITE HOMEPAGE */}
      {viewMode === "portfolio" && (
        <PortfolioHome onSelectProject={handleSelectProject} />
      )}

      {/* 2. CASE STUDY PRESENTATION SCREEN */}
      {viewMode === "case-study" && (
        <CaseStudyView 
          projectId={activeProjectId} 
          onBackToPortfolio={() => setViewMode("portfolio")}
          onLaunchDemo={() => setViewMode("demo")}
        />
      )}

      {/* 3. BRAND DEMO SITE ROUTER */}
      {viewMode === "demo" && (
        <>
          {activeProjectId === "veloura" && (
            <VelouraDemo 
              onBackToPortfolio={() => setViewMode("portfolio")}
              onViewCaseStudy={() => setViewMode("case-study")}
              cart={cart}
              setCart={setCart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          )}

          {activeProjectId === "lumine-skin" && (
            <LumineSkinDemo 
              onBackToPortfolio={() => setViewMode("portfolio")}
              onViewCaseStudy={() => setViewMode("case-study")}
              cart={cart}
              setCart={setCart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          )}

          {activeProjectId === "titan-nutrition" && (
            <TitanNutritionDemo 
              onBackToPortfolio={() => setViewMode("portfolio")}
              onViewCaseStudy={() => setViewMode("case-study")}
              cart={cart}
              setCart={setCart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          )}

          {activeProjectId === "roast-republic" && (
            <RoastRepublicDemo 
              onBackToPortfolio={() => setViewMode("portfolio")}
              onViewCaseStudy={() => setViewMode("case-study")}
              cart={cart}
              setCart={setCart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          )}

          {activeProjectId === "aurum-atelier" && (
            <AurumAtelierDemo 
              onBackToPortfolio={() => setViewMode("portfolio")}
              onViewCaseStudy={() => setViewMode("case-study")}
              cart={cart}
              setCart={setCart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          )}
        </>
      )}
    </div>
  );
}
