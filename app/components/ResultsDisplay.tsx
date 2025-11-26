"use client";

import { Fish } from "../data/fishes";
import { CalculationResult, formatNumber, CalculationModel } from "../lib/calculator";
import { Info } from "lucide-react";
import clsx from "clsx";

interface ResultsDisplayProps {
  fish: Fish;
  result: CalculationResult;
  model: CalculationModel;
  setModel: (model: CalculationModel) => void;
}

export default function ResultsDisplay({ fish, result, model, setModel }: ResultsDisplayProps) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Selected Fish Info Card */}
      <div className="bg-[#13131f] border border-[#2d2d3d] rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center relative z-10">
          <div className="w-20 h-20 bg-[#0a0a0f] rounded-xl border border-[#2d2d3d] flex items-center justify-center shrink-0 shadow-inner">
            <span className="text-4xl" role="img" aria-label="Fish icon">🐟</span>
          </div>
          
          <div className="flex-1 space-y-2">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight">
              Selected Fish: <span className="text-purple-500 bg-clip-text bg-gradient-to-r from-secondary to-primary">{fish.name}</span>
            </h2>
            <div className="space-y-1">
              <p className="text-sm text-gray-400">
                <span className="text-primary font-bold">Location:</span> {fish.location}
              </p>
              <p className="text-sm text-gray-400">
                <span className="text-primary font-bold">Base Rarity:</span> 1/{formatNumber(fish.baseRarity)}
              </p>
              {fish.weightRange && (
                <p className="text-sm text-gray-400">
                  <span className="text-primary font-bold">Weight Range:</span> {fish.weightRange}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Probability Results */}
      <div className="bg-[#13131f] border border-[#2d2d3d] rounded-2xl p-6 md:p-8 relative">
        <h3 className="text-2xl font-black text-white mb-2 uppercase">Probability Results</h3>
        <p className="text-xs text-gray-400 italic mb-6 border-b border-[#2d2d3d] pb-4">
          Note: The exact RNG calculation is only known by the developer. These estimates use three different models:
        </p>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 md:pb-0" role="tablist" aria-label="Calculation Models">
          <button 
            role="tab"
            aria-selected={model === 'linear'}
            onClick={() => setModel('linear')}
            className={clsx(
              "px-6 py-2 rounded-lg text-xs font-bold uppercase whitespace-nowrap transition-all focus:outline-none focus:ring-2 focus:ring-primary",
              model === 'linear' 
                ? "bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]" 
                : "bg-[#0a0a0f] border border-[#2d2d3d] text-gray-500 hover:text-gray-300 hover:border-gray-500"
            )}
          >
            Linear (Optimistic)
          </button>
          <button 
            role="tab"
            aria-selected={model === 'realistic'}
            onClick={() => setModel('realistic')}
            className={clsx(
              "px-6 py-2 rounded-lg text-xs font-bold uppercase whitespace-nowrap transition-all focus:outline-none focus:ring-2 focus:ring-primary",
              model === 'realistic' 
                ? "bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]" 
                : "bg-[#0a0a0f] border border-[#2d2d3d] text-gray-500 hover:text-gray-300 hover:border-gray-500"
            )}
          >
            Realistic
          </button>
          <button 
            role="tab"
            aria-selected={model === 'conservative'}
            onClick={() => setModel('conservative')}
            className={clsx(
              "px-6 py-2 rounded-lg text-xs font-bold uppercase whitespace-nowrap transition-all focus:outline-none focus:ring-2 focus:ring-primary",
              model === 'conservative' 
                ? "bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]" 
                : "bg-[#0a0a0f] border border-[#2d2d3d] text-gray-500 hover:text-gray-300 hover:border-gray-500"
            )}
          >
            Conservative
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Adjusted Odds */}
          <div className="bg-[#0a0a0f] border border-[#2d2d3d] rounded-xl p-5 hover:border-primary/30 transition-colors group">
            <h4 className="text-xs font-bold text-primary uppercase mb-2">Adjusted Odds</h4>
            <div className="text-3xl font-black text-white mb-1 group-hover:neon-text transition-all">
              1/{formatNumber(Math.round(result.adjustedRarity))}
            </div>
            <p className="text-xs text-gray-500">
              Luck Multiplier: {result.luckMultiplier.toFixed(2)}x
            </p>
          </div>

          {/* 50% Chance */}
          <div className="bg-[#0a0a0f] border border-[#2d2d3d] rounded-xl p-5 hover:border-primary/30 transition-colors group">
            <h4 className="text-xs font-bold text-primary uppercase mb-2">50% Chance</h4>
            <div className="text-2xl font-black text-white mb-1 group-hover:neon-text transition-all">
              {result.timeFor50}
            </div>
            <p className="text-xs text-gray-500">
              {result.castsFor50.toLocaleString()} casts
            </p>
          </div>

          {/* 90% Chance */}
          <div className="bg-[#0a0a0f] border border-[#2d2d3d] rounded-xl p-5 hover:border-primary/30 transition-colors group">
            <h4 className="text-xs font-bold text-primary uppercase mb-2">90% Chance</h4>
            <div className="text-2xl font-black text-white mb-1 group-hover:neon-text transition-all">
              {result.timeFor90}
            </div>
            <p className="text-xs text-gray-500">
              {result.castsFor90.toLocaleString()} casts
            </p>
          </div>

          {/* 99% Chance */}
          <div className="bg-[#0a0a0f] border border-[#2d2d3d] rounded-xl p-5 hover:border-primary/30 transition-colors group">
            <h4 className="text-xs font-bold text-primary uppercase mb-2">99% Chance</h4>
            <div className="text-2xl font-black text-white mb-1 group-hover:neon-text transition-all">
              {result.timeFor99}
            </div>
            <p className="text-xs text-gray-500">
              {result.castsFor99.toLocaleString()} casts
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-[10px] text-gray-600 italic">
            These calculations are estimates based on community research. Actual results may vary.
          </p>
        </div>
      </div>
    </div>
  );
}
