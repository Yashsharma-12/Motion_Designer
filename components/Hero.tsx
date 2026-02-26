'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Hero = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useGSAP(() => {
    // START IMMEDIATELY (No delay) so it doesn't look empty
    const tl = gsap.timeline(); 

    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    })
    .from(subtitleRef.current, {
      y: 20,
      opacity: 0,
      duration: 1,
      ease: 'power2.out'
    }, "-=0.8");

  }, { scope: containerRef });

  return (
    // 1. bg-transparent: Lets the black from the parent show through
    // 2. z-10: Ensures text is ON TOP of any background layers
    <section ref={containerRef} className="h-screen w-full flex flex-col items-center justify-center bg-transparent text-white relative z-10">
      
      {/* 3. ORIGINAL TYPOGRAPHY RESTORED */}
      <h1 ref={titleRef} className="text-[12vw] font-black leading-none tracking-tighter uppercase text-center mix-blend-overlay opacity-80">
        Vedant <br /> Portfolio
      </h1>
      
      <p ref={subtitleRef} className="mt-8 text-xl font-medium tracking-wide uppercase text-neutral-400">
        Motion Designer & Visual Artist
      </p>
    </section>
  );
};

export default Hero;