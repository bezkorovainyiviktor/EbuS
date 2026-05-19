'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQS = [
  { q: 'Як можна купити або забронювати квиток?', a: 'Ви можете придбати квиток онлайн на нашому сайті за допомогою картки будь-якого банку, вибравши бажаний рейс, дату та конкретні місця в автобусі. Після оплати електронний квиток з QR-кодом буде надіслано на вашу електронну пошту.' },
  { q: 'Чи обов\'язково друкувати електронний квиток?', a: 'Ні, друкувати квиток не обов\'язково. Достатньо показати водієві або стюарду QR-код квитка на екрані вашого мобільного телефону при посадці.' },
  { q: 'Які правила перевезення багажу?', a: 'У вартість квитка входить 1 місце ручної поклажі (до 5 кг) та 1 велика сумка в багажне відділення (до 20 кг). За кожне додаткове місце багажу може стягуватися окрема плата при оформленні квитка або посадці.' },
  { q: 'Чи можна повернути квиток, якщо плани змінилися?', a: 'Так, повернення квитків можливе через службу підтримки. При поверненні більш ніж за 48 годин до відправлення повертається 90% вартості, від 48 до 24 годин — 70%, менше 24 годин — 50%. Менше ніж за 2 години до рейсу квиток не підлягає поверненню.' },
  { q: 'Чи є в автобусах Wi-Fi та розетки?', a: 'Так, усі наші автобуси обладнані безкоштовним швидкісним Wi-Fi з покриттям по всьому маршруту та індивідуальними розетками (220V або USB-портами) під кожним пасажирським сидінням.' }
];

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col gap-12 relative min-h-[80vh]">
      <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-black font-heading text-white">Поширені <span className="text-brand-blue">Запитання</span></h1>
        <p className="text-text-secondary">
          Тут ви знайдете відповіді на найчастіші запитання про поїздки, квитки, багаж та сервіс нашого кооперативу.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen ? 'border-brand-blue bg-[#0E1325]/30' : 'border-white/5 bg-[#0B0F19]'
              }`}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full p-6 text-left flex justify-between items-center gap-4 text-white font-bold"
              >
                <span className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-brand-blue shrink-0" />
                  {faq.q}
                </span>
                {isOpen ? <Minus className="w-5 h-5 text-brand-blue shrink-0" /> : <Plus className="w-5 h-5 text-brand-blue shrink-0" />}
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-sm text-text-secondary leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
