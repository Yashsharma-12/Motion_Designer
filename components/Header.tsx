'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link'; // 1. IMPORT NEXT LINK
import { motion } from 'framer-motion';

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll to add a glass background when scrolling down
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/50 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* LOGO - Routes to Home */}
        <Link href="/">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-black tracking-tighter text-white cursor-pointer"
          >
            VEDANT<span className="text-fuchsia-500">.</span>
          </motion.div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center gap-8">
          {/* Note: Added the "/" before the hash so it routes back to the homepage if clicked from the Contact page */}
          <Link href="/#about-section" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">
            About
          </Link>
          <Link href="/#motion-graphics" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">
            Motion
          </Link>
          <Link href="/#visualizers" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">
            Visualizers
          </Link>
          <Link href="/#dj-section" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">
            DJ Sets
          </Link>
        </nav>

        {/* CONTACT BUTTON - Routes to /contact */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {/* 2. USE LINK FOR CONTACT PAGE */}
          <Link 
            href="/contact"
            className="px-6 py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 hover:border-fuchsia-500 text-sm font-bold text-white transition-all backdrop-blur-sm"
          >
            Contact Me
          </Link>
        </motion.div>

      </div>
    </header>
  );
};