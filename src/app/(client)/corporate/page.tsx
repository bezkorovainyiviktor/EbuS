'use client';

import React from 'react';
import { Building, ShieldCheck, UserCheck, CalendarCheck, Clock, FileText } from 'lucide-react';

export default function CorporatePage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-16 relative">
      <div className="absolute top-[10%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />

      <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-black font-heading text-white">Корпоративні <span className="text-brand-blue">Послуги</span></h1>
        <p className="text-text-secondary leading-relaxed">
          Професійні транспортні рішення для вашого бізнесу. Забезпечуємо щоденне перевезення співробітників, трансфери та супровід великих корпоративних заходів.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'Доставка персоналу', desc: 'Розробка індивідуальних маршрутів для щоденного довезення співробітників до офісів, заводів або об\'єктів у Чернівцях та області.', icon: UserCheck },
          { title: 'Конференції та трансфери', desc: 'Комфортабельні зустрічі гостей в аеропортах та на вокзалах, трансфери до готелів, ресторанів чи бізнес-центрів.', icon: CalendarCheck },
          { title: 'Повний B2B супровід', desc: 'Укладання офіційних договорів, надання детальних фінансових звітів, персональний менеджер 24/7 та гнучка система оплати.', icon: Building }
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="p-8 rounded-2xl glass-effect border border-white/5 flex flex-col gap-4 text-center items-center">
              <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white text-lg">{item.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="p-8 md:p-12 rounded-3xl glass-effect border border-white/5 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">Чому бізнес обирає нас?</h2>
          <div className="flex flex-col gap-4 text-sm text-text-secondary">
            <div className="flex gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Ліцензовані водії першого класу</strong>
                <p className="text-xs text-text-muted mt-0.5">Усі водії мають бездоганний стаж безаварійного водіння від 8 років.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Пунктуальність та дотримання графіку</strong>
                <p className="text-xs text-text-muted mt-0.5">Штрафні санкції у договорі за найменше відхилення від узгодженого графіку руху.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <FileText className="w-5 h-5 text-brand-amber shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Офіційне безготівкове розрахування</strong>
                <p className="text-xs text-text-muted mt-0.5">Надаємо повний пакет бухгалтерських та податкових документів для юр. осіб.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 p-6 rounded-2xl bg-[#0E1325]/40 border border-white/5">
          <h3 className="font-bold text-white text-lg">Запит на корпоративну пропозицію</h3>
          <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); alert('Дякуємо! Наш B2B менеджер зв\'яжеться з вами найближчим часом.'); }}>
            <input type="text" placeholder="Назва компанії" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
            <input type="text" placeholder="Контактна особа" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
            <input type="email" placeholder="Email" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
            <input type="tel" placeholder="Номер телефону" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
            <button type="submit" className="py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-all shadow-lg shadow-brand-blue/20">
              Надіслати запит
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
