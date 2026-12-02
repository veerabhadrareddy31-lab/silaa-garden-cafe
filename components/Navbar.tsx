'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cafe } from '@/data/cafe';
import { useReservation } from '@/components/ReservationContext';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openModal } = useReservation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-silaa-night/80 backdrop-blur-xl border-b border-silaa-forest/40 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-serif text-2xl font-medium tracking-[0.2em] text-silaa-cream"
            data-cursor="open"
          >
            SILAA
          </button>

          <div className="hidden items-center gap-10 md:flex">
            {cafe.nav.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="text-xs font-medium uppercase tracking-[0.15em] text-silaa-cream/70 transition-colors duration-300 hover:text-silaa-warm"
                data-cursor="open"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={openModal}
              className="border border-silaa-warm/30 px-5 py-2 text-xs font-medium uppercase tracking-[0.15em] text-silaa-warm transition-all duration-300 hover:bg-silaa-warm hover:text-silaa-night"
              data-cursor="open"
            >
              Reserve
            </button>
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={openModal}
              className="border border-silaa-warm/30 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.15em] text-silaa-warm"
            >
              Reserve
            </button>
            <button
              className="text-silaa-cream"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-silaa-night md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-serif text-2xl tracking-[0.2em] text-silaa-cream">
                SILAA
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="text-silaa-cream"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center gap-8 pt-20">
              {cafe.nav.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.2 }}
                  onClick={() => scrollTo(item.href)}
                  className="font-serif text-3xl text-silaa-cream"
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * cafe.nav.length + 0.2 }}
                onClick={() => { setMenuOpen(false); openModal(); }}
                className="mt-4 border border-silaa-warm/40 px-8 py-3 text-xs uppercase tracking-[0.2em] text-silaa-warm"
              >
                Reserve a Table
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
