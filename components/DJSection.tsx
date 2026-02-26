'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// UPDATED: Now using the .webm videos from the /videos/visualizer/ folder
const mixes = [
  { 
    id: 1, 
    title: 'R&B, Reggae, Soul Funk, Alternative Rock Mix / 2026 / tuNedOut', 
    genre: 'Multi-Genre', 
    duration: '43:59', 
    bpm: '90-120',
    url: 'https://www.youtube.com/watch?v=KCjSa2d-5xU',
    videoSrc: '/videos/visualizer/Abstract%20Effects.webm' 
  },
  { 
    id: 2, 
    title: 'House Music After Closing Time 👾🚀', 
    genre: 'House', 
    duration: '35:21', 
    bpm: '120-128',
    url: 'https://www.youtube.com/watch?v=tY2dQzH7bJc&t=2s',
    videoSrc: '/videos/visualizer/Orange%20(IG).webm' 
  },
  { 
    id: 3, 
    title: 'Deep House Mix for Lighting One Up 🌿😮‍💨', 
    genre: 'Deep House', 
    duration: '42:11', 
    bpm: '118-124',
    url: 'https://www.youtube.com/watch?v=ofyzK6ItF7A',
    videoSrc: '/videos/visualizer/Astroid%20Gradient.webm' 
  },
  { 
    id: 4, 
    title: 'No Techno or Death Metal Or whatever...', 
    genre: 'Alternative', 
    duration: '15:56', 
    bpm: 'N/A',
    url: 'https://www.youtube.com/watch?v=_8WFYHcW6zs',
    videoSrc: '/videos/visualizer/Jackin.webm' 
  },
  { 
    id: 5, 
    title: 'Deep Ambient Techno mix for Toddlers.', 
    genre: 'Ambient Techno', 
    duration: '35:28', 
    bpm: '120',
    url: 'https://www.youtube.com/watch?v=Q4dq7ZZt5xg&t=263s',
    videoSrc: '/videos/visualizer/CatsRAwesome.webm' 
  },
];

export const DJSection = () => {
  const [activeMix, setActiveMix] = useState<number | null>(null);

  // Helper to find the active video source
  const activeVideoSrc = mixes.find(m => m.id === activeMix)?.videoSrc;

  return (
    <section className="relative z-10 py-32 px-6 md:px-12 overflow-hidden min-h-[800px] flex items-center">
      
      {/* --- BACKGROUND VIDEO LAYER --- */}
      <AnimatePresence>
        {activeMix && activeVideoSrc && (
          <motion.div
            key="bg-video-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            {/* The Video */}
            <video
              src={activeVideoSrc}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Glass / Blur Overlay 
                - bg-black/60: Darkens the video so text pops
                - backdrop-blur-sm: Blurs it slightly for that 'glass' feel
            */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            
            {/* Extra Gradient for smoothness at edges */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-[#030014]" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT COLUMN: Spinning Vinyl Visual */}
        <div className="relative flex items-center justify-center h-[500px]">
          
          {/* Background Glow (Visible only when no video is playing) */}
          {!activeMix && (
            <motion.div 
              animate={{ opacity: 0.2 }}
              className="absolute w-[400px] h-[400px] bg-fuchsia-600 rounded-full blur-[100px]"
            />
          )}

          {/* The Vinyl Record */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ 
              repeat: Infinity, 
              duration: activeMix ? 2 : 8, 
              ease: "linear" 
            }}
            className="relative w-80 h-80 rounded-full bg-black border-4 border-neutral-800 shadow-2xl flex items-center justify-center overflow-hidden z-10"
          >
            <div className="absolute inset-0 rounded-full border-[40px] border-neutral-900/50" />
            <div className="absolute inset-0 rounded-full border-[80px] border-neutral-800/30" />
            
            <div className="w-28 h-28 bg-gradient-to-tr from-orange-500 to-purple-600 rounded-full flex items-center justify-center animate-pulse">
               <span className="font-black text-black text-sm tracking-widest">
                 tuNedOut
               </span>
            </div>
          </motion.div>

          {/* Equalizer Bars */}
          <div className="absolute bottom-0 flex gap-2 items-end h-20">
             {[...Array(10)].map((_, i) => (
               <motion.div 
                 key={i}
                 animate={{ height: activeMix ? [20, 80, 40, 100, 30] : 10 }}
                 transition={{ 
                   repeat: Infinity, 
                   duration: 0.5, 
                   delay: i * 0.1,
                   repeatType: "mirror" 
                 }}
                 className="w-3 bg-white/20 rounded-t-full"
               />
             ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Track List */}
        <div>
          <motion.h2 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-purple-800 mb-8"
          >
            DJ SETS
          </motion.h2>
          
          <p className="text-neutral-400 text-lg mb-10 max-w-md">
            Curating sonic landscapes for the digital age. Hover to preview the vibe.
          </p>

          <div className="space-y-4">
            {mixes.map((mix) => (
              <motion.a
                key={mix.id}
                href={mix.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                
                // HOVER HANDLERS
                onMouseEnter={() => setActiveMix(mix.id)}
                onMouseLeave={() => setActiveMix(null)}
                
                className="group relative block p-6 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/20 hover:border-white/20 transition-all cursor-pointer overflow-hidden backdrop-blur-sm"
              >
                <div className="relative z-10 flex justify-between items-center">
                  <div className="pr-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-fuchsia-400 transition-colors line-clamp-1">
                      {mix.title}
                    </h3>
                    <p className="text-sm text-neutral-500 mt-1">
                      {mix.genre} • {mix.bpm} BPM
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-xs font-mono text-neutral-600 group-hover:text-white transition-colors">
                      {mix.duration}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-black/50 flex items-center justify-center group-hover:scale-110 transition-transform text-white">
                      ▶
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
          
          <div className="mt-10">
            <a 
              href="https://www.youtube.com/@tuned0ut303"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 rounded-full bg-white text-black font-bold uppercase tracking-wider hover:bg-fuchsia-400 hover:text-white transition-colors"
            >
              Listen on YouTube
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};