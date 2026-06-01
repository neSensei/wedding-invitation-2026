// Welcome.jsx
import React from 'react';
import { FadeIn } from './FadeIn';

// 👇 Вставьте путь до фотографии здесь
const COUPLE_PHOTO = '/images/i8m6FEFic_bKdEw4NZg_QVn9LVvTYIYg92qJNQra1D8rAtthXt-J6NaUhVL9xnbaTlXkXw0p1eSN6yDCcUlbcTCj.jpg'; // путь до фото молодоженов

export function Welcome() {
  return (
    <section className="py-24 px-6 bg-white border-y border-sand-200/50">
      <div className="max-w-2xl mx-auto text-center">
        <FadeIn>
          <h2 className="font-serif text-3xl md:text-4xl mb-6 text-stone-900">
            Дорогой Гость!
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-stone-600 font-light leading-relaxed mb-16 text-base md:text-lg max-w-xl mx-auto">
            Мы рады сообщить Вам, что состоится самое главное торжество в нашей
            жизни — день нашей свадьбы! Приглашаем Вас разделить с нами радость
            этого незабываемого дня.
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          {/* Фото молодоженов */}
          <div className="w-full max-w-md mx-auto aspect-[4/5] bg-sand-200 rounded-[2rem] overflow-hidden relative shadow-md mb-8">
            {COUPLE_PHOTO ? (
              <img
                src={COUPLE_PHOTO}
                alt="Фото молодоженов"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-stone-500 font-serif italic text-lg p-6 text-center">
                Фото молодоженов
              </div>
            )}
          </div>
        </FadeIn>

        <FadeIn delay={0.6}>
          <p className="font-serif italic text-xl md:text-2xl text-stone-500">
            "Там, где посеяна любовь, растет радость"
          </p>
        </FadeIn>
      </div>
    </section>
  );
}