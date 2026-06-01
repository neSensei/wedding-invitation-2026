import React, { useState, useEffect } from 'react';
import { LockScreen } from './components/LockScreen';
import { Intro } from './components/Intro';
import { Welcome } from './components/Welcome';
import { Couple } from './components/Couple';
import { Timeline } from './components/Timeline';
import { DressCode } from './components/DressCode';
import { RsvpForm } from './components/RsvpForm';
import { WeddingPatterns } from './components/WeddingPatterns';

export default function App() {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const expectedToken = import.meta.env.VITE_WEDDING_TOKEN || 'wedding2026';

  useEffect(() => {
    // 1. Check URL parameters 
    const params = new URLSearchParams(window.location.search);
    const tokenFromUrl = params.get('auth');
    
    // 2. Check local storage
    const tokenFromStorage = localStorage.getItem('wedding_auth');

    if (tokenFromUrl === expectedToken || tokenFromStorage === expectedToken) {
      setIsAuthorized(true);
      if (tokenFromUrl === expectedToken) {
        localStorage.setItem('wedding_auth', expectedToken);
        // Clean URL to not show the token
        window.history.replaceState({}, document.title, '/');
      }
    } else if (tokenFromUrl || tokenFromStorage) {
      setAuthError('Неверный пароль приглашения.');
      localStorage.removeItem('wedding_auth');
    }
  }, [expectedToken]);

  const handleUnlock = (token: string) => {
    if (token.trim() === expectedToken) {
      setIsAuthorized(true);
      setAuthError(null);
      localStorage.setItem('wedding_auth', expectedToken);
    } else {
      setAuthError('Неверный пароль приглашения.');
    }
  };

  if (!isAuthorized) {
    return <LockScreen onUnlock={handleUnlock} error={authError} />;
  }

  return (
    <div className="min-h-screen bg-cream text-stone-900 font-sans selection:bg-sand-200 relative">
      {/* Добавляем узоры на фон */}
      <WeddingPatterns />
      
      <main className="relative z-10">
        <Intro />
        <Welcome />
        <Couple />
        <Timeline />
        <DressCode />
        <RsvpForm />
      </main>
    </div>
  );
}