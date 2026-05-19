import React from 'react';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col gap-8 relative min-h-[80vh]">
      <h1 className="text-3xl font-extrabold font-heading text-white">Умови використання</h1>
      <div className="flex flex-col gap-6 text-sm text-text-secondary leading-relaxed">
        <p>Угода про умови використання регулює правила придбання квитків, поведінку пасажирів під час рейсів транспортного кооперативу &quot;Бус, є бус&quot;.</p>

        <h3 className="text-white font-bold text-lg mt-4">1. Посадка на рейс</h3>
        <p>Посадка починається за 20 хвилин до зазначеного часу відправлення. Пасажир зобов&apos;язаний пред&apos;явити дійсний QR-код квитка водієві або стюарду для реєстрації.</p>

        <h3 className="text-white font-bold text-lg mt-4">2. Правила поведінки у салоні</h3>
        <p>Пасажирам забороняється розпивати алкогольні напої, палити тютюнові вироби або електронні сигарети в салоні автобуса, а також перешкоджати роботі водія або стюарда.</p>

        <h3 className="text-white font-bold text-lg mt-4">3. Скасування та компенсації</h3>
        <p>Кооператив не несе відповідальності за затримки, спричинені форс-мажорними обставинами (черги на кордоні, ДТП на автошляхах, стихійні лиха), проте докладає всіх зусиль для мінімізації запізнень.</p>
      </div>
    </div>
  );
}
