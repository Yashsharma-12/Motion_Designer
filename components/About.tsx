'use client';

import { motion } from 'framer-motion';
import Image from 'next/image'; // Make sure to import Next Image

export const About = () => {
  return (
    <section className="relative z-10 py-24 px-6 md:px-12 max-w-7xl mx-auto">
      
      {/* Grid Layout: Text on Left, Visual/Image on Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT COLUMN: Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-bold tracking-widest text-fuchsia-500 uppercase mb-4">
            About Me
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Crafting digital experiences through <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Motion & Code.</span>
          </h3>
          <p className="text-neutral-400 text-lg leading-relaxed mb-8">
            I am a multidisciplinary designer and developer passionate about bridging the gap between design and engineering. 
            I specialize in creating immersive web experiences, 3D motion graphics, and interactive user interfaces that tell a story.
          </p>

          {/* Stats / Highlights */}
          <div className="flex gap-10 border-t border-white/10 pt-8">
            <div>
              <p className="text-3xl font-bold text-white">3+</p>
              <p className="text-xs text-neutral-500 uppercase tracking-wider mt-1">Years Exp.</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">50+</p>
              <p className="text-xs text-neutral-500 uppercase tracking-wider mt-1">Projects</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-xs text-neutral-500 uppercase tracking-wider mt-1">Passion</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[400px] w-full bg-neutral-900 rounded-2xl overflow-hidden border border-white/10 group"
        >
          {/* Profile Picture */}
          <Image
            src="/photos/profile%20picture.jpeg" // %20 handles the space in the filename safely
            alt="Vedant Profile"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          
          {/* Decorative Glows Overlay - Placed z-10 so they cast a slight tint over the image corners */}
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-600 rounded-full blur-[80px] opacity-40 mix-blend-screen z-10 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-600 rounded-full blur-[80px] opacity-40 mix-blend-screen z-10 pointer-events-none" />
        </motion.div>

      </div>
    </section>
  );
};