'use client';

import React from 'react';
import { Phone, Mail, MapPin, Clock, Send, ShieldAlert } from 'lucide-react';

export default function ContactsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-16 relative">
      <div className="absolute top-[10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />

      <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-black font-heading text-white">Зв&apos;яжіться з <span className="text-brand-blue">Нами</span></h1>
        <p className="text-text-secondary leading-relaxed">
          Ми на зв&apos;язку 24 години на добу, 7 днів на тиждень. Зателефонуйте нам або залиште повідомлення у формі нижче, і наш диспетчер одразу проконсультує вас.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* Contact Info Card */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="p-8 rounded-3xl glass-effect border border-white/5 flex flex-col gap-8 h-full">
            <h3 className="font-bold text-white text-xl">Прямі контакти</h3>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-text-muted font-bold">Гаряча лінія 24/7</span>
                  <a href="tel:+380441234567" className="text-base font-bold text-white hover:text-brand-blue transition-colors mt-0.5">+380 (44) 123-45-67</a>
                  <a href="tel:+380991234567" className="text-sm text-text-secondary hover:text-brand-blue transition-colors">+380 (99) 123-45-67</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-amber/10 flex items-center justify-center text-brand-amber shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-text-muted font-bold">Електронна адреса</span>
                  <a href="mailto:info@bus-ebus.ua" className="text-base font-bold text-white hover:text-brand-blue transition-colors mt-0.5">info@bus-ebus.ua</a>
                  <a href="mailto:support@bus-ebus.ua" className="text-sm text-text-secondary hover:text-brand-blue transition-colors">support@bus-ebus.ua</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-text-muted font-bold">Офіційне представництво</span>
                  <span className="text-sm font-semibold text-white leading-relaxed mt-0.5">м. Чернівці, вул. Головна, 219 (Центральний автовокзал)</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-text-muted font-bold">Час роботи кас та підтримки</span>
                  <span className="text-sm font-semibold text-white mt-0.5">Каси: 06:00 – 22:00</span>
                  <span className="text-xs text-text-secondary">Гаряча лінія: Цілодобово 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Contact Form */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="p-8 rounded-3xl glass-effect border border-white/5 flex flex-col gap-6">
            <h3 className="font-bold text-white text-xl">Залишити повідомлення</h3>

            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); alert('Дякуємо! Ваше повідомлення надіслано. Диспетчер зв\'яжеться з вами найближчим часом.'); }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Ваше ім'я" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
                <input type="email" placeholder="Email" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
              </div>
              <input type="tel" placeholder="Номер телефону" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors" />
              <textarea placeholder="Ваше повідомлення або запитання про маршрут..." rows={5} required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-brand-blue/50 transition-colors resize-none" />
              <button type="submit" className="py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-all shadow-lg shadow-brand-blue/20 flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Надіслати повідомлення
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
