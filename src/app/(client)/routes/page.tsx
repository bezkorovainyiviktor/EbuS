'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Clock, Award, Users, ArrowRight } from 'lucide-react';
import { MOCK_ROUTES } from '@/lib/db';

export default function RoutesPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-12 relative">
      <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-black font-heading text-white">Регулярні <span className="text-brand-blue">Маршрути</span></h1>
        <p className="text-text-secondary">
          Перегляньте повний розклад руху наших комфортабельних автобусів. Щоденні рейси з Чернівців по Україні та до європейських міст.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_ROUTES.map((route) => (
          <motion.div
            key={route.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl glass-effect glass-effect-hover flex flex-col gap-6 relative group overflow-hidden border border-white/5"
          >
            {/* Visual Route Path Line */}
            <div className="flex items-center justify-between relative z-10">
              <div className="flex flex-col">
                <span className="text-xs text-text-secondary font-semibold uppercase tracking-wider">Звідки</span>
                <span className="text-lg font-bold text-white">{route.from}</span>
              </div>
              <div className="flex-grow mx-4 flex flex-col items-center justify-center relative">
                <div className="w-full h-[2px] bg-white/10 relative">
                  <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-brand-blue origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </div>
                <ArrowRight className="w-4 h-4 text-brand-blue mt-1 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
              <div className="flex flex-col text-right">
                <span className="text-xs text-text-secondary font-semibold uppercase tracking-wider">Куди</span>
                <span className="text-lg font-bold text-white">{route.to}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-white/5 text-sm text-text-secondary">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-brand-blue" /> Час у дорозі</span>
                <span className="font-semibold text-white">{route.duration}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-brand-amber" /> Відстань</span>
                <span className="font-semibold text-white">{route.distance}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-brand-blue" /> Вільних місць</span>
                <span className="font-semibold text-brand-green">{route.availableSeats}</span>
              </div>
            </div>

            {/* Schedule Info */}
            <div className="flex flex-col gap-2 pt-4 border-t border-white/5">
              <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Щоденні відправлення</span>
              <div className="flex gap-2">
                {route.schedule.map((time) => (
                  <span key={time} className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-white/5 border border-white/5 text-white">
                    {time}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5 relative z-10">
              <div className="flex flex-col">
                <span className="text-xs text-text-muted">Ціна квитка від</span>
                <span className="text-xl font-extrabold text-white font-heading">{route.price} грн</span>
              </div>
              <Link
                href={`/booking?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`}
                className="px-4 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-all duration-300"
              >
                Купити квиток
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
