// Intro.jsx
import React from 'react';
import { FadeIn } from './FadeIn';

// 👇 Вставьте путь до фотографий здесь
const VSEVOLOD_PHOTO = '/images/hnsEAqIuuFQ2mJMqFALQeL-wxIWbR8_Vb8GK559_LhCdOJQBWeygjOSxK90apL6nMNRpQ18hHmRVOuYKctEfpuEV.jpg'; // путь до детского фото Всеволода
const ARSENIA_PHOTO = '/images//AG9s53pf6NwZOzwU3lkV-K3U7A9ZraVvaH3_ZUUcEdJRGInbzYABiJz-xxgbPw5I3PbOazB_dligVxrbn9ZYTkGl.jpg';   // путь до детского фото Арсении

export function Intro() {
  return (
    <section className="py-24 px-6 max-w-md mx-auto text-center flex flex-col items-center min-h-[90vh] justify-center">
      <FadeIn>
        <div className="flex flex-col items-center gap-6 mb-8 w-full">
          
          {/* Фото Всеволода */}
          <div className="w-48 aspect-[3/4] bg-sand-200 rounded-lg overflow-hidden relative shadow-sm mx-auto">
            {VSEVOLOD_PHOTO ? (
              <img
                src={VSEVOLOD_PHOTO}
                alt="Детское фото Всеволода"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-stone-400 font-serif italic text-sm p-4 text-center">
                Детское фото Всеволода
              </div>
            )}
          </div>

          <div className="font-serif text-2xl text-stone-800">Всеволод</div>

          <div className="text-stone-400 text-xl">+</div>

          {/* Фото Арсении */}
          <div className="w-48 aspect-[3/4] bg-sand-200 rounded-lg overflow-hidden relative shadow-sm mx-auto">
            {ARSENIA_PHOTO ? (
              <img
                src={ARSENIA_PHOTO}
                alt="Детское фото Арсении"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-stone-400 font-serif italic text-sm p-4 text-center">
                Детское фото Арсении
              </div>
            )}
          </div>

          <div className="font-serif text-2xl text-stone-800">Арсения</div>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="text-stone-500 font-sans tracking-widest text-sm mb-12">
          В + А = ❤️
        </div>
      </FadeIn>

      <FadeIn delay={0.4}>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 mb-8 leading-tight">
          МЫ ВЫРОСЛИ,<br /> И ТЕПЕРЬ<br /> НАМ МОЖНО
        </h1>
      </FadeIn>

      <FadeIn delay={0.6}>
        <div className="text-lg md:text-xl font-light text-stone-600 tracking-wide uppercase">
          15.08.2026
        </div>
      </FadeIn>
    </section>
  );
}