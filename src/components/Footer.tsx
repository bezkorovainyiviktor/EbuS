import React from 'react';
import Link from 'next/link';
import { Bus, Phone, Mail, MapPin, ShieldCheck, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#05070D] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Info */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center shadow-lg shadow-brand-blue/30 group-hover:scale-105 transition-transform duration-300">
              <Bus className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              Бус, <span className="text-brand-blue group-hover:text-brand-amber transition-colors duration-300">є бус</span>
            </span>
          </Link>
          <p className="text-sm text-text-secondary leading-relaxed">
            Преміум транспортний кооператив Європейського стандарту. Забезпечуємо комфорт, безпеку та надійність у кожній подорожі.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-white flex items-center justify-center transition-all duration-300"
              aria-label="Facebook"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
              </svg>
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-white flex items-center justify-center transition-all duration-300"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-white flex items-center justify-center transition-all duration-300"
              aria-label="Twitter"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-6">
          <h4 className="font-semibold text-white tracking-wide">Компанія</h4>
          <nav className="flex flex-col gap-3">
            <Link href="/about" className="text-sm text-text-secondary hover:text-white transition-colors">
              Про компанію
            </Link>
            <Link href="/routes" className="text-sm text-text-secondary hover:text-white transition-colors">
              Популярні маршрути
            </Link>
            <Link href="/fleet" className="text-sm text-text-secondary hover:text-white transition-colors">
              Наш автопарк
            </Link>
            <Link href="/corporate" className="text-sm text-text-secondary hover:text-white transition-colors">
              Корпоративні послуги
            </Link>
            <Link href="/rentals" className="text-sm text-text-secondary hover:text-white transition-colors">
              Оренда автобусів
            </Link>
          </nav>
        </div>

        {/* Legal & FAQ Links */}
        <div className="flex flex-col gap-6">
          <h4 className="font-semibold text-white tracking-wide">Корисна інформація</h4>
          <nav className="flex flex-col gap-3">
            <Link href="/faq" className="text-sm text-text-secondary hover:text-white transition-colors">
              Поширені запитання (FAQ)
            </Link>
            <Link href="/contacts" className="text-sm text-text-secondary hover:text-white transition-colors">
              Контакти
            </Link>
            <Link href="/privacy" className="text-sm text-text-secondary hover:text-white transition-colors">
              Політика конфіденційності
            </Link>
            <Link href="/terms" className="text-sm text-text-secondary hover:text-white transition-colors">
              Умови використання квитків
            </Link>
          </nav>
        </div>

        {/* Direct Contacts */}
        <div className="flex flex-col gap-6">
          <h4 className="font-semibold text-white tracking-wide">Контакти</h4>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <a href="tel:+380441234567" className="text-sm text-white hover:text-brand-blue transition-colors">
                  +380 (44) 123-45-67
                </a>
                <span className="text-xs text-text-muted">Цілодобово 24/7</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <a href="mailto:info@bus-ebus.ua" className="text-sm text-text-secondary hover:text-white transition-colors">
                info@bus-ebus.ua
              </a>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <span className="text-sm text-text-secondary leading-relaxed">
                м. Чернівці, вул. Головна, 219 (Центральний автовокзал)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications and Badges */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-6 justify-center">
          <div className="flex items-center gap-2 text-xs text-text-muted border border-white/5 px-3 py-1.5 rounded-xl bg-white/[0.02]">
            <ShieldCheck className="w-4 h-4 text-brand-green" />
            Лицензія: № 98321-UA від 12.04.2024
          </div>
          <div className="flex items-center gap-2 text-xs text-text-muted border border-white/5 px-3 py-1.5 rounded-xl bg-white/[0.02]">
            <Award className="w-4 h-4 text-brand-amber" />
            100% Застраховані пасажири (ПЗУ Україна)
          </div>
        </div>

        <div className="text-xs text-text-muted text-center md:text-right">
          &copy; {new Date().getFullYear()} Бус, є бус. Всі права захищені.
        </div>
      </div>
    </footer>
  );
}
