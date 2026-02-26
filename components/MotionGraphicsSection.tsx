'use client';

import { useRef, useState, useEffect } from 'react';
import { 
  motion, 
  useMotionValue, 
  useSpring, 
  PanInfo, 
  AnimatePresence,
  useMotionValueEvent,
  animate 
} from 'framer-motion';

interface VideoItem {
  src: string;
  title: string;
}

// UPDATED: New list of WebM videos pointing to the "motion graphics" subfolder
// Spaces are replaced with %20 to ensure Next.js loads them correctly
const videos: VideoItem[] = [
  { src: '/videos/motion%20graphics/Moon%20from%20universe%201906.webm', title: 'Universe 1906 Moon' },
  { src: '/videos/motion%20graphics/Minimal%20Motion%20Graphics.webm', title: 'Minimal Motion' },
  { src: '/videos/motion%20graphics/Minimal%20Motion%20Graphics%20III.webm', title: 'Minimal Motion III' },
  { src: '/videos/motion%20graphics/Minimal%20Motion%20Graphics%20II.webm', title: 'Minimal Motion II' },
  { src: '/videos/motion%20graphics/Like,Share,Subscribe.webm', title: 'Social CTA' },
  { src: '/videos/motion%20graphics/LightBlueGradient.webm', title: 'Light Blue Gradient' },
  { src: '/videos/motion%20graphics/Interative%20Carousel.webm', title: 'Interactive Carousel' },
  { src: '/videos/motion%20graphics/Gradient%20Hero%20Panels.webm', title: 'Hero Panels' },
  { src: '/videos/motion%20graphics/Endotech%20Logo%20Animation.webm', title: 'Endotech Logo' },
  { src: '/videos/motion%20graphics/Carousal%202.webm', title: 'Carousel II' },
  { src: '/videos/motion%20graphics/Carausel,%20Map,%20Music%20Player.webm', title: 'UI Components' },
  { src: '/videos/motion%20graphics/Apple%20Logo-Themes.webm', title: 'Apple Themes' },
];

const CARD_WIDTH = 260; 
const GAP = 10; 

