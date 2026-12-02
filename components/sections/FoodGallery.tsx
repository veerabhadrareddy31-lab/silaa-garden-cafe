'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Reveal, RevealText } from '@/components/Reveal';
import { menu, type MenuCategory } from '@/data/menu';

export function FoodGallery() {
  const [activeCategory, setActiveCategory] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const lineScale = useTransform(scrollYProgress, [0.1, 0.5], [0, 1]);

  const currentCategory: MenuCategory = menu[activeCategory];

  return (
    <section
      id="food"
      ref={sectionRef}
      className="relative bg-silaa-charcoal py-32 md:py-48"
    >
      {/* Section header */}
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col items-center text-center">
          <RevealText delay={0.1}>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-silaa-warm/70">
              The Table
            </p>
          </RevealText>
          <RevealText delay={0.2}>
            <h2 className="font-serif text-5xl font-light leading-none text-silaa-cream md:text-7xl lg:text-8xl">
              Come hungry.
              <br />
              <span className="italic text-silaa-warm">Stay longer.</span>
            </h2>
          </RevealText>
        </div>

        {/* Decorative line */}
        <motion.div
          style={{ scaleX: lineScale }}
          className="mx-auto mt-16 h-px origin-center bg-gradient-to-r from-transparent via-silaa-warm/30 to-transparent"
        />

        {/* Category tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 md:gap-4">
          {menu.map((cat, i) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(i)}
              className={`group relative px-5 py-2.5 text-xs uppercase tracking-[0.15em] transition-all duration-400 ${
                activeCategory === i
                  ? 'text-silaa-warm'
                  : 'text-silaa-cream/40 hover:text-silaa-cream/70'
              }`}
              data-cursor="open"
            >
              {cat.category}
              {activeCategory === i && (
                <motion.div
                  layoutId="active-cat"
                  className="absolute inset-0 -z-10 border-b border-silaa-warm"
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Food showcase */}
      <div className="mt-20 overflow-hidden">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-7xl px-6 md:px-10"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {currentCategory.items.map((item, i) => (
              <FoodCard key={item.name} item={item} index={i} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Note about prices */}
      <div className="mx-auto mt-20 max-w-7xl px-6 text-center md:px-10">
        <Reveal>
          <p className="text-xs text-silaa-cream/30">
            Menu items are indicative. Prices and seasonal specialties are available at the café.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function FoodCard({
  item,
  index,
}: {
  item: MenuCategory['items'][number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const onMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    setMousePos({ x: x * 10, y: y * 10 });
  };

  const onMouseLeave = () => setMousePos({ x: 0, y: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="group relative overflow-hidden"
      data-cursor="view"
    >
      <motion.div
        animate={{ x: mousePos.x, y: mousePos.y }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative aspect-[3/4] overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.alt}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-silaa-night/90 via-silaa-night/20 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

        {/* Dish info */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <motion.h3
            initial={{ opacity: 0.8, y: 0 }}
            className="font-serif text-2xl text-silaa-cream transition-all duration-500 group-hover:text-silaa-warm"
          >
            {item.name}
          </motion.h3>
          <motion.p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-silaa-cream/60 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
            {item.description}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}
