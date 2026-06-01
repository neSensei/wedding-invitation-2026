import React, { useState } from 'react';
import { Lock } from 'lucide-react';

interface LockScreenProps {
  onUnlock: (token: string) => void;
  error?: string | null;
}

export function LockScreen({ onUnlock, error }: LockScreenProps) {
  const [token, setToken] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUnlock(token);
  };

  return (
    <div className="fixed inset-0 min-h-screen bg-cream flex flex-col items-center justify-center p-6 text-stone-900">
      <div className="w-full max-w-md bg-white border border-sand-200 rounded-3xl p-8 shadow-xl relative overflow-hidden">
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 bg-sand-100 rounded-2xl flex items-center justify-center mb-6">
            <Lock className="w-8 h-8 text-stone-800" />
          </div>
          
          <h1 className="font-serif text-3xl mb-2 text-center text-stone-900">Приглашение защищено</h1>
          <p className="text-stone-500 text-center mb-8 font-light text-sm">
            Пожалуйста, введите пароль гостя, чтобы получить доступ к приглашению.
          </p>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div>
              <input
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Введите пароль"
                className="w-full bg-sand-100/50 border border-sand-200 rounded-xl px-5 py-4 text-center focus:outline-none focus:ring-2 focus:ring-stone-400 transition-all font-medium placeholder:text-stone-400 text-stone-900"
              />
            </div>
            
            {error && (
              <p className="text-red-500 text-sm text-center font-medium animate-in fade-in slide-in-from-top-1">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-stone-900 hover:bg-stone-800 text-white rounded-xl py-4 font-medium transition-all active:scale-[0.98] mt-2 shadow-sm"
            >
              Войти
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
