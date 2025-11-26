"use client";

import { Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-md border-b border-[#2d2d3d]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Sparkles className="w-6 h-6 text-secondary group-hover:animate-spin-slow" />
          <span className="font-black text-xl tracking-tight text-white uppercase">
            Fish <span className="text-primary">It</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#calculator" className="text-sm font-bold text-gray-300 hover:text-white transition-colors uppercase tracking-wide">
            Calculator
          </Link>
          <Link href="#how-to-use" className="text-sm font-bold text-gray-300 hover:text-white transition-colors uppercase tracking-wide">
            How to Use
          </Link>
          <Link href="#benefits" className="text-sm font-bold text-gray-300 hover:text-white transition-colors uppercase tracking-wide">
            Benefits
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#0a0a0f] border-b border-[#2d2d3d] p-4 space-y-4">
          <Link 
            href="#calculator" 
            className="block text-sm font-bold text-gray-300 hover:text-white uppercase"
            onClick={() => setIsMenuOpen(false)}
          >
            Calculator
          </Link>
          <Link 
            href="#how-to-use" 
            className="block text-sm font-bold text-gray-300 hover:text-white uppercase"
            onClick={() => setIsMenuOpen(false)}
          >
            How to Use
          </Link>
          <Link 
            href="#benefits" 
            className="block text-sm font-bold text-gray-300 hover:text-white uppercase"
            onClick={() => setIsMenuOpen(false)}
          >
            Benefits
          </Link>
        </div>
      )}
    </header>
  );
}
