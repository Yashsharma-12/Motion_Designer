'use client';

import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import { Header } from '../components/Header';
import { About } from '../components/About';
import { MotionGraphicsSection } from '../components/MotionGraphicsSection';
import { VisualizersSection } from '../components/VisualizersSection';
import { DJSection } from '../components/DJSection';
import { BackgroundGradient } from '../components/BackgroundGradient'; 
import { motion, AnimatePresence } from 'framer-motion';

// IMPORT THE INTRO GRID
// 1. Commented out Import
// import IntroGrid from '../components/IntroGrid'; 

export default function Home() {
  // 2. Changed default to TRUE so the page is scrollable immediately
  const [isIntroComplete, setIsIntroComplete] = useState(true);

  // Social Links
  const socials = [
    { 
      name: 'Instagram', 
      url: 'https://www.instagram.com/_.vedant__m/', // Updated Link
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      )
    },
    { 
      name: 'YouTube', 
      url: 'https://www.youtube.com/@tuned0ut303', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
        </svg>
      )
    },
    { 
      name: 'Behance', 
      url: 'https://www.behance.net/vedantmishra12', // Updated Link
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.129 1.467.129 1.467h-8.553c.106 2.542 1.675 3.262 3.512 3.262 1.364 0 2.501-.628 2.866-1.56h1.87zm-4.692-5.776h-4.992c.15-1.93 1.309-3.004 2.637-3.004 1.328 0 2.218.895 2.355 3.004zm-13.434 2.825h2.518c.954 0 1.635-.357 1.635-1.168 0-.911-.692-1.348-1.558-1.348h-2.595v2.516zm0-5.267h2.32c.791 0 1.391-.328 1.391-1.079 0-.779-.536-1.129-1.385-1.129h-2.326v2.208zm-2.6 11.218h2.898v-3.896h2.204c2.812 0 4.445 1.334 4.445 4.067 0 3.321-2.484 4.081-5.617 4.081h-3.93v-11.252h3.911c2.203 0 4.396.674 4.396 3.193 0 1.393-.82 2.39-2.115 2.836l2.062.062v-2.091h-5.071v3.004z"/>
        </svg>
      )
    },
  ];

  return (
    <div className={`min-h-screen bg-black text-white selection:bg-fuchsia-500 selection:text-white ${!isIntroComplete ? 'overflow-hidden h-screen' : ''}`}>
      
      {/* 0. INTRO GRID LAYER 
          - Only shows if intro is NOT complete.
          - Z-Index 100 ensures it sits on top of Header (z-50) and Hero.
      */}
      
      {/* 3. Commented out the Component Usage */}
      {/* <AnimatePresence>
        {!isIntroComplete && (
          <div className="relative z-[100]">
            <IntroGrid onComplete={() => setIsIntroComplete(true)} />
          </div>
        )}
      </AnimatePresence> 
      */}

      {/* 1. HEADER */}
      <Header />

      {/* 2. HERO LAYER */}
      <div className="fixed top-0 left-0 w-full h-screen z-0 flex flex-col justify-center bg-black">
        <Hero />
      </div>

      {/* 3. SCROLLING LAYER */}
      <main className="relative z-10 mt-[100vh] bg-[#030014] shadow-[0_-50px_100px_rgba(0,0,0,0.5)]">
        
        {/* Sticky Gradient */}
        <div className="sticky top-0 left-0 w-full h-screen z-0 overflow-hidden pointer-events-none">
           <BackgroundGradient className="w-full h-full" />
        </div>

        {/* Content Wrapper */}
        <div className="relative z-10 pb-20 pt-10 -mt-[100vh]">
          
          <div id="about-section">
            <About />
          </div>

          <div id="motion-graphics">
            <MotionGraphicsSection />
          </div>
          
          <div id="visualizers">
            <VisualizersSection />
          </div>

          <div id="dj-section">
            <DJSection />
          </div>

          {/* FOOTER */}
          <footer className="py-16 px-6 border-t border-white/5 bg-black/40 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
              
              <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                Let's create something amazing.
              </h3>

              {/* Social Icons Loop */}
              <div className="flex gap-6">
                {socials.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 flex items-center justify-center transition-colors group text-neutral-400 hover:text-white"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>

              <div className="text-center mt-4">
                <p className="text-sm text-neutral-500">
                  © 2026 Vedant Portfolio. All rights reserved.
                </p>
              </div>

            </div>
          </footer>

        </div>
      </main>
    </div>
  );
}