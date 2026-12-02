'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export function CinematicIntro() {
  const [showIntro, setShowIntro] = useState(true);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  const handleEnter = () => {
    setEntered(true);
    setTimeout(() => setShowIntro(false), 1600);
  };

  useEffect(() => {
    const onScroll = () => {
      if (showIntro && window.scrollY > 50) handleEnter();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [showIntro]);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-silaa-night"
        >
          {/* Ambient floating particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1 w-1 rounded-full bg-silaa-warm/30"
                style={{
                  left: `${15 + i * 14}%`,
                  top: `${20 + (i % 3) * 25}%`,
                }}
                animate={{
                  y: [0, -40, 0],
                  opacity: [0.2, 0.6, 0.2],
                }}
                transition={{
                  duration: 6 + i,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.5,
                }}
              />
            ))}
          </div>

          {/* Vignette glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(30,58,45,0.25) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: entered ? 0 : 0.5 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="mb-8 text-xs uppercase tracking-[0.3em] text-silaa-moss"
            >
              Jubilee Hills · Hyderabad
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20, letterSpacing: '0.5em' }}
              animate={{
                opacity: entered ? 0 : 1,
                y: entered ? -20 : 0,
                letterSpacing: '0.25em',
              }}
              transition={{
                duration: 1.4,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-serif text-6xl font-light text-silaa-cream md:text-8xl lg:text-9xl"
            >
              SILAA
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: entered ? 0 : 1, y: entered ? -10 : 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-4 font-serif text-xl italic text-silaa-warm/90 md:text-2xl"
            >
              The Garden Café
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: entered ? 0 : 0.6 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="mt-12 max-w-md text-sm leading-relaxed text-silaa-cream/50 md:text-base"
            >
              A place to slow down, gather, taste and listen.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: entered ? 0 : 1, y: entered ? -20 : 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              onClick={handleEnter}
              className="group mt-16 flex items-center gap-3 border border-silaa-moss/40 px-8 py-4 text-xs uppercase tracking-[0.2em] text-silaa-cream transition-all duration-500 hover:border-silaa-warm hover:bg-silaa-warm/10"
              data-cursor="open"
            >
              Enter the Garden
              <ArrowDown className="h-3 w-3 transition-transform duration-500 group-hover:translate-y-1" />
            </motion.button>
          </div>

          {/* Bottom scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: entered ? 0 : 0.3 }}
            transition={{ duration: 1, delay: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-[10px] uppercase tracking-[0.2em] text-silaa-moss"
            >
              Scroll to enter
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
