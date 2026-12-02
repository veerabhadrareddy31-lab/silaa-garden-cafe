'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { RevealText } from '@/components/Reveal';
import { reviews, rating } from '@/data/reviews';

export function Reviews() {
  const [activeReview, setActiveReview] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-silaa-night py-32 md:py-48">
      {/* Soft ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(30,58,45,0.2) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center md:px-10">
        <RevealText delay={0.1}>
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-silaa-warm/70">
            Social Proof
          </p>
        </RevealText>
        <RevealText delay={0.2}>
          <h2 className="font-serif text-4xl font-light leading-tight text-silaa-cream md:text-6xl lg:text-7xl">
            People found
            <br />
            <span className="italic text-silaa-warm">their place.</span>
          </h2>
        </RevealText>

        {/* Rating display */}
        <RevealText delay={0.3}>
          <div className="mt-12 flex flex-col items-center gap-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.round(rating.score)
                      ? 'fill-silaa-warm text-silaa-warm'
                      : 'text-silaa-moss/40'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-5xl font-light text-silaa-cream">
                {rating.score}
              </span>
              <span className="text-sm text-silaa-cream/40">
                · {rating.count.toLocaleString()}+ {rating.source}
              </span>
            </div>
            <p className="mt-2 font-serif text-lg italic text-silaa-warm/80">
              {rating.summary}
            </p>
          </div>
        </RevealText>

        {/* Rotating testimonials */}
        <div className="relative mt-20 min-h-[200px] md:min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReview}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <Quote className="mb-6 h-8 w-8 text-silaa-warm/30" />
              <p className="max-w-2xl font-serif text-2xl font-light leading-relaxed text-silaa-cream/80 md:text-3xl">
                "{reviews[activeReview].excerpt}"
              </p>
              <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-silaa-cream/40">
                <span>{reviews[activeReview].author}</span>
                <span className="text-silaa-moss">·</span>
                <span>{reviews[activeReview].context}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress dots */}
        <div className="mt-12 flex justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveReview(i)}
              className={`h-1.5 transition-all duration-500 ${
                activeReview === i
                  ? 'w-8 bg-silaa-warm'
                  : 'w-1.5 bg-silaa-moss/40 hover:bg-silaa-moss/60'
              }`}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
