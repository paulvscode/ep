"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';

interface TimeElapsed {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CounterPage() {
  const [timeElapsed, setTimeElapsed] = useState<TimeElapsed>({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const startDate = new Date('2026-03-22T20:00:00').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = now - startDate;

      if (difference > 0) {
        setTimeElapsed({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-black text-white overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
      <Image
          src="/images/ed.webp" // This points to public/images/ed.webp
          alt="Background"
          fill
          priority
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-6">
        <h2 className="absolute top-12 w-full text-center text-sm tracking-[0.4em] uppercase opacity-70 px-4">
          Temps écoulé depuis l'élection d'Édouard Philippe
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          <Unit value={timeElapsed.days} label="Jours" />
          <Unit value={timeElapsed.hours} label="Heures" />
          <Unit value={timeElapsed.minutes} label="Minutes" />
          <Unit value={timeElapsed.seconds} label="Secondes" />
        </div>
      </div>
    </main>
  );
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tighter tabular-nums leading-none drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
        {value.toString().padStart(2, '0')}
      </div>
      <div className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold text-gray-300 mt-4">
        {label}
      </div>
    </div>
  );
}