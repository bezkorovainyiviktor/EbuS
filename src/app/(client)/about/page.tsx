'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Users, Compass, ShieldAlert, HeartHandshake } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-16 relative">
      {/* Background glow */}
      <div className="absolute top-[20%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />

      {/* Intro Header */}
      <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl font-black font-heading text-white"
        >
          Про компанію <span className="text-brand-blue">Бус, є бус</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-text-secondary leading-relaxed text-lg"
        >
          Ми — провідний транспортний кооператив Чернівців, який забезпечує преміальні пасажирські перевезення по всій Україні та Європейському Союзу вже понад 10 років.
        </motion.p>
      </div>

      {/* Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'Безпека понад усе', desc: 'Усі пасажири застраховані на суму до 1,000,000 грн. Автобуси проходять щоденний технічний контроль перед кожним виїздом.', icon: ShieldCheck, color: 'text-brand-blue' },
          { title: 'Преміальний сервіс', desc: 'Наші стюарди забезпечують гарячі напої, допомогу з багажем та комфортний відпочинок протягом усієї поїздки.', icon: Award, color: 'text-brand-amber' },
          { title: '100% Надійність', desc: 'Виїжджаємо точно за розкладом за будь-яких погодних умов. Маємо резервний автопарк для уникнення будь-яких затримок.', icon: HeartHandshake, color: 'text-brand-green' }
        ].map((value, i) => {
          const Icon = value.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl glass-effect border border-white/5 flex flex-col gap-4 text-center items-center"
            >
              <div className={`w-14 h-14 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center ${value.color} shrink-0`}>
                <Icon className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-white text-lg">{value.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{value.desc}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-t border-white/5 pt-16">
        <div className="flex flex-col gap-6">
          <h2 className="text-3xl font-bold font-heading text-white">Наша місія та стандарти подорожей</h2>
          <p className="text-text-secondary leading-relaxed">
            Кооператив &quot;Бус, є бус&quot; був створений з метою змінити уявлення про автобусні подорожі в Україні. Ми віримо, що тривала поїздка не повинна виснажувати. Саме тому ми інвестуємо виключно в сучасні лайнери світових брендів Setra, Mercedes-Benz та Neoplan, обладнані ортопедичними кріслами, кондиціонерами, безкоштовним 5G Wi-Fi та індивідуальними розетками.
          </p>
          <p className="text-text-secondary leading-relaxed">
            Наші водії — це професіонали першого класу з досвідом міжнародних рейсів понад 10 років, які проходять регулярні медичні та психологічні огляди. Ми об&apos;єднуємо найкращих перевізників Буковини під єдиним стандартом якості та дбаємо про кожного пасажира.
          </p>
        </div>
        <div className="p-8 rounded-3xl glass-effect border border-white/5 flex flex-col gap-6">
          <h3 className="font-bold text-white text-xl">Офіційна ліцензія та безпека</h3>
          <div className="flex flex-col gap-4 text-sm text-text-secondary">
            <div className="flex gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Ліцензія Укртрансбезпеки</strong>
                <p className="text-xs text-text-muted mt-0.5">Серія АЕ № 98321-UA на право надання послуг з внутрішніх та міжнародних перевезень пасажирів автобусами.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Повне страхування пасажирів</strong>
                <p className="text-xs text-text-muted mt-0.5">Кожен пасажир автоматично застрахований страховою компанією &quot;ПЗУ Україна&quot; з моменту посадки до моменту висадки.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-amber shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Екологічність EURO-6</strong>
                <p className="text-xs text-text-muted mt-0.5">Весь наш автопарк відповідає суворим європейським екологічним нормам викидів EURO-6.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
