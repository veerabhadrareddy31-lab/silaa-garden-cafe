'use client';

import { useState, useEffect, useCallback, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, CalendarDays, Users, Clock, Phone, User, MessageSquare,
  Check, Sparkles, Send,
} from 'lucide-react';
import { useReservation } from '@/components/ReservationContext';
import { cafe } from '@/data/cafe';

interface FormData {
  name: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
  requests: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  guests?: string;
  date?: string;
  time?: string;
}

const timeSlots = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM',
];

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function buildWhatsAppMessage(data: FormData): string {
  const lines = [
    'Hello Silaa The Garden Cafe! 🌿',
    '',
    'I would like to reserve a table.',
    '',
    `Name: ${data.name}`,
    `Guests: ${data.guests}`,
    `Date: ${formatDate(data.date)}`,
    `Time: ${data.time}`,
    `Phone: ${data.phone}`,
  ];
  if (data.requests.trim()) {
    lines.push(`Special Request: ${data.requests.trim()}`);
  }
  lines.push('');
  lines.push('Please confirm my reservation. Thank you!');
  return lines.join('\n');
}

export function ReservationModal() {
  const { isOpen, closeModal } = useReservation();
  const [formData, setFormData] = useState<FormData>({
    name: '', phone: '', guests: '', date: '', time: '', requests: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleClose = useCallback(() => {
    closeModal();
    setTimeout(() => {
      setFormData({ name: '', phone: '', guests: '', date: '', time: '', requests: '' });
      setErrors({});
      setSubmitted(false);
    }, 400);
  }, [closeModal]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, handleClose]);

  const today = new Date().toISOString().split('T')[0];

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!formData.name.trim()) e.name = 'Please enter your name';
    if (!formData.phone.trim()) {
      e.phone = 'Please enter your phone number';
    } else if (!/^[+]?[\d\s\-()]{7,}$/.test(formData.phone.trim())) {
      e.phone = 'Please enter a valid phone number';
    }
    if (!formData.guests) e.guests = 'Please select number of guests';
    if (!formData.date) e.date = 'Please select a date';
    if (!formData.time) e.time = 'Please select a time';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const update = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const whatsappUrl = `https://wa.me/${cafe.contact.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(formData))}`;

  const inputClass = (hasError?: string) =>
    `w-full rounded-md border bg-silaa-night/60 px-4 py-3 pl-11 text-sm text-silaa-cream placeholder:text-silaa-cream/30 transition-all duration-300 focus:outline-none focus:ring-1 ${
      hasError
        ? 'border-red-400/50 focus:ring-red-400/30'
        : 'border-silaa-forest/50 focus:border-silaa-warm/50 focus:ring-silaa-warm/30'
    }`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6"
        >
          <div
            className="absolute inset-0 bg-silaa-night/80 backdrop-blur-md"
            onClick={handleClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-lg border border-silaa-forest/40 bg-silaa-charcoal shadow-2xl"
          >
            <div className="h-1 bg-gradient-to-r from-silaa-forest via-silaa-warm to-silaa-forest" />

            <button
              onClick={handleClose}
              className="absolute right-4 top-5 z-20 flex h-8 w-8 items-center justify-center rounded-full text-silaa-cream/50 transition-all duration-300 hover:bg-silaa-forest/30 hover:text-silaa-cream"
              aria-label="Close reservation modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex-1 overflow-y-auto">
              {submitted ? (
                <SuccessState
                  onClose={handleClose}
                  whatsappUrl={whatsappUrl}
                  formData={formData}
                />
              ) : (
                <div className="p-6 md:p-8">
                  <div className="mb-6 text-center">
                    <p className="mb-3 text-xs uppercase tracking-[0.25em] text-silaa-warm/70">
                      The Garden Café
                    </p>
                    <h3 className="font-serif text-3xl font-light text-silaa-cream md:text-4xl">
                      Reserve a Table
                    </h3>
                    <p className="mt-3 text-sm text-silaa-cream/40">
                      Tell us when you'd like to visit. We'll send your request via WhatsApp.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.1em] text-silaa-cream/50">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-silaa-moss/60" />
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => update('name', e.target.value)}
                          placeholder="Your name"
                          className={inputClass(errors.name)}
                        />
                      </div>
                      {errors.name && <p className="mt-1.5 text-xs text-red-400/70">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.1em] text-silaa-cream/50">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-silaa-moss/60" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => update('phone', e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className={inputClass(errors.phone)}
                        />
                      </div>
                      {errors.phone && <p className="mt-1.5 text-xs text-red-400/70">{errors.phone}</p>}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs uppercase tracking-[0.1em] text-silaa-cream/50">
                          Guests
                        </label>
                        <div className="relative">
                          <Users className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-silaa-moss/60" />
                          <select
                            value={formData.guests}
                            onChange={(e) => update('guests', e.target.value)}
                            className={inputClass(errors.guests)}
                          >
                            <option value="">Select</option>
                            {[1,2,3,4,5,6,7,8].map((n) => (
                              <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                            ))}
                            <option value="9+">9+ guests</option>
                          </select>
                        </div>
                        {errors.guests && <p className="mt-1.5 text-xs text-red-400/70">{errors.guests}</p>}
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs uppercase tracking-[0.1em] text-silaa-cream/50">
                          Preferred Date
                        </label>
                        <div className="relative">
                          <CalendarDays className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-silaa-moss/60" />
                          <input
                            type="date"
                            min={today}
                            value={formData.date}
                            onChange={(e) => update('date', e.target.value)}
                            className={`${inputClass(errors.date)} [color-scheme:dark]`}
                          />
                        </div>
                        {errors.date && <p className="mt-1.5 text-xs text-red-400/70">{errors.date}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.1em] text-silaa-cream/50">
                        Preferred Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-silaa-moss/60" />
                        <select
                          value={formData.time}
                          onChange={(e) => update('time', e.target.value)}
                          className={inputClass(errors.time)}
                        >
                          <option value="">Select a time</option>
                          {timeSlots.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                      {errors.time && <p className="mt-1.5 text-xs text-red-400/70">{errors.time}</p>}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.1em] text-silaa-cream/50">
                        Special Requests <span className="text-silaa-cream/25">(optional)</span>
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3.5 top-3.5 h-4 w-4 text-silaa-moss/60" />
                        <textarea
                          value={formData.requests}
                          onChange={(e) => update('requests', e.target.value)}
                          placeholder="Birthday celebration, outdoor seating, etc."
                          rows={2}
                          className={`${inputClass()} resize-none`}
                        />
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleClose}
                        className="flex-1 rounded-md border border-silaa-cream/15 px-4 py-3 text-xs uppercase tracking-[0.15em] text-silaa-cream/60 transition-all duration-300 hover:border-silaa-cream/30 hover:text-silaa-cream/80"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 rounded-md border border-silaa-warm/40 bg-silaa-warm/15 px-4 py-3 text-xs uppercase tracking-[0.15em] text-silaa-cream transition-all duration-300 hover:bg-silaa-warm hover:text-silaa-night"
                      >
                        Request Reservation
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SuccessState({
  onClose,
  whatsappUrl,
  formData,
}: {
  onClose: () => void;
  whatsappUrl: string;
  formData: FormData;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center p-8 text-center md:p-12"
    >
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-silaa-warm/30 bg-silaa-warm/10"
      >
        <Check className="h-7 w-7 text-silaa-warm" />
      </motion.div>

      <p className="mb-3 text-xs uppercase tracking-[0.25em] text-silaa-warm/70">
        <Sparkles className="mr-1.5 inline h-3 w-3" />
        SILAA — The Garden Café
      </p>

      <h3 className="font-serif text-3xl font-light text-silaa-cream md:text-4xl">
        Reservation Request Received
      </h3>

      <p className="mt-5 max-w-sm text-sm leading-relaxed text-silaa-cream/50">
        Thanks for your interest in visiting SILAA. Your reservation request has been prepared.
        Send it via WhatsApp to confirm availability with our team.
      </p>

      {/* Summary of entered details */}
      <div className="mt-6 w-full max-w-sm space-y-2 rounded-md border border-silaa-forest/40 bg-silaa-night/40 p-4 text-left">
        <SummaryRow label="Name" value={formData.name} />
        <SummaryRow label="Guests" value={formData.guests} />
        <SummaryRow label="Date" value={formatDate(formData.date)} />
        <SummaryRow label="Time" value={formData.time} />
        {formData.requests.trim() && (
          <SummaryRow label="Note" value={formData.requests.trim()} />
        )}
      </div>

      {/* WhatsApp + Call buttons */}
      <div className="mt-8 flex w-full max-w-sm flex-col gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2.5 rounded-md border border-silaa-warm/40 bg-silaa-warm/15 px-6 py-3.5 text-xs uppercase tracking-[0.15em] text-silaa-cream transition-all duration-300 hover:bg-silaa-warm hover:text-silaa-night"
        >
          <Send className="h-4 w-4" />
          Send via WhatsApp
        </a>
        <a
          href={cafe.contact.telLink}
          className="flex items-center justify-center gap-2.5 rounded-md border border-silaa-cream/15 px-6 py-3.5 text-xs uppercase tracking-[0.15em] text-silaa-cream/60 transition-all duration-300 hover:border-silaa-cream/30 hover:text-silaa-cream/90"
        >
          <Phone className="h-4 w-4" />
          Call {cafe.contact.phoneDisplay}
        </a>
        <button
          onClick={onClose}
          className="mt-2 text-xs uppercase tracking-[0.15em] text-silaa-cream/40 transition-colors duration-300 hover:text-silaa-cream/60"
        >
          Close
        </button>
      </div>
    </motion.div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="text-silaa-cream/40">{label}</span>
      <span className="text-right text-silaa-cream/80">{value}</span>
    </div>
  );
}
