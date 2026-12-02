'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Reveal, RevealText, StaggerGroup, StaggerItem } from '@/components/Reveal';
import { events } from '@/data/events';

const SOUNDWAVE_BARS = Array.from({ length: 40 }, (_, i) => ({
  h0: 20 + ((i * 7) % 20),
  h1: 60 + ((i * 13) % 80),
  duration: 1.5 + ((i * 3) % 10) / 10,
}));

export function SilaaSessions() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const headlineY = useTransform(scrollYProgress, [0, 0.5], [80, -80]);

  return (
    <section
      id="sessions"
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-silaa-night py-32 md:py-48"
    >
      {/* Atmospheric background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.pexels.com/photos/1652299/pexels-photo-1652299.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Night music performance with warm candlelight ambiance"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-silaa-night via-silaa-night/80 to-silaa-night" />
      </motion.div>

      {/* Warm light particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-2 w-2 rounded-full bg-silaa-warm/20"
            style={{
              left: `${10 + i * 11}%`,
              top: `${15 + (i % 4) * 22}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 5 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      {/* Soundwave visualization */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="flex items-center gap-1 opacity-10">
          {SOUNDWAVE_BARS.map((bar, i) => (
            <motion.div
              key={i}
              className="w-1 bg-silaa-warm"
              animate={{
                height: [
                  `${bar.h0}px`,
                  `${bar.h1}px`,
                  `${bar.h0}px`,
                ],
              }}
              transition={{
                duration: bar.duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.05,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-6 md:px-10">
        <div className="text-center">
          <RevealText delay={0.1}>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-silaa-warm/70">
              The Sound
            </p>
          </RevealText>
          <motion.div style={{ y: headlineY }}>
            <RevealText delay={0.2}>
              <h2 className="font-serif text-5xl font-light leading-none text-silaa-cream md:text-7xl lg:text-8xl">
                SILAA
                <br />
                <span className="italic text-silaa-warm">Sessions</span>
              </h2>
            </RevealText>
          </motion.div>
          <RevealText delay={0.4}>
            <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-silaa-cream/50 md:text-base">
              Live music, open jams, and curated evenings. When the sun sets, the garden listens.
            </p>
          </RevealText>
        </div>

        {/* Event cards */}
        <div className="mt-20">
          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {events.map((event) => (
              <StaggerItem key={event.title}>
                <div
                  className="group relative overflow-hidden border border-silaa-forest/40 bg-silaa-charcoal/60 backdrop-blur-sm transition-all duration-500 hover:border-silaa-warm/40"
                  data-cursor="view"
                >
                  {/* Event image */}
                  {event.image && (
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={event.image}
                        alt={event.title}
                        className="h-full w-full object-cover opacity-50 transition-all duration-700 group-hover:scale-110 group-hover:opacity-70"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-silaa-charcoal to-transparent" />
                      <span className="absolute left-4 top-4 border border-silaa-warm/30 bg-silaa-night/60 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-silaa-warm backdrop-blur-sm">
                        {event.tag}
                      </span>
                    </div>
                  )}

                  <div className="p-6">
                    <h3 className="font-serif text-2xl text-silaa-cream transition-colors duration-300 group-hover:text-silaa-warm">
                      {event.title}
                    </h3>
                    <div className="mt-3 flex items-center gap-3 text-xs text-silaa-cream/50">
                      <span className="uppercase tracking-[0.1em]">{event.date}</span>
                      <span className="text-silaa-moss">·</span>
                      <span>{event.time}</span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-silaa-cream/50">
                      {event.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <Reveal delay={0.3}>
          <div className="mt-16 text-center">
            <p className="text-xs text-silaa-cream/30">
              Event schedules are indicative. Follow SILAA for confirmed dates and line-ups.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
