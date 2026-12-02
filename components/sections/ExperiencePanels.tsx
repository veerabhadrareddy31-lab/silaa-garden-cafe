'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal, RevealText } from '@/components/Reveal';

const experiences = [
  {
    id: 'garden',
    label: 'The Garden',
    headline: 'Leave the city behind.',
    body: 'Greenery, natural light, open space. A refreshing atmosphere with intimate seating tucked among the plants. This is where Hyderabad pauses.',
    image:
      'https://images.pexels.com/photos/36590015/pexels-photo-36590015.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Tranquil outdoor café surrounded by lush tropical plants and trees',
    icon: '🌿',
  },
  {
    id: 'table',
    label: 'The Table',
    headline: 'Come hungry. Stay longer.',
    body: 'Vegetarian food, desserts, beverages, shared moments. Every plate is designed for the garden — fresh, seasonal, and made to be shared.',
    image:
      'https://images.pexels.com/photos/18058349/pexels-photo-18058349.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Plated vegetarian meal with fresh sprouts and creamy sauce',
    icon: '🍽',
  },
  {
    id: 'sound',
    label: 'The Sound',
    headline: 'SILAA Sessions.',
    body: 'Live music, open jams, and curated performances. Warm evenings, intimate acoustics, and the sound of the garden after dark.',
    image:
      'https://images.pexels.com/photos/2735037/pexels-photo-2735037.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Intimate musical gathering under string lights',
    icon: '🎵',
  },
];

export function ExperiencePanels() {
  return (
    <section id="experience" className="relative bg-silaa-night">
      {/* Section intro */}
      <div className="mx-auto max-w-5xl px-6 py-32 text-center md:py-48">
        <RevealText delay={0.1}>
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-silaa-warm/70">
            The SILAA Experience
          </p>
        </RevealText>
        <RevealText delay={0.2}>
          <h2 className="font-serif text-4xl font-light leading-tight text-silaa-cream md:text-6xl lg:text-7xl">
            Three worlds,
            <br />
            <span className="italic text-silaa-warm">one garden.</span>
          </h2>
        </RevealText>
        <RevealText delay={0.4}>
          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-silaa-cream/50 md:text-base">
            Step through greenery. Find your table. Listen to the evening unfold.
          </p>
        </RevealText>
      </div>

      {/* Alternating panels */}
      <div className="space-y-0">
        {experiences.map((exp, i) => (
          <ExperiencePanel key={exp.id} exp={exp} index={i} />
        ))}
      </div>
    </section>
  );
}

function ExperiencePanel({
  exp,
  index,
}: {
  exp: (typeof experiences)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);
  const textY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const isReverse = index % 2 === 1;

  return (
    <div
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Image side */}
      <div
        className={`absolute inset-0 z-0 ${isReverse ? '' : ''}`}
      >
        <motion.div style={{ y, scale }} className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={exp.image}
            alt={exp.alt}
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div
          className={`absolute inset-0 ${
            isReverse
              ? 'bg-gradient-to-l from-silaa-night via-silaa-night/70 to-transparent'
              : 'bg-gradient-to-r from-silaa-night via-silaa-night/70 to-transparent'
          }`}
        />
        <div className="absolute inset-0 bg-silaa-night/20" />
      </div>

      {/* Text side */}
      <motion.div
        style={{ y: textY }}
        className={`relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 ${
          isReverse ? 'ml-auto text-right md:text-right' : 'text-left'
        }`}
      >
        <div className={`max-w-lg ${isReverse ? 'ml-auto' : ''}`}>
          <Reveal delay={0.1}>
            <div className="mb-4 flex items-center gap-3 text-silaa-warm/80">
              <span className="text-2xl">{exp.icon}</span>
              <span className="text-xs uppercase tracking-[0.25em]">
                {exp.label}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <h3 className="font-serif text-4xl font-light leading-tight text-silaa-cream md:text-6xl lg:text-7xl">
              {exp.headline}
            </h3>
          </Reveal>

          <Reveal delay={0.35}>
            <p className="mt-6 text-sm leading-relaxed text-silaa-cream/60 md:text-base">
              {exp.body}
            </p>
          </Reveal>
        </div>
      </motion.div>
    </div>
  );
}
