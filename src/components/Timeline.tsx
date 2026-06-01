import React from 'react';
import { FadeIn } from './FadeIn';

const events = [
  { 
    time: '15:15', 
    date: '15.08.2026',
    title: 'Торжественная регистрация брака', 
    address: 'пр. Ленина 124',
    description: 'Наша регистрация пройдет в залах ЗАГСа №2, приглашаем всех разделить с нами такой торжественный момент' 
  },
  { 
    time: '16:30', 
    date: '15.08.2026',
    title: 'Велком зона', 
    address: 'ул. Тухачевского 31Б, Piccolo Amore',
    description: 'Время пролетит незаметно за общением с другими гостями' 
  },
  { 
    time: '18:00', 
    date: '15.08.2026',
    title: 'Праздничный банкет', 
    address: 'ул. Тухачевского 31Б, Piccolo Amore',
    description: 'Здесь пройдет наш праздничный банкет' 
  },
  { 
    time: '24:00', 
    date: '15.08.2026',
    title: 'Окончание праздничного дня', 
    address: null,
    description: 'Даже такой день может когда-то подойти к концу' 
  }
];

export function Timeline() {
  return (
    <section className="py-24 px-6 bg-white border-t border-sand-200/50">
      <div className="max-w-xl mx-auto">
        <FadeIn>
          <div className="text-center mb-20">
            <h2 className="font-serif text-3xl md:text-4xl mb-6 text-stone-900">Свадебное расписание</h2>
          </div>
        </FadeIn>

        <div className="relative border-l-2 border-sand-200 ml-4 md:ml-8">
          <div className="space-y-16">
            {events.map((event, idx) => (
              <FadeIn key={idx} delay={0.1 * idx}>
                <div className="relative pl-8 md:pl-12">
                  
                  {/* Visual Dot */}
                  <div className="absolute left-[-9px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-sand-300 z-10"></div>
                  
                  {/* Content */}
                  <div className="flex flex-col">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="text-stone-800 font-serif text-2xl md:text-3xl">{event.time}</span>
                      <span className="text-stone-400 text-sm tracking-widest">{event.date}</span>
                    </div>
                    
                    <h3 className="text-xl font-medium text-stone-900 mb-2">{event.title}</h3>
                    
                    {event.address && (
                      <p className="text-stone-500 font-medium text-sm mb-3">📍 {event.address}</p>
                    )}
                    
                    <p className="text-stone-600 font-light text-base leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