export const MotionGraphicsSection = () => {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [frontIndex, setFrontIndex] = useState(0);
   
  const count = videos.length;
  const radius = count > 0 
    ? Math.round((CARD_WIDTH + GAP) / 2 / Math.tan(Math.PI / count))
    : 0; 
  const anglePerCard = count > 0 ? 360 / count : 0;

  const rotation = useMotionValue(0);
   
  const smoothRotation = useSpring(rotation, {
    damping: 40,
    stiffness: 150, 
    mass: 1
  });

  const isDragging = useRef(false);
  const isHovered = useRef(false);
  const wheelTimeout = useRef<NodeJS.Timeout | null>(null);
  const autoplayTimer = useRef<NodeJS.Timeout | null>(null);

  // --- NAVIGATION CONTROLS ---
  const goToNext = () => {
    const currentRotation = rotation.get();
    const target = Math.round(currentRotation / anglePerCard) * anglePerCard - anglePerCard;
    animate(rotation, target, { type: "spring", stiffness: 80, damping: 40 });
    resetAutoplay();
  };

  const goToPrev = () => {
    const currentRotation = rotation.get();
    const target = Math.round(currentRotation / anglePerCard) * anglePerCard + anglePerCard;
    animate(rotation, target, { type: "spring", stiffness: 80, damping: 40 });
    resetAutoplay();
  };

  const snapToNearest = () => {
    const currentRotation = rotation.get();
    const snappedRotation = Math.round(currentRotation / anglePerCard) * anglePerCard;
    animate(rotation, snappedRotation, { type: "spring", stiffness: 80, damping: 40 });
  };

  // --- AUTO-ROTATE LOGIC ---
  const startAutoplay = () => {
    if (autoplayTimer.current) clearInterval(autoplayTimer.current);
    autoplayTimer.current = setInterval(() => {
      if (!isDragging.current && !isHovered.current) {
        const currentRotation = rotation.get();
        const target = Math.round(currentRotation / anglePerCard) * anglePerCard - anglePerCard;
        animate(rotation, target, { type: "spring", stiffness: 80, damping: 40 });
      }
    }, 3000); 
  };

  const resetAutoplay = () => {
    startAutoplay(); 
  };

  useEffect(() => {
    startAutoplay();
    return () => {
      if (autoplayTimer.current) clearInterval(autoplayTimer.current);
    };
  }, [anglePerCard]);

  // --- INTERACTION HANDLERS ---
  const handlePan = (event: PointerEvent, info: PanInfo) => {
    if (Math.abs(info.delta.x) > 1) isDragging.current = true;
    rotation.set(rotation.get() + info.delta.x * 0.8);
  };

  const handlePanEnd = (event: PointerEvent, info: PanInfo) => {
    setTimeout(() => { isDragging.current = false; }, 100);
    const velocity = info.velocity.x;
    const currentRotation = rotation.get();
    const predictedEnd = currentRotation + velocity * 0.05;
    const snappedEnd = Math.round(predictedEnd / anglePerCard) * anglePerCard;
    
    animate(rotation, snappedEnd, { type: "spring", stiffness: 80, damping: 40 });
    resetAutoplay();
  };

  const handleWheel = (e: React.WheelEvent) => {
    rotation.stop();
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      const newRotation = rotation.get() + e.deltaX * 0.5;
      rotation.set(newRotation);
      if (wheelTimeout.current) clearTimeout(wheelTimeout.current);
      wheelTimeout.current = setTimeout(() => {
        snapToNearest();
        resetAutoplay();
      }, 200);
    }
  };

  useMotionValueEvent(smoothRotation, "change", (latest) => {
    if (count === 0) return;
    const rawIndex = -latest / anglePerCard;
    const newIndex = (Math.round(rawIndex) % count + count) % count;
    if (newIndex !== frontIndex) setFrontIndex(newIndex);
  });

  return (
    <>
      <section className="relative z-10 py-32 overflow-hidden h-[900px] flex flex-col justify-center bg-transparent">
        
        <div className="text-center mb-16 relative z-20 pointer-events-none">
          <h2 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
            Motion Graphics
          </h2>
          <p className="mt-4 text-neutral-500 text-sm uppercase tracking-widest">
            {count} Projects • Drag to Spin
          </p>
        </div>

        <div 
          className="relative w-full max-w-7xl mx-auto"
          onMouseEnter={() => isHovered.current = true}
          onMouseLeave={() => isHovered.current = false}
        >
          {/* LEFT BUTTON */}
          <button 
            onClick={goToPrev}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-white hover:border-white/30 backdrop-blur-md transition-all active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>

          {/* RIGHT BUTTON */}
          <button 
            onClick={goToNext}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-white hover:border-white/30 backdrop-blur-md transition-all active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>

          {/* 3D RING */}
          <motion.div 
            className="relative w-full h-[600px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-none select-none"
            style={{
                perspective: '2000px', 
                perspectiveOrigin: '50% 50%' 
            }}
            onPan={handlePan}
            onPanEnd={handlePanEnd}
            onWheel={handleWheel}
          >
            <motion.div
              style={{ 
                rotateY: smoothRotation,
                rotateX: -15, 
                transformStyle: "preserve-3d",
              }}
              className="relative w-0 h-0 z-10"
            >
              {videos.map((video, index) => {
                const angle = index * anglePerCard;
                const isFrontCard = index === frontIndex;
                
                return (
                  <div
                    key={index}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${radius}px)`,
                      transformStyle: "preserve-3d",
                      width: `${CARD_WIDTH}px`,
                      height: `${CARD_WIDTH * 0.65}px`, 
                    }}
                  >
                    <motion.div 
                      className="w-full h-full rounded-xl overflow-hidden border bg-black/80 relative will-change-transform"
                      animate={{ 
                        scale: isFrontCard ? 1.1 : 1, 
                        y: isFrontCard ? -10 : 0, 
                        zIndex: isFrontCard ? 100 : 1,
                        borderColor: isFrontCard ? 'rgba(168, 85, 247, 0.8)' : 'rgba(255, 255, 255, 0.2)', 
                        boxShadow: isFrontCard ? '0 0 50px rgba(168, 85, 247, 0.6)' : '0 0 15px rgba(0,0,0,0.5)'
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      onClick={(e) => {
                        if (!isDragging.current) {
                          e.stopPropagation();
                          setActiveVideo(video);
                        }
                      }} 
                    >
                      <video
                        src={video.src}
                        autoPlay
                        muted
                        loop
                        playsInline
                        draggable={false}
                        onDragStart={(e) => e.preventDefault()}
                        className={`w-full h-full object-cover transition-opacity duration-500 pointer-events-none select-none ${isFrontCard ? 'opacity-100' : 'opacity-60'}`} 
                      />
                      
                      <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none">
                        <span className="text-white text-xs font-bold tracking-wide uppercase drop-shadow-md">
                          {video.title}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FULLSCREEN MODAL */}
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