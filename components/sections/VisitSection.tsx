'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Navigation, CalendarClock, Instagram, Phone, MessageCircle } from 'lucide-react';
import { Reveal, RevealText } from '@/components/Reveal';
import { useReservation } from '@/components/ReservationContext';
import { cafe } from '@/data/cafe';

export function VisitSection() {
  const { openModal } = useReservation();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 0.6, 0.8]);

  return (
    <section
      id="visit"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Atmospheric background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.pexels.com/photos/37601311/pexels-photo-37601311.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Charming outdoor restaurant illuminated by string lights at night"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 z-10 bg-gradient-to-r from-silaa-night via-silaa-night/80 to-silaa-night/40"
      />

      {/* Animated location path indicator */}
      <div className="pointer-events-none absolute right-10 top-1/2 z-10 hidden -translate-y-1/2 md:block">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="relative h-32 w-32"
        >
          <div className="absolute inset-0 rounded-full border border-silaa-warm/20" />
          <div className="absolute inset-4 rounded-full border border-silaa-warm/10" />
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-silaa-warm/60" />
          <div className="absolute left-1/2 top-0 h-1 w-px -translate-x-1/2 bg-silaa-warm/40" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 py-32 md:px-10">
        <div className="max-w-xl">
          <RevealText delay={0.1}>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-silaa-warm/70">
              Visit SILAA
            </p>
          </RevealText>

          <RevealText delay={0.2}>
            <h2 className="font-serif text-5xl font-light leading-none text-silaa-cream md:text-7xl lg:text-8xl">
              Find your
              <br />
              <span className="italic text-silaa-warm">place in the garden.</span>
            </h2>
          </RevealText>

          <Reveal delay={0.35}>
            <div className="mt-10 flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-silaa-warm/60" />
              <div>
                <p className="font-serif text-lg text-silaa-cream">
                  {cafe.name} — {cafe.tagline}
                </p>
                <div className="mt-2 space-y-0.5 text-sm text-silaa-cream/50">
                  {cafe.location.addressLines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.45}>
            <div className="mt-8 flex items-start gap-3">
              <CalendarClock className="mt-1 h-5 w-5 shrink-0 text-silaa-warm/60" />
              <div className="flex-1">
                <p className="font-serif text-lg text-silaa-cream">Hours</p>
                <div className="mt-2 grid grid-cols-1 gap-x-8 gap-y-1 text-sm text-silaa-cream/50 sm:grid-cols-2">
                  {cafe.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4">
                      <span>{h.day}</span>
                      <span className="text-silaa-cream/40">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={openModal}
                className="group flex items-center gap-3 border border-silaa-warm/40 bg-silaa-warm/10 px-6 py-3.5 text-xs uppercase tracking-[0.15em] text-silaa-cream transition-all duration-500 hover:bg-silaa-warm hover:text-silaa-night"
                data-cursor="open"
              >
                Reserve a Table
              </button>

              <a
                href={cafe.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 border border-silaa-cream/20 px-6 py-3.5 text-xs uppercase tracking-[0.15em] text-silaa-cream transition-all duration-500 hover:border-silaa-cream/50 hover:bg-silaa-cream/5"
                data-cursor="open"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>

              <a
                href={cafe.contact.telLink}
                className="flex items-center gap-3 border border-silaa-cream/20 px-6 py-3.5 text-xs uppercase tracking-[0.15em] text-silaa-cream transition-all duration-500 hover:border-silaa-cream/50 hover:bg-silaa-cream/5"
                data-cursor="open"
                aria-label={`Call ${cafe.contact.phoneDisplay}`}
              >
                <Phone className="h-4 w-4" />
                Call
              </a>

              <a
                href={`https://wa.me/${cafe.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-silaa-cream/20 px-6 py-3.5 text-xs uppercase tracking-[0.15em] text-silaa-cream transition-all duration-500 hover:border-silaa-cream/50 hover:bg-silaa-cream/5"
                data-cursor="open"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>

              {cafe.social.instagram && (
                <a
                  href={cafe.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border border-silaa-cream/20 px-6 py-3.5 text-xs uppercase tracking-[0.15em] text-silaa-cream transition-all duration-500 hover:border-silaa-cream/50 hover:bg-silaa-cream/5"
                  data-cursor="open"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.65}>
            <p className="mt-8 text-xs text-silaa-cream/30">
              Hours are indicative and may vary on holidays. Please confirm before visiting.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
