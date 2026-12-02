'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface ReservationContextValue {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const ReservationContext = createContext<ReservationContextValue | null>(null);

export function useReservation() {
  const ctx = useContext(ReservationContext);
  if (!ctx) throw new Error('useReservation must be used within ReservationProvider');
  return ctx;
}

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  return (
    <ReservationContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </ReservationContext.Provider>
  );
}
