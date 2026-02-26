'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoItem {
  src: string;
  title: string;
}

// UPDATED: Now pointing to the /videos/visualizer/ folder
const videos: VideoItem[] = [
  { src: '/videos/visualizer/Universe%201906.webm', title: 'Universe 1906' },
  { src: '/videos/visualizer/Orange%20(IG).webm', title: 'Orange (IG)' },
  { src: '/videos/visualizer/LensWarp.webm', title: 'LensWarp' },
  { src: '/videos/visualizer/Jackin.webm', title: 'Jackin' },
  { src: '/videos/visualizer/CatsRAwesome.webm', title: 'CatsRAwesome' },
  { src: '/videos/visualizer/Astroid%20Gradient.webm', title: 'Astroid Gradient' },
  { src: '/videos/visualizer/Abstract%20Effects.webm', title: 'Abstract Effects' },
];

export const VisualizersSection = () => {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  return (
    <>
      <section className="relative z-10 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-right"
          >
            <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-l from-orange-400 to-pink-600">
              Visualizers
            </h2>
            <p className="mt-4 text-xl text-neutral-400 ml-auto max-w-2xl">
              Abstract loops, audio-reactive visuals, and 3D experiments.
            </p>
          </motion.div>

          {/* Masonry-style layout */}
          <div className="columns-1 md:columns-2 gap-8 space-y-8">
            {videos.map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="break-inside-avoid relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 cursor-pointer group"
                onClick={() => setActiveVideo(video)}
              >
                <video
                  src={video.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                />
                
                {/* Hover Overlay Icon */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                    ▶
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                <div className="absolute bottom-4 left-4 text-white text-sm font-bold tracking-wide">
                  {video.title}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FULLSCREEN MODAL OVERLAY */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-10"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setActiveVideo(null)}
                className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/30 backdrop-blur-md flex items-center justify-center text-white text-xl transition-colors cursor-pointer"
              >
                ✕
              </button>

              <video
                src={activeVideo.src}
                autoPlay
                controls
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};