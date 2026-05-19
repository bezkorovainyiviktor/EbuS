'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Calendar, MapPin, Ticket, ShieldCheck, Mail, Phone, LogOut, ArrowRight, ShieldAlert, Sparkles, X, ChevronRight } from 'lucide-react';

interface Booking {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  seats: number[];
  amount: number;
  passenger: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  status: string;
  createdAt: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem('currentUser');
      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          setCurrentUser(user);

          // Get bookings
          const bookingsStr = localStorage.getItem('userBookings');
          if (bookingsStr) {
            const allBookings = JSON.parse(bookingsStr) as Booking[];
            // Filter bookings by current logged in user's email
            const userBookings = allBookings.filter(
              (b) => b.passenger.email.toLowerCase() === user.email.toLowerCase()
            );
            // Sort by date/time descending
            userBookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            setBookings(userBookings);
          }
        } catch (e) {
          console.error(e);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    window.dispatchEvent(new Event('authChange'));
    router.push('/');
  };

  if (!isLoaded) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-blue" />
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto my-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 rounded-3xl glass-effect border border-white/5 shadow-2xl flex flex-col items-center gap-6"
        >
          <div className="w-16 h-16 rounded-full bg-brand-amber/10 text-brand-amber flex items-center justify-center">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">Вхід не виконано</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Будь ласка, увійдіть у свій акаунт або зареєструйтесь, щоб переглянути особистий профіль та придбані квитки.
          </p>
          <div className="flex gap-4 w-full mt-2">
            <button
              onClick={() => router.push('/login')}
              className="flex-1 py-3 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-all"
            >
              Увійти
            </button>
            <button
              onClick={() => router.push('/register')}
              className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold text-sm transition-all"
            >
              Реєстрація
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Split into active/past bookings
  const now = new Date();
  const activeBookings = bookings.filter((b) => new Date(b.date) >= new Date(now.setHours(0,0,0,0)));
  const pastBookings = bookings.filter((b) => new Date(b.date) < new Date(now.setHours(0,0,0,0)));

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative min-h-[80vh]">
      {/* Background Glows */}
      <div className="absolute top-[10%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[25vw] h-[25vw] rounded-full bg-brand-amber/5 blur-[100px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Profile Card Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 rounded-3xl glass-effect border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-[4px] bg-brand-blue" />
            
            <div className="flex flex-col items-center text-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-2xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue text-3xl font-black uppercase shadow-inner">
                {currentUser.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{currentUser.name}</h2>
                <span className="text-xs text-text-secondary uppercase tracking-wider font-semibold">Преміум Клієнт</span>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/5 pt-6 text-sm">
              <div className="flex items-center gap-3 text-text-secondary">
                <Mail className="w-4 h-4 text-brand-blue" />
                <span className="truncate">{currentUser.email}</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <Phone className="w-4 h-4 text-brand-blue" />
                <span>+380 (44) 123-45-67</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <User className="w-4 h-4 text-brand-blue" />
                <span>ID користувача: #U-{Math.floor(currentUser.email.charCodeAt(0) * 123)}</span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full mt-8 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-red-500/10 hover:border-red-500/20 text-white hover:text-red-400 font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Вийти з акаунту
            </button>
          </motion.div>

          {/* Quick Info / Loyalty Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-3xl glass-effect border border-white/5 bg-gradient-to-br from-brand-blue/5 to-purple-600/5 relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-bold text-brand-amber uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 animate-pulse" /> Клуб привілеїв
              </span>
              <span className="text-2xl font-black text-white font-heading">{bookings.length * 10}XP</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed mb-4">
              Накопичуйте бали за кожну поїздку та обмінюйте їх на безкоштовний багаж або VIP-місце.
            </p>
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-brand-amber rounded-full" style={{ width: `${(bookings.length * 10) % 100}%` }} />
            </div>
            <div className="flex justify-between text-[10px] text-text-muted mt-2">
              <span>Рівень {(bookings.length / 10) >= 1 ? Math.floor(bookings.length / 10) + 1 : 1}</span>
              <span>Наступний рівень: {100 - ((bookings.length * 10) % 100)}XP</span>
            </div>
          </motion.div>
        </div>

        {/* Bookings & Travel History */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <h1 className="text-3xl font-bold font-heading text-white">Мої поїздки</h1>

          {/* Active / Current Tickets */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Ticket className="w-5 h-5 text-brand-blue" />
              Активні квитки ({activeBookings.length})
            </h3>

            {activeBookings.length === 0 ? (
              <div className="p-8 rounded-3xl glass-effect border border-white/5 text-center flex flex-col items-center gap-4">
                <p className="text-sm text-text-secondary">У вас немає активних бронювань.</p>
                <button
                  onClick={() => router.push('/booking')}
                  className="px-6 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-xs transition-all flex items-center gap-1.5"
                >
                  Купити перший квиток
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeBookings.map((booking) => (
                  <motion.div
                    key={booking.id}
                    className="p-5 rounded-2xl glass-effect border border-white/5 flex flex-col gap-4 relative overflow-hidden group hover:border-brand-blue/30 transition-all"
                  >
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-brand-blue" />
                    
                    <div className="flex justify-between items-start">
                      <span className="font-mono text-xs font-bold text-brand-amber">{booking.id}</span>
                      <span className="text-[10px] bg-brand-green/10 text-brand-green border border-brand-green/20 px-2 py-0.5 rounded-md font-bold uppercase">
                        Оплачено
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-text-muted">ЗВІДКИ</span>
                        <span className="font-bold text-white">{booking.from}</span>
                      </div>
                      <div className="flex-1 mx-3 h-[1px] bg-white/10 relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brand-blue" />
                      </div>
                      <div className="flex flex-col text-right">
                        <span className="text-[10px] text-text-muted">КУДИ</span>
                        <span className="font-bold text-white">{booking.to}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4 text-xs text-text-secondary">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-brand-blue" />
                        <span>{booking.date} ({booking.time})</span>
                      </div>
                      <div className="flex items-center gap-2 justify-end">
                        <Ticket className="w-3.5 h-3.5 text-brand-blue" />
                        <span>Місця: {booking.seats.join(', ')}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedBooking(booking)}
                      className="w-full mt-2 py-2 rounded-xl bg-brand-blue/10 hover:bg-brand-blue hover:text-white text-brand-blue text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                    >
                      Показати квиток &amp; QR
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Past / Completed History */}
          <div className="flex flex-col gap-4 mt-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-text-muted" />
              Історія поїздок ({pastBookings.length})
            </h3>

            {pastBookings.length === 0 ? (
              <p className="text-xs text-text-muted italic pl-2">Тут будуть відображатися завершені поїздки.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {pastBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-4 rounded-xl border border-white/5 bg-white/[0.01] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm text-text-secondary"
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white">{booking.from} &rarr; {booking.to}</span>
                        <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-text-muted font-mono">{booking.id}</span>
                      </div>
                      <span className="text-xs text-text-muted">{booking.date} (відправлення: {booking.time})</span>
                    </div>

                    <div className="flex sm:items-end flex-col gap-1 w-full sm:w-auto">
                      <span className="font-semibold text-white">{booking.amount} грн</span>
                      <span className="text-[10px] text-text-muted">Місця: {booking.seats.join(', ')}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Ticket Inspector Modal Popup */}
      <AnimatePresence>
        {selectedBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#05070D]/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            <div className="max-w-xl w-full relative">
              {/* Close trigger */}
              <button
                onClick={() => setSelectedBooking(null)}
                className="absolute top-[-48px] right-0 text-text-secondary hover:text-white p-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
              >
                <span>Закрити</span>
                <X className="w-5 h-5" />
              </button>

              {/* Ticket Graphic Design Card */}
              <div className="w-full rounded-3xl glass-effect border border-white/5 overflow-hidden shadow-2xl relative">
                <div className="absolute top-0 left-0 w-full h-[6px] bg-brand-blue" />

                {/* Ticket Top */}
                <div className="p-8 border-b border-white/5 border-dashed relative">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-text-muted uppercase tracking-wider font-bold">Перевізник</span>
                      <span className="font-bold text-white text-base">КООП &quot;Бус, є бус&quot;</span>
                    </div>
                    <div className="text-right flex flex-col">
                      <span className="text-[10px] text-text-muted uppercase tracking-wider font-bold">Номер квитка</span>
                      <span className="font-mono text-xs font-bold text-brand-amber">{selectedBooking.id}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-text-muted uppercase tracking-wider">Пасажир</span>
                      <span className="font-bold text-white text-sm">
                        {selectedBooking.passenger.firstName} {selectedBooking.passenger.lastName}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-text-muted uppercase tracking-wider">Телефон</span>
                      <span className="font-bold text-white text-sm">{selectedBooking.passenger.phone}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-text-muted uppercase tracking-wider">Рейс</span>
                      <span className="font-bold text-brand-blue text-sm">
                        {selectedBooking.from} &rarr; {selectedBooking.to}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-text-muted uppercase tracking-wider">Дата &amp; Час</span>
                      <span className="font-bold text-white text-sm">{selectedBooking.date} - {selectedBooking.time}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-text-muted uppercase tracking-wider">Номер місця</span>
                      <span className="font-bold text-white text-sm">{selectedBooking.seats.join(', ')}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-text-muted uppercase tracking-wider">Вартість</span>
                      <span className="font-extrabold text-brand-green text-sm">{selectedBooking.amount} грн</span>
                    </div>
                  </div>

                  {/* Ticket cut holes */}
                  <div className="absolute bottom-[-10px] left-[-10px] w-5 h-5 rounded-full bg-[#070A13] border-r border-white/5" />
                  <div className="absolute bottom-[-10px] right-[-10px] w-5 h-5 rounded-full bg-[#070A13] border-l border-white/5" />
                </div>

                {/* Ticket Bottom QR part */}
                <div className="p-8 bg-[#0E1325]/40 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex flex-col gap-1 text-center sm:text-left">
                    <span className="font-bold text-white text-sm flex items-center gap-1.5 justify-center sm:justify-start">
                      <ShieldCheck className="w-4 h-4 text-brand-green" /> Електронний квиток
                    </span>
                    <span className="text-xs text-text-secondary max-w-[280px]">
                      Пред&apos;явіть цей QR-код водієві при посадці. Роздруковувати квиток не обов&apos;язково.
                    </span>
                  </div>

                  {/* QR SVG Art */}
                  <div className="w-28 h-28 p-2.5 bg-white rounded-xl flex items-center justify-center shrink-0 border-4 border-brand-blue shadow-lg">
                    <svg className="w-full h-full text-[#070A13]" viewBox="0 0 100 100" fill="currentColor">
                      <rect x="5" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="8" />
                      <rect x="70" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="8" />
                      <rect x="5" y="70" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="8" />
                      <rect x="13" y="13" width="9" height="9" />
                      <rect x="78" y="13" width="9" height="9" />
                      <rect x="13" y="78" width="9" height="9" />
                      <rect x="40" y="5" width="8" height="15" />
                      <rect x="55" y="5" width="10" height="8" />
                      <rect x="40" y="28" width="25" height="8" />
                      <rect x="5" y="45" width="30" height="8" />
                      <rect x="40" y="45" width="12" height="12" />
                      <rect x="58" y="40" width="18" height="8" />
                      <rect x="80" y="38" width="15" height="15" />
                      <rect x="40" y="70" width="8" height="25" />
                      <rect x="58" y="75" width="35" height="8" />
                      <rect x="68" y="60" width="12" height="10" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
