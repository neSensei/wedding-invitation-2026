import React from 'react';
import { FadeIn } from './FadeIn';

// === ЗАМЕНИ ЭТИ ПУТИ НА СВОИ КАРТИНКИ ===
const IMAGE_1_PATH = '/images/Q37_H96DHSq2rK0dQzN3h0JEsuJAinXQjSGXRVqmC9cMe_GGXGgt3Tf9NkfdQHnh48L3GVuPeqMG5l0ck1koFQQa.jpg';
const IMAGE_2_PATH = '/images/Qg3hBLM6MYBtmsr-1Nijj3RL0NAQv_soZ8MlJ5n9xnKRG3b2-MN9KpW1goaWT68uRNbDDBpF-ON4XM9gbCfKdhTE.jpg';
// =======================================

export function DressCode() {
  return (
    <section className="py-24 px-6 bg-white border-t border-sand-200/50"> 
      <div className="max-w-4xl mx-auto text-center"> 
        <FadeIn> 
          <h2 className="font-serif text-3xl md:text-4xl mb-6 text-stone-900">Дресс-код</h2> 
          <p className="text-stone-600 font-light leading-relaxed mb-12 text-base md:text-lg max-w-2xl mx-auto"> 
            Мы с радостью примем вас в любом виде, но будем особенно тронуты, если вы почтите наш дресс-код. Смотри фото 
          </p> 
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 w-full max-w-3xl mx-auto">  
          
          {/* Первая карточка */}
          <FadeIn delay={0.2} className="h-full">    
            <div className="bg-sand-200 rounded-[2rem] overflow-hidden shadow-sm relative h-0 pb-[125%] group">      
              <div className="absolute inset-0 flex items-center justify-center text-stone-400 font-serif italic text-sm p-4 text-center z-0">        
                Фото дресс-кода 1      
              </div>      
              <img 
                src={IMAGE_1_PATH} 
                alt="Dress code palette" 
                className="absolute inset-0 w-full h-full object-cover z-10 transition-opacity duration-300 opacity-0 bg-sand-200 relative" 
                onLoad={(e) => { 
                  e.currentTarget.classList.remove('opacity-0'); 
                  e.currentTarget.classList.remove('bg-sand-200'); 
                  e.currentTarget.classList.remove('relative'); 
                }} 
                onError={(e) => { 
                  e.currentTarget.style.display = 'none'; 
                }} 
              />    
            </div>  
          </FadeIn>    

          {/* Вторая карточка */}
          <FadeIn delay={0.4} className="h-full">    
            <div className="bg-sand-200 rounded-[2rem] overflow-hidden shadow-sm relative h-0 pb-[125%] group">      
              <div className="absolute inset-0 flex items-center justify-center text-stone-400 font-serif italic text-sm p-4 text-center z-0">        
                Фото дресс-кода 2      
              </div>      
              <img 
                src={IMAGE_2_PATH} 
                alt="Dress code inspiration" 
                className="absolute inset-0 w-full h-full object-cover z-10 transition-opacity duration-300 opacity-0 bg-sand-200 relative" 
                onLoad={(e) => { 
                  e.currentTarget.classList.remove('opacity-0'); 
                  e.currentTarget.classList.remove('bg-sand-200'); 
                  e.currentTarget.classList.remove('relative'); 
                }} 
                onError={(e) => { 
                  e.currentTarget.style.display = 'none'; 
                }} 
              />    
            </div>  
          </FadeIn>

        </div>
      </div> 
    </section> 
  ); 
}