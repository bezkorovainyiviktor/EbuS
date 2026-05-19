'use client';

import React from 'react';
import { Compass, Users, MapPin, Calendar, Clock, HeartHandshake } from 'lucide-react';

export default function RentalsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-16 relative">
      <div className="absolute top-[10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />

      <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-black font-heading text-white">Оренда <span className="text-brand-blue">Автобусів</span></h1>
        <p className="text-text-secondary leading-relaxed">
          Оренда комфортабельних лайнерів з водієм для внутрішніх та міжнародних поїздок, туристичних груп, весільних подій чи екскурсій.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {[
          { title: 'Туристичні групи', desc: 'Комфортні тривалі подорожі по визначних пам\'ятках України та Європи з повним екскурсійним супроводом.', icon: Compass, capacity: '36-53 місць' },
          { title: 'Урочисті події', desc: 'Елегантні трансфери для весіль, ювілеїв, випускних вечорів та інших великих святкувань.', icon: Users, capacity: '49-53 місць' },
          { title: 'Дитячі екскурсії', desc: 'Максимально безпечні та ліцензовані шкільні перевезення зі строгим дотриманням правил МВС.', icon: HeartHandshake, capacity: '49 місць' }
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="p-8 rounded-2xl glass-effect border border-white/5 flex flex-col justify-between gap-6 hover:border-brand-blue/20 transition-all duration-300">
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-white text-lg">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
              <div className="text-xs font-semibold text-brand-amber">Місткість: {item.capacity}</div>
            </div>
          );
        })}
      </div>

      {/* Booking form */}
      <div className="p-8 md:p-12 rounded-3xl glass-effect border border-white/5 max-w-3xl mx-auto w-full flex flex-col gap-8">
        <div className="text-center flex flex-col gap-2">
          <h2 className="text-2xl font-bold font-heading text-white">Розрахунок вартості та замовлення</h2>
          <p className="text-xs text-text-secondary">Заповніть форму, і наші логісти розроблять найкращий маршрут за найнижчою ціною.</p>
        </div>

        <form className="grid grid-cols-1 sm:grid-cols-2 gap-6" onSubmit={(e) => { e.preventDefault(); alert('Дякуємо! Наш логіст зв\'яжеться з вами протягом 15 хвилин.'); }}>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-text-secondary flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-brand-blue" /> Звідки</span>
            <input type="text" placeholder="м. Чернівці" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-text-secondary flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-brand-amber" /> Куди</span>
            <input type="text" placeholder="м. Київ" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-text-secondary flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-brand-blue" /> Дата початку</span>
            <input type="date" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-text-secondary flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-brand-amber" /> Кількість днів</span>
            <input type="number" min="1" defaultValue="1" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
          </div>
          <div className="sm:col-span-2 flex flex-col gap-2">
            <span className="text-xs font-semibold text-text-secondary flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-brand-blue" /> Номер телефону</span>
            <input type="tel" placeholder="+380" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
          </div>
          <button type="submit" className="sm:col-span-2 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-all shadow-lg shadow-brand-blue/20">
            Отримати розрахунок
          </button>
        </form>
      </div>
    </div>
  );
}
