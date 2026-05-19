'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { MapPin, Calendar, Users, ArrowRight, Check, Trash2, Shield, Info, CreditCard, Sparkles, RefreshCw, Loader2, Lock, Smartphone } from 'lucide-react';
import { MOCK_ROUTES, MOCK_BUSES, Route } from '@/lib/db';

// Cities list
const CITIES = ['Чернівці', 'Київ', 'Львів', 'Одеса', 'Варшава', 'Прага', 'Бухарест'];

const passengerSchema = z.object({
  firstName: z.string().min(2, 'Ім\'я має бути не менше 2 символів'),
  lastName: z.string().min(2, 'Прізвище має бути не менше 2 символів'),
  email: z.string().email('Некоректний Email'),
  phone: z.string().regex(/^\+?380\d{9}$/, 'Формат має бути +380XXXXXXXXX'),
  luggage: z.string(),
  // Payment card validation if selected
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvc: z.string().optional(),
  cardName: z.string().optional()
});

type PassengerFormValues = z.infer<typeof passengerSchema>;

function BookingPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Booking Steps: 1 = Route Selection, 2 = Seats, 3 = Payment & Checkout, 4 = Ticket
  const [step, setStep] = useState(1);

  // Origin & Destination selectors
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

  // Checkout states
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'express'>('card');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentStepText, setPaymentStepText] = useState('');

  // pre-population of search queries from URL
  useEffect(() => {
    const fromParam = searchParams.get('from');
    const toParam = searchParams.get('to');
    const dateParam = searchParams.get('date');

    if (fromParam && CITIES.includes(fromParam)) {
      setFromCity(fromParam);
    }
    if (toParam && CITIES.includes(toParam)) {
      setToCity(toParam);
    }
    if (dateParam) {
      setSelectedDate(dateParam);
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setSelectedDate(tomorrow.toISOString().split('T')[0]);
    }
  }, [searchParams]);

  // Dynamically find and set route when cities are selected
  useEffect(() => {
    if (fromCity && toCity) {
      const match = MOCK_ROUTES.find(
        (r) => r.from === fromCity && r.to === toCity
      );
      if (match) {
        setSelectedRoute(match);
        setSelectedTime(match.schedule[0]);
      } else {
        setSelectedRoute(null);
        setSelectedTime('');
      }
    } else {
      setSelectedRoute(null);
      setSelectedTime('');
    }
  }, [fromCity, toCity]);

  // Form Setup
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<PassengerFormValues>({
    resolver: zodResolver(passengerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '+380',
      luggage: '1',
      cardNumber: '',
      cardExpiry: '',
      cardCvc: '',
      cardName: ''
    }
  });

  // Pre-populate passenger details if logged in
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem('currentUser');
      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          if (user.name) {
            const parts = user.name.split(' ');
            setValue('firstName', parts[0] || '');
            setValue('lastName', parts[1] || '');
          }
          if (user.email) {
            setValue('email', user.email);
          }
        } catch (e) {}
      }
    }
  }, [setValue]);

  // Card formatting
  const cardNumberValue = watch('cardNumber');
  const cardExpiryValue = watch('cardExpiry');

  useEffect(() => {
    if (cardNumberValue) {
      const cleaned = cardNumberValue.replace(/\D/g, '').substring(0, 16);
      const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
      if (formatted !== cardNumberValue) {
        setValue('cardNumber', formatted);
      }
    }
  }, [cardNumberValue, setValue]);

  useEffect(() => {
    if (cardExpiryValue) {
      const cleaned = cardExpiryValue.replace(/\D/g, '').substring(0, 4);
      let formatted = cleaned;
      if (cleaned.length > 2) {
        formatted = `${cleaned.substring(0, 2)}/${cleaned.substring(2)}`;
      }
      if (formatted !== cardExpiryValue) {
        setValue('cardExpiry', formatted);
      }
    }
  }, [cardExpiryValue, setValue]);

  const ticketPrice = selectedRoute ? selectedRoute.price : 0;
  const totalAmount = ticketPrice * selectedSeats.length;

  const totalBusSeatsCount = 48;
  const occupiedSeats = [3, 7, 12, 18, 22, 29, 35, 41];

  const toggleSeat = (seatNum: number) => {
    if (occupiedSeats.includes(seatNum)) return;
    if (selectedSeats.includes(seatNum)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNum));
    } else {
      setSelectedSeats([...selectedSeats, seatNum]);
    }
  };

  const handleNextStep = () => {
    if (step === 1 && (!selectedRoute || !selectedDate || !selectedTime)) {
      alert('Будь ласка, оберіть дійсний маршрут, дату та час відправлення.');
      return;
    }
    if (step === 2 && selectedSeats.length === 0) {
      alert('Будь ласка, оберіть хоча б одне місце в салоні автобуса.');
      return;
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const [passengerDetails, setPassengerDetails] = useState<PassengerFormValues | null>(null);
  const [ticketId, setTicketId] = useState('');

  const onSubmitCheckout = (data: PassengerFormValues) => {
    if (!selectedRoute) return;
    // Validate card inputs if using card payment
    if (paymentMethod === 'card') {
      if (!data.cardNumber || data.cardNumber.replace(/\s/g, '').length !== 16) {
        alert('Будь ласка, введіть дійсний 16-значний номер картки.');
        return;
      }
      if (!data.cardExpiry || !/^\d{2}\/\d{2}$/.test(data.cardExpiry)) {
        alert('Будь ласка, введіть термін дії у форматі ММ/РР.');
        return;
      }
      if (!data.cardCvc || data.cardCvc.replace(/\D/g, '').length !== 3) {
        alert('Будь ласка, введіть 3-значний CVC код.');
        return;
      }
      if (!data.cardName || data.cardName.trim().length < 3) {
        alert('Будь ласка, введіть ім\'я власника картки.');
        return;
      }
    }

    setPassengerDetails(data);
    setIsProcessingPayment(true);

    // Multi-step animated transaction simulation
    const steps = [
      'Ініціалізація Stripe Secure Connect...',
      'Токенізація платіжних даних...',
      'Запит авторизації банку (3D Secure)...',
      'Платіж успішно підтверджено!'
    ];

    let currentStepIdx = 0;
    setPaymentStepText(steps[0]);

    const interval = setInterval(() => {
      currentStepIdx++;
      if (currentStepIdx < steps.length) {
        setPaymentStepText(steps[currentStepIdx]);
      } else {
        clearInterval(interval);
        setIsProcessingPayment(false);
        
        // Generate persistent ticket ID
        const tId = `#TKT-${Math.floor(Math.random() * 89999) + 10000}`;
        setTicketId(tId);

        // Save booking to localStorage
        const newBooking = {
          id: tId,
          from: selectedRoute.from,
          to: selectedRoute.to,
          date: selectedDate,
          time: selectedTime,
          seats: selectedSeats,
          amount: totalAmount,
          passenger: {
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            phone: data.phone
          },
          status: 'Paid',
          createdAt: new Date().toISOString()
        };

        const existingBookingsStr = localStorage.getItem('userBookings');
        let bookings = [];
        if (existingBookingsStr) {
          try {
            bookings = JSON.parse(existingBookingsStr);
          } catch (e) {}
        }
        bookings.push(newBooking);
        localStorage.setItem('userBookings', JSON.stringify(bookings));

        setStep(4);
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative min-h-[80vh]">
      {/* Background glow */}
      <div className="absolute top-[20%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />

      {/* Booking Progress Bar */}
      <div className="mb-12 max-w-3xl mx-auto">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-white/5 -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-[2px] bg-brand-blue -translate-y-1/2 z-0 transition-all duration-500"
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          />

          {[
            { s: 1, label: 'Рейс' },
            { s: 2, label: 'Місця' },
            { s: 3, label: 'Оплата' },
            { s: 4, label: 'Квиток' }
          ].map((item) => (
            <div key={item.s} className="flex flex-col items-center z-10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border transition-all duration-300 ${
                  step >= item.s
                    ? 'bg-brand-blue border-brand-blue text-white shadow-lg shadow-brand-blue/30'
                    : 'bg-[#0E1325] border-white/10 text-text-secondary'
                }`}
              >
                {step > item.s ? <Check className="w-5 h-5" /> : item.s}
              </div>
              <span className={`text-xs mt-2 font-medium ${step >= item.s ? 'text-white' : 'text-text-muted'}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Processing Modal Overlay */}
      <AnimatePresence>
        {isProcessingPayment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#05070D]/90 backdrop-blur-md flex items-center justify-center p-6"
          >
            <div className="max-w-md w-full p-8 rounded-3xl glass-effect border border-white/5 text-center flex flex-col items-center gap-6 shadow-2xl relative">
              <div className="absolute top-0 left-0 w-full h-[4px] bg-brand-blue animate-pulse" />
              <div className="w-16 h-16 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>
              <h3 className="text-xl font-bold text-white">Обробка транзакції</h3>
              <p className="text-sm font-semibold text-brand-blue tracking-wide bg-brand-blue/5 border border-brand-blue/10 px-4 py-2 rounded-xl">
                {paymentStepText}
              </p>
              <p className="text-xs text-text-muted">
                Будь ласка, не закривайте вікно та не перезавантажуйте сторінку. Ми зв&apos;язуємося з серверами шлюзу Stripe.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {/* STEP 1: Connected Route Search */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Options Left */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <h2 className="text-2xl font-bold font-heading text-white">1. Оберіть напрямок та дату подорожі</h2>

              <div className="p-8 rounded-3xl glass-effect border border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* From Selector */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-text-secondary flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-blue" /> Звідки
                  </span>
                  <select
                    value={fromCity}
                    onChange={(e) => {
                      setFromCity(e.target.value);
                      if (e.target.value === toCity) setToCity('');
                    }}
                    className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                  >
                    <option value="" className="bg-[#0E1325]">Оберіть місто відправлення</option>
                    {CITIES.map((c) => (
                      <option key={c} value={c} className="bg-[#0E1325]">{c}</option>
                    ))}
                  </select>
                </div>

                {/* To Selector */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-text-secondary flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-amber" /> Куди
                  </span>
                  <select
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    disabled={!fromCity}
                    className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors disabled:opacity-40"
                  >
                    <option value="" className="bg-[#0E1325]">Оберіть місто прибуття</option>
                    {CITIES.filter((c) => c !== fromCity).map((c) => (
                      <option key={c} value={c} className="bg-[#0E1325]">{c}</option>
                    ))}
                  </select>
                </div>

                {/* Date Input */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-text-secondary flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-brand-blue" /> Дата
                  </span>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                  />
                </div>
              </div>

              {/* Matching route displays */}
              {selectedRoute ? (
                <div className="flex flex-col gap-4">
                  <span className="text-xs font-semibold text-text-muted">Знайдено прямий рейс</span>
                  <div className="p-6 rounded-2xl glass-effect border border-brand-blue/20 bg-brand-blue/[0.01] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-text-muted">Маршрут</span>
                      <span className="text-xl font-bold text-white">
                        {selectedRoute.from} &rarr; {selectedRoute.to}
                      </span>
                      <span className="text-xs text-text-secondary mt-1">
                        Відстань: {selectedRoute.distance} | Час у дорозі: {selectedRoute.duration}
                      </span>
                      <div className="flex gap-2 mt-2">
                        {selectedRoute.stops.map((stop, idx) => (
                          <span key={stop} className="text-[10px] bg-white/5 border border-white/5 text-text-secondary px-2 py-0.5 rounded">
                            {stop}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto border-t sm:border-0 border-white/5 pt-4 sm:pt-0">
                      <span className="text-xs text-text-muted">Час відправлення</span>
                      <div className="flex gap-2">
                        {selectedRoute.schedule.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSelectedTime(t)}
                            className={`px-4 py-2 rounded-xl border text-xs font-bold transition-all duration-300 ${
                              selectedTime === t
                                ? 'bg-brand-blue border-brand-blue text-white shadow-md shadow-brand-blue/20'
                                : 'bg-white/5 border-white/5 text-text-secondary hover:bg-white/10'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                      <span className="text-2xl font-black text-white font-heading mt-2">{selectedRoute.price} грн</span>
                    </div>
                  </div>
                </div>
              ) : (
                fromCity && toCity && (
                  <div className="p-6 rounded-2xl border border-red-500/10 bg-red-500/[0.01] flex gap-3 text-sm text-red-400">
                    <Info className="w-5 h-5 shrink-0" />
                    На жаль, на обраний напрямок немає прямого сполучення. Спробуйте обрати пересадку через Львів або Київ.
                  </div>
                )
              )}
            </div>

            {/* Sidebar Right Summary */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl glass-effect border border-white/5 flex flex-col gap-6 sticky top-24">
                <h3 className="font-bold text-white text-lg">Деталі поїздки</h3>
                {selectedRoute ? (
                  <div className="flex flex-col gap-4 text-sm">
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-text-secondary">Напрямок:</span>
                      <span className="font-bold text-white">{selectedRoute.from} &rarr; {selectedRoute.to}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-text-secondary">Дата:</span>
                      <span className="font-bold text-white">{selectedDate}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-text-secondary">Час відправлення:</span>
                      <span className="font-bold text-white">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-text-secondary">Вартість квитка:</span>
                      <span className="font-bold text-white">{selectedRoute.price} грн</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Будь ласка, оберіть початкове та кінцеве місто для миттєвого пошуку рейсів та зручностей.
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!selectedRoute}
                  className="w-full py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/20"
                >
                  Вибрати місце
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 2: Seat Selection Grid */}
        {step === 2 && selectedRoute && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Visual Bus Grid */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold font-heading text-white">2. Виберіть місце в салоні</h2>
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded bg-white/5 border border-white/10 block" /> Вільні</span>
                  <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded bg-brand-blue block" /> Вибрані</span>
                  <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded bg-white/20 border border-white/5 block" /> Зайняті</span>
                </div>
              </div>

              <div className="p-8 rounded-3xl glass-effect border border-white/5 max-w-xl mx-auto w-full relative">
                {/* Bus Front Driver */}
                <div className="flex justify-between items-center border-b border-white/5 pb-8 mb-8 text-text-muted">
                  <div className="font-bold text-xs uppercase tracking-wider">Передня частина автобуса</div>
                  <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center bg-white/5 font-bold text-xs">Кермо</div>
                </div>

                {/* Seat Matrix */}
                <div className="grid grid-cols-5 gap-y-4 gap-x-2 justify-items-center">
                  {Array.from({ length: 12 }).map((_, rowIndex) => (
                    <React.Fragment key={rowIndex}>
                      {/* Left Seats (1, 2) */}
                      {Array.from({ length: 2 }).map((_, colIndex) => {
                        const seatNum = rowIndex * 4 + colIndex + 1;
                        const isOccupied = occupiedSeats.includes(seatNum);
                        const isSelected = selectedSeats.includes(seatNum);
                        return (
                          <button
                            key={colIndex}
                            onClick={() => toggleSeat(seatNum)}
                            className={`w-10 h-10 rounded-xl font-bold text-xs flex items-center justify-center transition-all ${
                              isOccupied
                                ? 'bg-white/20 text-white/40 cursor-not-allowed border border-white/5'
                                : isSelected
                                ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/30 border border-brand-blue'
                                : 'bg-white/5 text-white hover:bg-white/10 border border-white/5 hover:border-white/10'
                            }`}
                            disabled={isOccupied}
                          >
                            {seatNum}
                          </button>
                        );
                      })}

                      {/* Aisle */}
                      <div className="w-10" />

                      {/* Right Seats (3, 4) */}
                      {Array.from({ length: 2 }).map((_, colIndex) => {
                        const seatNum = rowIndex * 4 + colIndex + 3;
                        const isOccupied = occupiedSeats.includes(seatNum);
                        const isSelected = selectedSeats.includes(seatNum);
                        return (
                          <button
                            key={colIndex}
                            onClick={() => toggleSeat(seatNum)}
                            className={`w-10 h-10 rounded-xl font-bold text-xs flex items-center justify-center transition-all ${
                              isOccupied
                                ? 'bg-white/20 text-white/40 cursor-not-allowed border border-white/5'
                                : isSelected
                                ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/30 border border-brand-blue'
                                : 'bg-white/5 text-white hover:bg-white/10 border border-white/5 hover:border-white/10'
                            }`}
                            disabled={isOccupied}
                          >
                            {seatNum}
                          </button>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Right Summary */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl glass-effect border border-white/5 flex flex-col gap-6 sticky top-24">
                <h3 className="font-bold text-white text-lg">Ваше бронювання</h3>
                <div className="flex flex-col gap-4 text-sm border-b border-white/5 pb-4">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Маршрут:</span>
                    <span className="font-bold text-white">{selectedRoute.from} &rarr; {selectedRoute.to}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Час відправлення:</span>
                    <span className="font-bold text-white">{selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Місця:</span>
                    <span className="font-bold text-brand-blue">
                      {selectedSeats.length > 0 ? selectedSeats.sort((a,b)=>a-b).join(', ') : 'Не вибрано'}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-text-secondary">Загальна вартість</span>
                  <span className="text-2xl font-black text-white font-heading">{totalAmount} грн</span>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="flex-1 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold text-sm transition-all"
                  >
                    Назад
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={selectedSeats.length === 0}
                    className="flex-[2] py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/20"
                  >
                    Оформити квиток
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 3: Real Checkout Panel */}
        {step === 3 && selectedRoute && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Form & Payment */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <h2 className="text-2xl font-bold font-heading text-white">3. Оформлення та оплата замовлення</h2>

              <form onSubmit={handleSubmit(onSubmitCheckout)} className="flex flex-col gap-6">
                {/* Passenger Info card */}
                <div className="p-8 rounded-3xl glass-effect border border-white/5 flex flex-col gap-6">
                  <h3 className="font-bold text-white text-base">Дані пасажира</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-text-secondary">Ім&apos;я</label>
                      <input
                        {...register('firstName')}
                        placeholder="Іван"
                        className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                      />
                      {errors.firstName && <span className="text-xs text-red-500 font-semibold">{errors.firstName.message}</span>}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-text-secondary">Прізвище</label>
                      <input
                        {...register('lastName')}
                        placeholder="Петренко"
                        className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                      />
                      {errors.lastName && <span className="text-xs text-red-500 font-semibold">{errors.lastName.message}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-text-secondary">Email для отримання квитка</label>
                      <input
                        {...register('email')}
                        placeholder="ivan@gmail.com"
                        className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                      />
                      {errors.email && <span className="text-xs text-red-500 font-semibold">{errors.email.message}</span>}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-text-secondary">Номер телефону</label>
                      <input
                        {...register('phone')}
                        placeholder="+380991234567"
                        className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                      />
                      {errors.phone && <span className="text-xs text-red-500 font-semibold">{errors.phone.message}</span>}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-text-secondary">Багаж (кількість сумок)</label>
                    <select
                      {...register('luggage')}
                      className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                    >
                      <option value="0" className="bg-[#0E1325]">Без багажу (тільки ручна поклажа)</option>
                      <option value="1" className="bg-[#0E1325]">1 велика валіза (включена у вартість)</option>
                      <option value="2" className="bg-[#0E1325]">2 великі валізи</option>
                      <option value="3" className="bg-[#0E1325]">3 великі валізи</option>
                    </select>
                  </div>
                </div>

                {/* Stripe / Google Pay Checkout Card */}
                <div className="p-8 rounded-3xl glass-effect border border-white/5 flex flex-col gap-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-white text-base">Платіжний метод</h3>
                    <div className="flex items-center gap-1.5 text-xs text-text-muted">
                      <Lock className="w-3.5 h-3.5 text-brand-green" /> Stripe 256-bit шифрування
                    </div>
                  </div>

                  {/* Payment Tabs */}
                  <div className="flex gap-4 p-1 rounded-xl bg-white/5 border border-white/5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                        paymentMethod === 'card'
                          ? 'bg-brand-blue text-white shadow-md'
                          : 'text-text-secondary hover:text-white'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      Кредитна картка
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('express')}
                      className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                        paymentMethod === 'express'
                          ? 'bg-brand-blue text-white shadow-md'
                          : 'text-text-secondary hover:text-white'
                      }`}
                    >
                      <Smartphone className="w-4 h-4" />
                      Apple / Google Pay
                    </button>
                  </div>

                  {paymentMethod === 'card' ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col gap-5"
                    >
                      {/* Card number */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-text-secondary">Номер карти</label>
                        <div className="relative">
                          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                          <input
                            {...register('cardNumber')}
                            placeholder="0000 0000 0000 0000"
                            className="w-full bg-white/5 border border-white/5 rounded-xl pl-11 pr-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {/* Expiry */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-text-secondary">Термін дії</label>
                          <input
                            {...register('cardExpiry')}
                            placeholder="MM/YY"
                            maxLength={5}
                            className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors text-center"
                          />
                        </div>

                        {/* CVC */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-text-secondary">CVC / CVV</label>
                          <input
                            type="password"
                            {...register('cardCvc')}
                            placeholder="•••"
                            maxLength={3}
                            className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors text-center"
                          />
                        </div>
                      </div>

                      {/* Cardholder Name */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-text-secondary">Ім&apos;я власника карти</label>
                        <input
                          {...register('cardName')}
                          placeholder="DMYTRO MELNYK"
                          className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors uppercase"
                        />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col gap-4 py-6"
                    >
                      {/* Apple Pay Button */}
                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl bg-black hover:bg-black/90 text-white font-bold text-base transition-colors flex items-center justify-center gap-2 border border-white/10 shadow-lg"
                      >
                        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                          <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C3.76 16.48 3.5 9.8 7.37 9.4c1.4.15 2.2.84 3.03.88.98.05 2.1-.85 3.82-.67 1.76.2 3.1 1 3.83 2.27-3.58 2.18-3 6.84.73 8.4zM12.03 9.08c-.08-2.6 2.13-4.8 4.78-4.94.3 2.92-2.73 5.16-4.78 4.94z"/>
                        </svg>
                        Apple Pay
                      </button>

                      {/* Google Pay Button */}
                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl bg-white hover:bg-neutral-50 text-[#3c4043] font-bold text-base transition-colors flex items-center justify-center gap-2 border border-neutral-200 shadow-lg"
                      >
                        <svg className="w-6 h-6" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M21.35 11.1H12v3.8h5.38c-.24 1.28-.96 2.37-2.04 3.1v2.57h3.3c1.93-1.78 3.04-4.4 3.04-7.47 0-.7-.06-1.37-.17-2z"/>
                          <path fill="#34A853" d="M12 21c2.43 0 4.47-.8 5.96-2.2l-3.3-2.57c-.9.6-2.07.97-3.66.97-2.82 0-5.2-1.9-6.05-4.47H1.57v2.66C3.07 18.3 7.23 21 12 21z"/>
                          <path fill="#FBBC05" d="M5.95 12.74a5.36 5.36 0 0 1 0-3.48V6.6H1.57A11.96 11.96 0 0 0 0 11c0 1.58.3 3.1.86 4.5l4.3-3.4-.2-.36z"/>
                          <path fill="#EA4335" d="M12 6.3c1.32 0 2.5.45 3.44 1.35l2.58-2.58C16.46 3.5 14.43 3 12 3 7.23 3 3.07 5.7 1.57 8.66l4.38 3.4c.85-2.57 3.23-4.47 6.05-4.47z"/>
                        </svg>
                        Google Pay
                      </button>
                    </motion.div>
                  )}

                  <div className="flex gap-4 mt-6">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="flex-1 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold text-sm transition-all"
                    >
                      Назад
                    </button>
                    <button
                      type="submit"
                      className="flex-[2] py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-all shadow-lg shadow-brand-blue/20 flex items-center justify-center gap-2"
                    >
                      Оплатити {totalAmount} грн
                      <Sparkles className="w-4 h-4 text-brand-amber animate-pulse" />
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Sidebar Right Summary */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl glass-effect border border-white/5 flex flex-col gap-6 sticky top-24">
                <h3 className="font-bold text-white text-lg">Ваше замовлення</h3>
                <div className="flex flex-col gap-4 text-sm border-b border-white/5 pb-4">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Рейс:</span>
                    <span className="font-bold text-white">{selectedRoute.from} &rarr; {selectedRoute.to}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Дата:</span>
                    <span className="font-bold text-white">{selectedDate} ({selectedTime})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Місця:</span>
                    <span className="font-bold text-brand-blue">{selectedSeats.sort((a,b)=>a-b).join(', ')}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-text-secondary">До сплати</span>
                  <span className="text-2xl font-black text-white font-heading">{totalAmount} грн</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 4: Confirmation & Ticket QR Code */}
        {step === 4 && selectedRoute && passengerDetails && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl mx-auto flex flex-col items-center gap-8"
          >
            <div className="text-center flex flex-col gap-3">
              <div className="w-16 h-16 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mx-auto shadow-lg shadow-brand-green/20">
                <Check className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold font-heading text-white">Бронювання підтверджено!</h2>
              <p className="text-text-secondary text-sm">Ваш квиток сформовано та надіслано на {passengerDetails.email}</p>
            </div>

            {/* Ticket Graphic Design */}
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
                    <span className="font-mono text-xs font-bold text-brand-amber">{ticketId}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-text-muted uppercase tracking-wider">Пасажир</span>
                    <span className="font-bold text-white text-sm">{passengerDetails.firstName} {passengerDetails.lastName}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-text-muted uppercase tracking-wider">Телефон</span>
                    <span className="font-bold text-white text-sm">{passengerDetails.phone}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-text-muted uppercase tracking-wider">Рейс</span>
                    <span className="font-bold text-brand-blue text-sm">{selectedRoute.from} &rarr; {selectedRoute.to}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-text-muted uppercase tracking-wider">Дата &amp; Час</span>
                    <span className="font-bold text-white text-sm">{selectedDate} - {selectedTime}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-text-muted uppercase tracking-wider">Номер місця</span>
                    <span className="font-bold text-white text-sm">{selectedSeats.sort((a,b)=>a-b).join(', ')}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-text-muted uppercase tracking-wider">Вартість</span>
                    <span className="font-extrabold text-brand-green text-sm">{totalAmount} грн</span>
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
                    <Shield className="w-4 h-4 text-brand-green" /> Електронний квиток
                  </span>
                  <span className="text-xs text-text-secondary max-w-[300px]">
                    Пред&apos;явіть цей QR-код водієві при посадці. Роздруковувати квиток не обов&apos;язково.
                  </span>
                </div>

                {/* Cyberpunk Futuristic QR SVG Art */}
                <div className="w-32 h-32 p-3 bg-white rounded-2xl flex items-center justify-center shrink-0 border-4 border-brand-blue shadow-lg shadow-brand-blue/10">
                  <svg className="w-full h-full text-[#070A13]" viewBox="0 0 100 100" fill="currentColor">
                    {/* Outer corners */}
                    <rect x="5" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="8" />
                    <rect x="70" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="8" />
                    <rect x="5" y="70" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="8" />
                    {/* Inner dots */}
                    <rect x="13" y="13" width="9" height="9" />
                    <rect x="78" y="13" width="9" height="9" />
                    <rect x="13" y="78" width="9" height="9" />
                    {/* Random bits */}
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

            <button
              onClick={() => router.push('/')}
              className="px-8 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-all duration-300"
            >
              Повернутись на головну
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#070A13]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-blue" />
      </div>
    }>
      <BookingPageContent />
    </Suspense>
  );
}
