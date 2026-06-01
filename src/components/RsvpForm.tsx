import React, { useState } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function RsvpForm() {
  const [formData, setFormData] = useState({
    name: '',
    status: 'yes',
    comment: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    setStatus('loading');

    const scriptUrl = import.meta.env.VITE_GOOGLE_SHEETS_URL;
    if (!scriptUrl || scriptUrl.includes('YOUR_SCRIPT_ID')) {
      // Simulate success if not configured
      setTimeout(() => setStatus('success'), 1500);
      return;
    }

    try {
      const payload = {
        date: new Date().toLocaleString('ru-RU'),
        name: formData.name,
        status: formData.status === 'yes' ? 'Приду' : formData.status === 'no' ? 'Не смогу' : 'Пока не знаю',
        comment: formData.comment
      };

      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors', 
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });
      
      setStatus('success');
    } catch (error) {
      console.error('Error submitting form', error);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <section className="py-24 px-6 max-w-lg mx-auto text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-sand-200 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-stone-800" />
        </div>
        <h2 className="font-serif text-3xl mb-4 text-stone-900">Спасибо!</h2>
        <p className="text-stone-600 font-light text-lg">
          Ваша форма успешно отправлена. <br/> Ждем Вас на нашей свадьбе!
        </p>
      </section>
    );
  }

  return (
    <section className="py-24 px-6 bg-sand-100/50">
      <div className="max-w-xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl mb-6 text-stone-900">ПОЖЕЛАНИЯ ПО ПОДАРКАМ</h2>
            <p className="text-stone-600 font-light max-w-md mx-auto mb-6">
              Ваше присутствие в день нашей свадьбы - самый значимый подарок для нас!
            </p>
            <div className="p-6 bg-sand-100/50 border border-sand-200 rounded-2xl inline-block max-w-xl mx-auto shadow-sm">
              <p className="font-serif text-lg text-stone-800 leading-relaxed italic">
                «Обязательно возьмите наличные для конкурса и по одному билету «Русского лото» на человека — тиражом после 15 августа»
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl mb-6 text-stone-900">ПОДТВЕРЖДЕНИЕ</h2>
            <p className="text-stone-600 font-light">
              Пожалуйста подтвердите свое присутствие до 1.08.2026
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-sand-200">
            
            <div className="space-y-3">
              <label className="block text-sm font-medium text-stone-800">Имя и Фамилия</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Иван и Мария Ивановы"
                className="w-full bg-sand-100/30 border border-sand-200 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-stone-400 transition-all text-stone-900 placeholder:text-stone-400"
              />
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-stone-800">Сможете ли Вы присутствовать?</label>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: 'yes', label: 'С удовольствием приду' },
                  { id: 'no', label: 'К сожалению, не смогу' },
                  { id: 'maybe', label: 'Пока не знаю' }
                ].map((option) => (
                  <label 
                    key={option.id}
                    className={`relative flex items-center p-4 rounded-xl border text-sm font-medium cursor-pointer transition-all duration-300 ${
                      formData.status === option.id 
                        ? 'bg-stone-900 border-stone-900 text-white shadow-md' 
                        : 'bg-white border-sand-200 text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="status"
                      className="sr-only"
                      checked={formData.status === option.id}
                      onChange={() => setFormData({ ...formData, status: option.id })}
                    />
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${formData.status === option.id ? 'border-white' : 'border-sand-300'}`}>
                        {formData.status === option.id && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                      </div>
                      <span>{option.label}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {status === 'error' && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm text-center">
                Произошла ошибка при отправке. Пожалуйста, попробуйте еще раз.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full relative flex items-center justify-center bg-stone-900 hover:bg-stone-800 text-white font-medium text-lg py-5 rounded-xl transition-all active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100 shadow-sm"
            >
              {status === 'loading' ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <span>Отправить ответ</span>
              )}
            </button>
          </form>
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <div className="text-center mt-24 mb-10">
          <p className="font-serif italic text-2xl text-stone-800">
            Ждем Вас на нашей свадьбе!
            <br className="my-2" />
            <span className="whitespace-nowrap not-italic font-sans font-light tracking-widest text-lg text-stone-500">15.08.2026</span>
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
