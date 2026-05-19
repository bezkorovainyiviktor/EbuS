'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bus, Menu, X, ArrowRight, User, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '/', label: 'Головна' },
  { href: '/about', label: 'Про нас' },
  { href: '/routes', label: 'Маршрути' },
  { href: '/fleet', label: 'Автопарк' },
  { href: '/corporate', label: 'Корпоративні' },
  { href: '/rentals', label: 'Оренда' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contacts', label: 'Контакти' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);

  const checkAuth = () => {
    if (typeof window !== 'undefined') {
      const user = localStorage.getItem('currentUser');
      if (user) {
        try {
          setCurrentUser(JSON.parse(user));
        } catch (e) {
          setCurrentUser(null);
        }
      } else {
        setCurrentUser(null);
      }
    }
  };

  useEffect(() => {
    checkAuth();
    window.addEventListener('authChange', checkAuth);
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('authChange', checkAuth);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    window.dispatchEvent(new Event('authChange'));
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070A13]/85 border-b border-white/5 backdrop-blur-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center shadow-lg shadow-brand-blue/30 group-hover:scale-105 transition-transform duration-300">
            <Bus className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            Бус, <span className="text-brand-blue group-hover:text-brand-amber transition-colors duration-300">є бус</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-semibold tracking-wide uppercase transition-colors duration-200 relative py-1 ${
                  isActive ? 'text-white' : 'text-text-secondary hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-blue"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons / Auth info */}
        <div className="hidden lg:flex items-center gap-5">
          {currentUser ? (
            <div className="flex items-center gap-4">
              <Link href="/profile" className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="w-6 h-6 rounded-full bg-brand-blue flex items-center justify-center text-xs font-bold text-white uppercase">
                  {currentUser.name.charAt(0)}
                </div>
                <span className="text-xs font-semibold text-white">{currentUser.name}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 text-text-secondary hover:text-white transition-colors flex items-center gap-1.5 text-xs font-bold"
                title="Вийти"
              >
                <LogOut className="w-4 h-4" />
                Вийти
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-xs font-semibold text-text-secondary hover:text-white transition-colors"
              >
                Увійти
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 rounded-full text-xs font-semibold border border-white/10 hover:border-white/20 text-white transition-all duration-300"
              >
                Реєстрація
              </Link>
            </div>
          )}

          <Link
            href="/booking"
            className="px-5 py-2.5 rounded-full text-xs font-bold bg-brand-blue text-white hover:bg-brand-blue-hover transition-all duration-300 shadow-md shadow-brand-blue/20 hover:shadow-lg hover:shadow-brand-blue/40 flex items-center gap-2 group"
          >
            Квитки
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-text-secondary hover:text-white transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-white/5 bg-[#070A13]/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <nav className="flex flex-col gap-4">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-base font-semibold transition-colors ${
                        isActive ? 'text-white pl-2 border-l-2 border-brand-blue' : 'text-text-secondary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-white/5 pt-4 flex flex-col gap-4">
                {currentUser ? (
                  <div className="flex flex-col gap-2">
                    <Link
                      href="/profile"
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-semibold text-white flex items-center gap-2 hover:text-brand-blue transition-colors"
                    >
                      <User className="w-4 h-4 text-brand-blue" />
                      {currentUser.name} (Кабінет)
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                      className="text-sm text-left text-text-secondary hover:text-white font-medium flex items-center gap-2 mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      Вийти з акаунту
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <Link
                      href="/login"
                      onClick={() => setIsOpen(false)}
                      className="py-3 rounded-xl border border-white/5 text-center text-sm text-white font-semibold"
                    >
                      Увійти
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setIsOpen(false)}
                      className="py-3 rounded-xl bg-white/5 text-center text-sm text-white font-semibold"
                    >
                      Реєстрація
                    </Link>
                  </div>
                )}

                <Link
                  href="/booking"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3 rounded-xl bg-brand-blue text-white font-semibold flex items-center justify-center gap-2 hover:bg-brand-blue-hover transition-colors shadow-lg shadow-brand-blue/25"
                >
                  Бронювання квитків
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
