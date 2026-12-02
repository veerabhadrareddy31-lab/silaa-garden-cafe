'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { cafe } from '@/data/cafe';
import { useReservation } from '@/components/ReservationContext';

export function Footer() {
  const { openModal } = useReservation();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <footer
      ref={ref}
      className="relative overflow-hidden bg-silaa-night pt-32 pb-12"
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(201,154,91,0.08) 0%, transparent 60%)',
        }}
      />

      {/* Floating particle */}
      <motion.div
        animate={{ y: [0, -60, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-20 h-2 w-2 rounded-full bg-silaa-warm/20"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center md:px-10">
        {/* Final statement */}
        <motion.div style={{ y, opacity }}>
          <h2 className="font-serif text-5xl font-light leading-none text-silaa-cream md:text-7xl lg:text-9xl">
            See you in
            <br />
            <span className="italic text-silaa-warm">the garden.</span>
          </h2>
        </motion.div>

        {/* Logo + links */}
        <div className="mt-20 flex flex-col items-center gap-8 border-t border-silaa-forest/30 pt-12">
          <p className="font-serif text-3xl tracking-[0.2em] text-silaa-cream">
            SILAA
          </p>
          <p className="text-xs uppercase tracking-[0.25em] text-silaa-cream/40">
            The Garden Café · Jubilee Hills · Hyderabad
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {cafe.nav.map((item) => (
              <button
                key={item.href}
                onClick={() =>
                  document
                    .querySelector(item.href)
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="text-xs uppercase tracking-[0.15em] text-silaa-cream/50 transition-colors duration-300 hover:text-silaa-warm"
                data-cursor="open"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={openModal}
              className="text-xs uppercase tracking-[0.15em] text-silaa-warm/70 transition-colors duration-300 hover:text-silaa-warm"
              data-cursor="open"
            >
              Reserve
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {cafe.social.instagram && (
              <a
                href={cafe.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.15em] text-silaa-cream/50 transition-colors duration-300 hover:text-silaa-warm"
                data-cursor="open"
              >
                Instagram
              </a>
            )}
            <a
              href={`https://wa.me/${cafe.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-[0.15em] text-silaa-cream/50 transition-colors duration-300 hover:text-silaa-warm"
              data-cursor="open"
            >
              WhatsApp
            </a>
            <a
              href={cafe.contact.telLink}
              className="text-xs uppercase tracking-[0.15em] text-silaa-cream/50 transition-colors duration-300 hover:text-silaa-warm"
              data-cursor="open"
            >
              {cafe.contact.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-16 space-y-2">
          <p className="text-[10px] uppercase tracking-[0.15em] text-silaa-cream/25">
            Concept Design Project · Not the official SILAA website
          </p>
          <p className="text-[10px] text-silaa-cream/20">
            Imagery from Pexels. All business information is based on publicly available data and is configurable.
          </p>
        </div>
      </div>
    </footer>
  );
}
