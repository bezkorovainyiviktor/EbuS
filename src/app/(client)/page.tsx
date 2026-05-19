'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, ArrowRight, Star, ShieldCheck, Clock, Award, Coffee, Wifi } from 'lucide-react';
import { MOCK_ROUTES } from '@/lib/db';

const CITIES = ['Чернівці', 'Київ', 'Львів', 'Одеса', 'Варшава', 'Прага', 'Бухарест'];

export default function HomePage() {
  const router = useRouter();
  const [from, setFrom] = useState('Чернівці');
  const [to, setTo] = useState('Варшава');
  const [date, setDate] = useState('');

  // Dynamically adjust "to" city when "from" city is equal to avoid duplicate select
  useEffect(() => {
    if (from === to) {
      const firstAvailable = CITIES.find((c) => c !== from);
      if (firstAvailable) {
        setTo(firstAvailable);
      }
    }
  }, [from, to]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/booking?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${encodeURIComponent(date)}`);
  };

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-10 pb-20 overflow-hidden">
        {/* Background glow elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-brand-blue/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
              <span className="text-xs font-semibold tracking-wider text-text-secondary uppercase">
                Європейський стандарт безпеки
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white font-heading leading-[1.1]"
            >
              Подорожуйте преміум-класом з <br />
              <span className="gradient-text-blue font-extrabold">Бус, є бус</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-text-secondary leading-relaxed max-w-xl"
            >
              Сучасний транспортний кооператив. Регулярні пасажирські рейси між найбільшими хабами України та містами Європи на комфортабельних VIP лайнерах останнього покоління.
            </motion.p>

            {/* Quick Search Widget */}
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              onSubmit={handleSearch}
              className="p-6 rounded-2xl glass-effect border border-white/5 shadow-2xl flex flex-col md:flex-row items-stretch md:items-center gap-4 w-full"
            >
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-xs font-semibold text-text-muted flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-blue" />
                  Звідки
                </label>
                <select
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                >
                  {CITIES.map((city) => (
                    <option key={city} value={city} className="bg-[#0E1325]">{city}</option>
                  ))}
                </select>
              </div>

              <div className="flex-1 flex flex-col gap-2">
                <label className="text-xs font-semibold text-text-muted flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-amber" />
                  Куди
                </label>
                <select
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                >
                  {CITIES.filter((city) => city !== from).map((city) => (
                    <option key={city} value={city} className="bg-[#0E1325]">{city}</option>
                  ))}
                </select>
              </div>

              <div className="flex-1 flex flex-col gap-2">
                <label className="text-xs font-semibold text-text-muted flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-brand-blue" />
                  Дата
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  className="bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="mt-6 md:mt-0 px-6 py-4 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/30 transition-all duration-300 active:scale-95 shrink-0"
              >
                Знайти
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.form>
          </div>

          {/* Hero Right Media/Illustration */}
          <div className="lg:col-span-5 flex justify-center items-center h-[400px] relative">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-[380px] h-[280px] relative"
            >
              {/* Premium CSS-Art Bus */}
              <div className="absolute top-[20%] left-[5%] w-full h-[150px] bg-gradient-to-r from-brand-blue to-purple-600 rounded-[35px_45px_15px_15px] shadow-2xl shadow-brand-blue/30 border border-white/10 animate-bus-drive">
                <div className="absolute top-[15px] left-[30px] right-[30px] h-[40px] bg-[#070A13]/90 rounded-[10px_20px_5px_5px] border border-white/10 flex items-center px-4 justify-between">
                  <div className="w-12 h-6 border-r border-white/10 flex items-center justify-center text-[10px] text-brand-amber font-mono font-bold">VIP</div>
                  <div className="w-2.5 h-2.5 rounded-full bg-white/40 animate-pulse" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/40 animate-pulse" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/40 animate-pulse" />
                </div>
                {/* Wheels */}
                <div className="absolute bottom-[-15px] left-[45px] w-14 h-14 rounded-full bg-neutral-900 border-4 border-neutral-700 flex items-center justify-center shadow-lg animate-spin-slow">
                  <div className="w-6 h-6 rounded-full border-2 border-dashed border-brand-amber flex items-center justify-center" />
                </div>
                <div className="absolute bottom-[-15px] right-[45px] w-14 h-14 rounded-full bg-neutral-900 border-4 border-neutral-700 flex items-center justify-center shadow-lg animate-spin-slow">
                  <div className="w-6 h-6 rounded-full border-2 border-dashed border-brand-amber flex items-center justify-center" />
                </div>
              </div>

              {/* Floating Stat Badges */}
              <div className="absolute top-[5%] right-[-10px] p-4 rounded-2xl glass-effect shadow-xl flex items-center gap-3 border border-white/5 animate-float">
                <div className="w-10 h-10 rounded-xl bg-brand-amber/10 flex items-center justify-center text-brand-amber shrink-0">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-none">4.9 / 5.0</h4>
                  <span className="text-[10px] text-text-secondary uppercase tracking-wider font-semibold">Рейтинг клієнтів</span>
                </div>
              </div>

              <div className="absolute bottom-[5%] left-[-20px] p-4 rounded-2xl glass-effect shadow-xl flex items-center gap-3 border border-white/5 animate-float [animation-delay:2s]">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-none">100%</h4>
                  <span className="text-[10px] text-text-secondary uppercase tracking-wider font-semibold">Страховка поїздки</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-white/5 bg-[#05070D]/40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="flex flex-col gap-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-white font-heading">15,000+</span>
            <span className="text-xs sm:text-sm text-text-secondary uppercase tracking-wider font-semibold">Пасажирів на рік</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-brand-blue font-heading">80+</span>
            <span className="text-xs sm:text-sm text-text-secondary uppercase tracking-wider font-semibold">Міжнародних рейсів</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-white font-heading">24/7</span>
            <span className="text-xs sm:text-sm text-text-secondary uppercase tracking-wider font-semibold">Диспетчерська підтримка</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-brand-amber font-heading">100%</span>
            <span className="text-xs sm:text-sm text-text-secondary uppercase tracking-wider font-semibold">Справність автопарку</span>
          </div>
        </div>
      </section>

      {/* Top Routes Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col gap-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
              Популярні <span className="text-brand-blue">Маршрути</span>
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Щоденні та регулярні пасажирські подорожі по всій Україні та Європейському Союзу.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_ROUTES.slice(0, 6).map((route) => (
              <motion.div
                key={route.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="p-6 rounded-2xl glass-effect glass-effect-hover flex flex-col gap-6 relative group overflow-hidden border border-white/5"
              >
                {/* Visual Route Path Line */}
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex flex-col">
                    <span className="text-xs text-text-secondary font-semibold uppercase tracking-wider">Звідки</span>
                    <span className="text-base font-bold text-white">{route.from}</span>
                  </div>
                  <div className="flex-grow mx-4 flex flex-col items-center justify-center relative">
                    <div className="w-full h-[2px] bg-white/10 relative">
                      <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-brand-blue origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-brand-blue mt-1 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-xs text-text-secondary font-semibold uppercase tracking-wider">Куди</span>
                    <span className="text-base font-bold text-white">{route.to}</span>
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

                <div className="flex items-center justify-between pt-4 border-t border-white/5 relative z-10">
                  <div className="flex flex-col">
                    <span className="text-xs text-text-muted">Ціна квитка від</span>
                    <span className="text-lg font-extrabold text-white font-heading">{route.price} грн</span>
                  </div>
                  <Link
                    href={`/booking?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`}
                    className="px-4 py-2 rounded-xl bg-brand-blue/10 hover:bg-brand-blue text-brand-blue hover:text-white font-semibold text-xs transition-all duration-300"
                  >
                    Забронювати
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comfort Features */}
      <section className="py-24 border-t border-white/5 bg-[#05070D]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
                Сервіс <span className="text-brand-amber">Premium класу</span>
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Наші автобуси обладнані за найновішими європейськими стандартами. Ми робимо все для того, щоб багатогодинна поїздка пройшла непомітно, безпечно та з задоволенням.
              </p>
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                    <Wifi className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Швидкісний Wi-Fi 5G</h4>
                    <p className="text-sm text-text-secondary">Залишайтеся онлайн, дивіться фільми чи працюйте протягом усього маршруту.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-amber/10 flex items-center justify-center text-brand-amber shrink-0">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Кава, Чай та Напої</h4>
                    <p className="text-sm text-text-secondary">Безкоштовна кава та гарячий чай у кожній міжнародній та міжміській поїздці.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl glass-effect flex flex-col gap-4">
                <span className="text-2xl font-bold text-white font-heading">01</span>
                <h4 className="font-bold text-white">Мультимедійні екрани</h4>
                <p className="text-xs text-text-secondary leading-relaxed">Індивідуальні планшети в спинках сидінь з величезною медіатекою фільмів та ігор.</p>
              </div>
              <div className="p-6 rounded-2xl glass-effect flex flex-col gap-4 mt-6">
                <span className="text-2xl font-bold text-brand-blue font-heading">02</span>
                <h4 className="font-bold text-white">Розети 220V та USB</h4>
                <p className="text-xs text-text-secondary leading-relaxed">Індивідуальні розетки для зарядки ноутбуків, телефонів або планшетів під кожним кріслом.</p>
              </div>
              <div className="p-6 rounded-2xl glass-effect flex flex-col gap-4">
                <span className="text-2xl font-bold text-brand-amber font-heading">03</span>
                <h4 className="font-bold text-white">Регульовані VIP-крісла</h4>
                <p className="text-xs text-text-secondary leading-relaxed">Ортопедичні крісла з можливістю повного розкладання для максимального сну.</p>
              </div>
              <div className="p-6 rounded-2xl glass-effect flex flex-col gap-4 mt-6">
                <span className="text-2xl font-bold text-white font-heading">04</span>
                <h4 className="font-bold text-white">Біотуалет у салоні</h4>
                <p className="text-xs text-text-secondary leading-relaxed">Чистий, продезінфікований та повністю функціонуючий біотуалет для зручності пасажирів.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="p-8 md:p-16 rounded-3xl glass-effect relative overflow-hidden border border-white/5 text-center flex flex-col items-center gap-6">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-blue/10 via-transparent to-purple-600/10 pointer-events-none" />
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white max-w-2xl leading-tight">
              Готові вирушити у подорож вже зараз?
            </h2>
            <p className="text-text-secondary max-w-lg">
              Купуйте квитки онлайн швидко, безпечно та без переплат у нашому преміальному сервісі.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mt-4">
              <Link
                href="/booking"
                className="px-8 py-4 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold flex items-center gap-2 shadow-lg shadow-brand-blue/30 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Придбати квиток
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contacts"
                className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-all duration-300"
              >
                Зв&apos;язатись з диспетчером
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
