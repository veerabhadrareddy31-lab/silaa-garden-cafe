'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RevealText } from '@/components/Reveal';
import { gallery } from '@/data/gallery';

export function GardenGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['5%', '-5%']);

  const spanClass = (span: string) => {
    switch (span) {
      case 'tall':
        return 'md:row-span-2 aspect-[3/4] md:aspect-auto';
      case 'wide':
        return 'md:col-span-2 aspect-[16/10]';
      case 'large':
        return 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto';
      default:
        return 'aspect-square';
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-silaa-charcoal py-32 md:py-48"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="text-center">
          <RevealText delay={0.1}>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-silaa-warm/70">
              The Garden Gallery
            </p>
          </RevealText>
          <RevealText delay={0.2}>
            <h2 className="font-serif text-5xl font-light leading-none text-silaa-cream md:text-7xl lg:text-8xl">
              Some places are
              <br />
              <span className="italic text-silaa-warm">better felt.</span>
            </h2>
          </RevealText>
        </div>

        {/* Asymmetric editorial grid */}
        <motion.div
          style={{ y }}
          className="mt-20 grid auto-rows-[200px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
        >
          {gallery.map((img, i) => (
            <GalleryItem
              key={i}
              src={img.src}
              alt={img.alt}
              span={spanClass(img.span)}
              index={i}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function GalleryItem({
  src,
  alt,
  span,
  index,
}: {
  src: string;
  alt: string;
  span: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{
        duration: 0.8,
        delay: (index % 4) * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group relative overflow-hidden ${span}`}
      data-cursor="view"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-silaa-night/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="text-xs text-silaa-cream/70">{alt}</p>
      </div>
    </motion.div>
  );
}
