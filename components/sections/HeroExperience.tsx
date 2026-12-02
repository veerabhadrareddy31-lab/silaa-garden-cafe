'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';

export function HeroExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.6, 0.9]);
  const textY = useTransform(scrollYProgress, [0, 0.5], ['0%', '100%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
      id="hero"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        {/* Using next/image would be ideal, but we need a plain img for parallax */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.pexels.com/photos/36590022/pexels-photo-36590022.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Lush garden café surrounded by tropical plants and trees"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Cinematic dark overlay */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 z-10 bg-gradient-to-b from-silaa-night/40 via-silaa-night/30 to-silaa-night"
      />

      {/* Ambient leaf decorations */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[8%] top-[15%] h-32 w-32 rounded-full bg-silaa-garden/10 blur-2xl"
        />
        <motion.div
          animate={{ y: [0, 30, 0], x: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[5%] bottom-[20%] h-40 w-40 rounded-full bg-silaa-warm/5 blur-3xl"
        />
      </div>

      {/* Hero text */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="mb-6 text-xs uppercase tracking-[0.35em] text-silaa-warm/80 md:text-sm"
        >
          Step Outside · Step Into
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-7xl font-light leading-none text-silaa-cream md:text-[10rem] lg:text-[12rem]"
        >
          SILAA
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="mt-2 font-serif text-2xl italic text-silaa-warm/90 md:text-4xl"
        >
          The Garden Café
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          onClick={() =>
            document
              .querySelector('#experience')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
          className="group mt-12 flex items-center gap-3 border border-silaa-cream/20 bg-silaa-night/20 px-8 py-4 text-xs uppercase tracking-[0.2em] text-silaa-cream backdrop-blur-sm transition-all duration-500 hover:border-silaa-warm hover:bg-silaa-warm/10"
          data-cursor="open"
        >
          Explore SILAA
          <ArrowDown className="h-3 w-3 transition-transform duration-500 group-hover:translate-y-1" />
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <div className="h-12 w-px bg-gradient-to-b from-transparent to-silaa-cream/40" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-silaa-cream/40">
            Scroll
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
