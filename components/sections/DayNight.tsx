'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, MoveHorizontal } from 'lucide-react';
import { RevealText } from '@/components/Reveal';

export function DayNight() {
  const [splitPercent, setSplitPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updateSplit = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(0, Math.min(100, percent)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    updateSplit(e.clientX);
  };

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (isDragging.current) updateSplit(e.clientX);
    };
    const onPointerUp = () => {
      isDragging.current = false;
    };
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [updateSplit]);

  const isDay = splitPercent > 50;

  return (
    <section className="relative bg-silaa-charcoal py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6 text-center md:px-10">
        <RevealText delay={0.1}>
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-silaa-warm/70">
            One Garden · Two Moods
          </p>
        </RevealText>
        <RevealText delay={0.2}>
          <h2 className="font-serif text-5xl font-light leading-none text-silaa-cream md:text-7xl lg:text-8xl">
            One garden.
            <br />
            <span className="italic text-silaa-warm">Two moods.</span>
          </h2>
        </RevealText>
        <RevealText delay={0.4}>
          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-silaa-cream/50 md:text-base">
            Drag to move between day and night. From fresh morning light to warm evening glow.
          </p>
        </RevealText>
      </div>

      {/* Interactive slider */}
      <div className="mx-auto mt-16 max-w-7xl px-6 md:px-10">
        <div
          ref={containerRef}
          onPointerDown={onPointerDown}
          className="relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden select-none md:aspect-[21/9]"
        >
          {/* Night (base layer) */}
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/14513890/pexels-photo-14513890.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt="Warmly lit outdoor restaurant with cozy seating at night"
              className="h-full w-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 bg-silaa-night/30" />
            {/* Night label */}
            <div className="absolute right-6 top-6 flex items-center gap-2 text-silaa-cream/80">
              <Moon className="h-4 w-4" />
              <span className="text-xs uppercase tracking-[0.2em]">Night</span>
            </div>
          </div>

          {/* Day (clipped overlay) */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/36590022/pexels-photo-36590022.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt="Garden café in natural daylight surrounded by lush plants"
              className="h-full w-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 bg-silaa-warm/5" />
            {/* Day label */}
            <div className="absolute left-6 top-6 flex items-center gap-2 text-silaa-cream/80">
              <Sun className="h-4 w-4" />
              <span className="text-xs uppercase tracking-[0.2em]">Day</span>
            </div>
          </div>

          {/* Divider handle */}
          <div
            className="absolute inset-y-0 z-20 w-0.5 bg-silaa-cream/40"
            style={{ left: `${splitPercent}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-silaa-cream/30 bg-silaa-night/60 backdrop-blur-md">
              <MoveHorizontal className="h-5 w-5 text-silaa-cream/80" />
            </div>
          </div>

          {/* Atmospheric text overlay */}
          <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
            <motion.p
              key={isDay ? 'day' : 'night'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-serif text-2xl italic text-silaa-cream/80 md:text-3xl"
            >
              {isDay ? 'Fresh mornings, garden light' : 'Warm evenings, live music'}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
