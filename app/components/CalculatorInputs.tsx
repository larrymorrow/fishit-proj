"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { DEFAULT_LUCK_SOURCES, LuckSource } from "../lib/calculator";
import clsx from "clsx";

interface CalculatorInputsProps {
  luck: number;
  setLuck: (val: number) => void;
  castsPerHour: number;
  setCastsPerHour: (val: number) => void;
  onCalculate: () => void;
}

export default function CalculatorInputs({
  luck,
  setLuck,
  castsPerHour,
  setCastsPerHour,
  onCalculate,
}: CalculatorInputsProps) {
  const [showLuckHelper, setShowLuckHelper] = useState(false);
  const [luckSources, setLuckSources] = useState<LuckSource[]>(DEFAULT_LUCK_SOURCES);

  const toggleLuckSource = (id: string) => {
    const updatedSources = luckSources.map(source => 
      source.id === id ? { ...source, isActive: !source.isActive } : source
    );
    setLuckSources(updatedSources);
    
    // Recalculate total luck from sources
    const totalSourceLuck = updatedSources
      .filter(s => s.isActive)
      .reduce((acc, curr) => acc + curr.value, 0);
      
    // Update main luck input (optional: you might want to keep manual input separate)
    // For now, let's just add it to the manual input if the user wants? 
    // Or better, just set the luck value to the sum.
    setLuck(totalSourceLuck);
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="luck-input" className="block text-sm font-bold text-gray-300 uppercase tracking-wide">
            Your Luck (%):
          </label>
          <button
            onClick={() => setShowLuckHelper(!showLuckHelper)}
            className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 font-medium focus:outline-none focus:underline"
          >
            {showLuckHelper ? "Hide Luck Helper" : "Open Luck Helper"}
          </button>
        </div>
        
        <input
          id="luck-input"
          type="number"
          value={luck}
          onChange={(e) => setLuck(Number(e.target.value))}
          className="w-full bg-[#13131f] border border-[#2d2d3d] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-mono"
          placeholder="0"
          aria-describedby="luck-help"
        />
        <p id="luck-help" className="text-xs text-gray-500 mt-1.5 italic">
          Enter your total luck percentage (e.g., 1000 for 1000% luck)
        </p>

        {/* Luck Helper Section */}
        {showLuckHelper && (
          <div className="mt-4 p-4 bg-[#0a0a0f] rounded-xl border border-[#2d2d3d] animate-in fade-in slide-in-from-top-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase mb-3">Quick Add Luck Sources</h4>
            <div className="grid grid-cols-2 gap-2">
              {luckSources.map((source) => (
                <button
                  key={source.id}
                  onClick={() => toggleLuckSource(source.id)}
                  className={clsx(
                    "flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors border",
                    source.isActive 
                      ? "bg-primary/20 border-primary text-primary" 
                      : "bg-[#13131f] border-[#2d2d3d] text-gray-400 hover:border-gray-600"
                  )}
                >
                  <span>{source.name}</span>
                  <span>+{source.value}%</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="casts-input" className="block text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">
          Casts Per Hour:
        </label>
        <input
          id="casts-input"
          type="number"
          value={castsPerHour}
          onChange={(e) => setCastsPerHour(Number(e.target.value))}
          className="w-full bg-[#13131f] border border-[#2d2d3d] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-mono"
          placeholder="600"
          aria-describedby="casts-help"
        />
        <p id="casts-help" className="text-xs text-gray-500 mt-1.5 italic">
          Average number of casts you can make per hour
        </p>
      </div>

      <button
        onClick={onCalculate}
        className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/25 transform transition-all active:scale-[0.98] uppercase tracking-wider text-sm mt-4 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-[#0a0a0f]"
      >
        Calculate Chances
      </button>
    </div>
  );
}
