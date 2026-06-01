// Couple.jsx
import React from 'react';
import { FadeIn } from './FadeIn';

// 👇 Вставьте путь до фотографий здесь
const VSEVOLOD_PORTRAIT = '/images/YOfgJirUbSiharMgpeGHxw2aw6U2GzF04-iIbnfJvRs4Tn63SQgjOec2z8IF75JIe3KguBTsJJe4Eu38pHDgHvTH.jpg'; // путь до портрета Всеволода
const ARSENIA_PORTRAIT = '/images/XfAQVTBKK4tRMLywF8eW1e0cibqvoliHyHS391w81BG3Mn04VqcfY-TWaf3GjLDXuI6G2WlRqc5AbQTXPQdu23Uq.jpg';   // путь до портрета Арсении

export function Couple() {
  return (
    <section className="py-24 px-6 max-w-4xl mx-auto text-center">
      <div className="flex flex-col md:flex-row justify-center items-center gap-16 md:gap-24">

        {/* Портрет Всеволода */}
        <FadeIn className="flex flex-col items-center">
          <div
            className="w-64 h-[22rem] bg-sand-200 overflow-hidden relative shadow-sm mb-6"
            style={{ borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%' }}
          >
            {VSEVOLOD_PORTRAIT ? (
              <img
                src={VSEVOLOD_PORTRAIT}
                alt="Портрет Всеволода"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-stone-400 font-serif italic text-sm p-4 text-center">
                Портрет Всеволода
              </div>
            )}
          </div>
          <h3 className="font-serif text-3xl text-stone-900">Всеволод</h3>
        </FadeIn>

        {/* Портрет Арсении */}
        <FadeIn delay={0.2} className="flex flex-col items-center">
          <div
            className="w-64 h-[22rem] bg-sand-200 overflow-hidden relative shadow-sm mb-6"
            style={{ borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }}
          >
            {ARSENIA_PORTRAIT ? (
              <img
                src={ARSENIA_PORTRAIT}
                alt="Портрет Арсении"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-stone-400 font-serif italic text-sm p-4 text-center">
                Портрет Арсении
              </div>
            )}
          </div>
          <h3 className="font-serif text-3xl text-stone-900">Арсения</h3>
        </FadeIn>

      </div>
    </section>
  );
}