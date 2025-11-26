"use client";

import { useState, useEffect } from "react";
import FishSelector from "./components/FishSelector";
import CalculatorInputs from "./components/CalculatorInputs";
import ResultsDisplay from "./components/ResultsDisplay";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ContentSection from "./components/ContentSection";
import { Fish } from "./data/fishes";
import { calculateProbability, CalculationResult, CalculationModel } from "./lib/calculator";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [selectedFish, setSelectedFish] = useState<Fish | null>(null);
  const [luck, setLuck] = useState<number>(0);
  const [castsPerHour, setCastsPerHour] = useState<number>(600);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [model, setModel] = useState<CalculationModel>('conservative');

  // Recalculate when inputs change
  useEffect(() => {
    if (selectedFish) {
      const res = calculateProbability(selectedFish.baseRarity, luck, castsPerHour, model);
      setResult(res);
    }
  }, [selectedFish, luck, castsPerHour, model]);

  const handleCalculate = () => {
    if (selectedFish) {
      const res = calculateProbability(selectedFish.baseRarity, luck, castsPerHour, model);
      setResult(res);
      // Scroll to results on mobile
      const resultsElement = document.getElementById('results-section');
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 px-4 md:px-8 lg:px-12 max-w-7xl mx-auto w-full">
        {/* Hero Section */}
        <section id="calculator" className="mb-12 text-center relative scroll-mt-24">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10"></div>
          <h1 className="text-4xl md:text-7xl font-black text-white mb-4 tracking-tighter uppercase flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-4">
              <Sparkles className="w-12 h-12 text-secondary animate-pulse" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-secondary neon-text">
                Fish It Calculator
              </span>
            </div>
            <span className="text-xl md:text-3xl text-gray-500 font-bold bg-[#13131f] px-4 py-1 rounded-full border border-[#2d2d3d] shadow-lg">
              (Not Fisch)
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl font-light tracking-wide uppercase">
            Advanced Drop Rate & Luck Calculator
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Inputs */}
          <div className="lg:col-span-4 space-y-8">
            <div className="glass-panel p-6 rounded-2xl relative z-50">
              <FishSelector selectedFish={selectedFish} onSelect={setSelectedFish} />
            </div>

            <div className="glass-panel p-6 rounded-2xl relative z-40">
              <CalculatorInputs
                luck={luck}
                setLuck={setLuck}
                castsPerHour={castsPerHour}
                setCastsPerHour={setCastsPerHour}
                onCalculate={handleCalculate}
              />
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-8" id="results-section">
            {selectedFish && result ? (
              <ResultsDisplay 
                fish={selectedFish} 
                result={result} 
                model={model}
                setModel={setModel}
              />
            ) : (
              <div className="h-full min-h-[400px] glass-panel rounded-2xl flex flex-col items-center justify-center text-center p-8 border-dashed border-2 border-[#2d2d3d]">
                <div className="w-24 h-24 bg-[#13131f] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-primary/10">
                  <span className="text-5xl opacity-50" role="img" aria-label="Fishing pole">🎣</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Ready to Calculate</h3>
                <p className="text-gray-500 max-w-md">
                  Select a fish from the list and enter your stats to see your drop chances.
                </p>
              </div>
            )}
          </div>
        </div>

        <ContentSection />
      </main>

      <Footer />
    </div>
  );
}
