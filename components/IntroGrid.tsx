'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const IntroGrid = ({ onComplete }: { onComplete: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(true);

  // Your EXACT filenames
  const videos = [
    '/videos/abstract effects.mp4',
    '/videos/astroid gradient.mp4',
    '/videos/catsrawesome.mp4',
    '/videos/jackin.mp4',
    '/videos/LensWarp.mp4',
    '/videos/SAAS Glass Panel.mp4',
    '/videos/orange (IG).mp4',
    '/videos/universe 1906.mp4',
    '/videos/Minimal Motion Graphics.mp4',
    '/videos/Carausel, Map, Music Player.mp4',
    '/videos/Carousal 2.mp4',
    '/videos/gradient 2.mp4',
    '/videos/Gradient Hero Panels.mp4',
    '/videos/Interative Carousel.mp4',
    '/videos/lightbluegradient.mp4',
    '/videos/Text Slider.mp4',
  ];

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setShow(false);
        onComplete();
      }
    });

    // 1. Enter Animation
    tl.from('.grid-item', {
      scale: 0,
      opacity: 0,
      duration: 1,
      stagger: {
        amount: 0.5,
        grid: [4, 4],
        from: 'center'
      },
      ease: 'back.out(1.7)',
    });

    // 2. Pause
    tl.to({}, { duration: 3.0 });

    // 3. Exit Animation
    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut'
    });

  }, { scope: containerRef });

  if (!show) return null;

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4" 
    >
      {/* Added 'gap-4' for space between videos.
         The parent 'p-4' adds space around the outside.
      */}
      <div className="grid grid-cols-4 gap-4 w-full h-full">
        {videos.map((videoSrc, index) => (
          <div 
            key={index} 
            /* Added 'rounded-xl' for smooth corners */
            className="grid-item relative w-full h-full overflow-hidden bg-neutral-900 rounded-xl"
          >
            <video
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
              className="object-cover w-full h-full absolute inset-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default IntroGrid;