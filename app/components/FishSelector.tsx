"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { Fish, fishes } from "../data/fishes";
import { Search, ChevronDown } from "lucide-react";
import { formatNumber } from "../lib/calculator";
import clsx from "clsx";

interface FishSelectorProps {
  selectedFish: Fish | null;
  onSelect: (fish: Fish) => void;
}

export default function FishSelector({ selectedFish, onSelect }: FishSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const filteredFishes = useMemo(() => {
    return fishes.filter((fish) =>
      fish.name.toLowerCase().includes(search.toLowerCase()) ||
      fish.location.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  // Group by location
  const groupedFishes = useMemo(() => {
    const groups: Record<string, Fish[]> = {};
    filteredFishes.forEach((fish) => {
      if (!groups[fish.location]) {
        groups[fish.location] = [];
      }
      groups[fish.location].push(fish);
    });
    return groups;
  }, [filteredFishes]);

  return (
    <div className="w-full relative" ref={dropdownRef}>
      <label 
        id="fish-selector-label"
        className="block text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide"
      >
        Select Fish:
      </label>
      
      <button
        aria-labelledby="fish-selector-label"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-[#13131f] border border-[#2d2d3d] text-left px-4 py-3 rounded-xl flex items-center justify-between hover:border-primary/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
      >
        <span className={clsx("font-medium", !selectedFish && "text-gray-500")}>
          {selectedFish ? `${selectedFish.name} (1/${formatNumber(selectedFish.baseRarity)})` : "-- Choose a fish --"}
        </span>
        <ChevronDown className={clsx("w-5 h-5 text-gray-400 transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-[#13131f] border border-[#2d2d3d] rounded-xl shadow-2xl max-h-96 overflow-y-auto custom-scrollbar glass-panel">
          <div className="sticky top-0 bg-[#13131f] p-2 border-b border-[#2d2d3d] z-10">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search fish or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#0a0a0f] border border-[#2d2d3d] rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white placeholder-gray-500"
                aria-label="Search for a fish"
              />
            </div>
          </div>

          <div role="listbox" className="py-2">
            {Object.keys(groupedFishes).length === 0 ? (
              <div className="px-4 py-3 text-gray-500 text-sm text-center">No fishes found</div>
            ) : (
              Object.entries(groupedFishes).map(([location, locationFishes]) => (
                <div key={location} className="mb-2">
                  <div className="px-4 py-1.5 text-xs font-bold text-primary uppercase tracking-wider bg-primary/5" role="presentation">
                    {location}
                  </div>
                  {locationFishes.map((fish) => (
                    <button
                      key={fish.id}
                      role="option"
                      aria-selected={selectedFish?.id === fish.id}
                      onClick={() => {
                        onSelect(fish);
                        setIsOpen(false);
                        setSearch("");
                      }}
                      className={clsx(
                        "w-full text-left px-4 py-2.5 text-sm hover:bg-primary/10 transition-colors flex items-center justify-between group focus:outline-none focus:bg-primary/20",
                        selectedFish?.id === fish.id && "bg-primary/20 text-primary"
                      )}
                    >
                      <span className="font-medium text-gray-200 group-hover:text-white">
                        {fish.name}
                      </span>
                      <span className="text-gray-500 text-xs group-hover:text-gray-300">
                        1/{formatNumber(fish.baseRarity)}
                      </span>
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
