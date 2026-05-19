'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Wifi, Coffee, Music, ThermometerSun, ShieldAlert, Award } from 'lucide-react';
import { MOCK_BUSES } from '@/lib/db';

export default function FleetPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-12 relative">
      <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-black font-heading text-white">Сучасний <span className="text-brand-blue">Автопарк</span></h1>
        <p className="text-text-secondary">
          Ми використовуємо виключно преміальні німецькі лайнери останніх років випуску з максимальним оснащенням для вашого комфорту та безпеки в дорозі.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {MOCK_BUSES.map((bus) => (
          <motion.div
            key={bus.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl glass-effect flex flex-col justify-between gap-6 border border-white/5 overflow-hidden group relative"
          >
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="text-xs text-brand-blue font-bold uppercase tracking-wider">{bus.type}</span>
                  <h3 className="text-xl font-bold text-white mt-1">{bus.name}</h3>
                </div>
                <div className="flex items-center gap-1 text-brand-amber font-bold text-sm bg-brand-amber/10 px-2.5 py-1 rounded-xl">
                  <Star className="w-4 h-4 fill-current shrink-0" />
                  {bus.rating.toFixed(1)}
                </div>
              </div>

              {/* Graphical Bus representation */}
              <div className="h-44 rounded-xl bg-gradient-to-br from-[#131A2A] to-[#1E293B] border border-white/5 flex items-center justify-center relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-20%] w-24 h-24 rounded-full bg-brand-blue/10 blur-xl pointer-events-none" />
                <span className="text-text-muted font-heading text-sm font-bold uppercase tracking-widest">{bus.name}</span>
              </div>

              <div className="flex justify-between items-center text-xs text-text-secondary py-2 border-y border-white/5">
                <span>Пасажирських місць: <strong className="text-white">{bus.capacity}</strong></span>
                <span>Рейтингова оцінка: <strong className="text-brand-amber">Преміум</strong></span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Комфорт на борту</span>
                <div className="flex flex-wrap gap-2">
                  {bus.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-xs text-text-secondary font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex flex-col gap-2 text-[10px] text-text-muted font-mono leading-none">
              <div>Держ. Номер: {bus.license}</div>
              <div>Страховий поліс: {bus.insuranceNumber}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
