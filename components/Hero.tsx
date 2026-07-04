'use client';

import React, { useEffect, useRef } from 'react';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.8; // cinematic slow
    }
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/images/hero-section.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 px-6 md:px-12 max-w-[1600px] mx-auto text-center mt-16">
        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-light tracking-tight leading-[1.1] max-w-5xl mx-auto drop-shadow-lg">
          We believe in creating environments that enrich communities and nurture life.
        </h1>
      </div>
    </section>
  );
}