'use client';

import { motion } from 'framer-motion';

export const BackgroundGradient = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`pointer-events-none ${className}`}>
      
      {/* 1. Pink/Purple Orb (Top Left) */}
      <motion.div 
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-0 -left-[10%] w-[600px] h-[600px] rounded-full bg-fuchsia-600 blur-[100px] mix-blend-screen opacity-40"
      />

      {/* 2. Deep Blue Orb (Top Right) */}
      <motion.div 
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[200px] -right-[10%] w-[500px] h-[500px] rounded-full bg-indigo-600 blur-[120px] mix-blend-screen opacity-40"
      />

      {/* 3. Orange Orb (Middle - for Visualizers) */}
      <motion.div 
        animate={{
          scale: [1, 1.1, 1],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[800px] left-[20%] w-[600px] h-[500px] rounded-full bg-orange-600 blur-[130px] mix-blend-screen opacity-20"
      />
      
      {/* 4. Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </div>
  );
};