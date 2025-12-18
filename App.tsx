
import React, { useState, useEffect, createContext, useContext, lazy, Suspense, useMemo, useCallback, useRef } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Language, Theme } from './types';
import Layout from './components/Layout';
import Preloader from './components/Preloader';
import PageTransition from './components/PageTransition';
import SwipeablePageWrapper from './components/SwipeablePageWrapper';
import ErrorBoundary from './components/ErrorBoundary';

// Pages - Lazy Loaded for Performance
const Home = lazy(() => import('./pages/Home'));
const Symptoms = lazy(() => import('./pages/Symptoms'));
const CancerTypes = lazy(() => import('./pages/CancerTypes'));
const Investigations = lazy(() => import('./pages/Investigations'));
const Treatments = lazy(() => import('./pages/Treatments'));
const Screening = lazy(() => import('./pages/Screening'));
const Facts = lazy(() => import('./pages/Facts'));
const Myths = lazy(() => import('./pages/Myths'));
const Prevention = lazy(() => import('./pages/Prevention'));
const DietNutrition = lazy(() => import('./pages/DietNutrition'));
const Survivorship = lazy(() => import('./pages/Survivorship')); 
const RPS = lazy(() => import('./pages/RPS'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));


// Context
interface AppContextProps {
  language: Language;
  toggleLanguage: () => void;
  theme: Theme;
  toggleTheme: () => void;
  playTick: () => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};

interface AiAssistantContextProps {
  isAiAssistantOpen: boolean;
  toggleAiAssistant: () => void;
  openAiAssistant: (prompt?: string) => void;
}

const AiAssistantContext = createContext<AiAssistantContextProps | undefined>(undefined);

export const useAiAssistant = () => {
  const context = useContext(AiAssistantContext);
  if (!context) throw new Error("useAiAssistant must be used within AiAssistantProvider");
  return context;
};

const AiAssistantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
    
    // This allows other components to open the assistant with a pre-filled prompt
    const openAiAssistant = useCallback((prompt?: string) => {
        setIsAiAssistantOpen(true);
        if (prompt) {
            // We can use a small hack with localStorage to pass the initial prompt
            localStorage.setItem('ai_assistant_initial_prompt', prompt);
        }
    }, []);

    const toggleAiAssistant = useCallback(() => {
        setIsAiAssistantOpen(prev => !prev);
    }, []);

    const value = useMemo(() => ({ isAiAssistantOpen, toggleAiAssistant, openAiAssistant }), [isAiAssistantOpen, toggleAiAssistant, openAiAssistant]);

    return (
        <AiAssistantContext.Provider value={value}>
            {children}
        </AiAssistantContext.Provider>
    );
};


const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const LoadingFallback = () => (
    <div className="flex items-center justify-center" style={{ height: 'calc(100vh - 150px)' }}>
        <div className="relative w-16 h-16 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-4 border-t-gold-500/80 border-r-transparent border-b-royal-800/80 border-l-transparent animate-spin-slow"></div>
            <span className="text-2xl font-serif text-gold-600 dark:text-gold-400 font-bold">NR</span>
        </div>
    </div>
);


const AnimatedRoutes = () => {
  const location = useLocation();
  return (
      <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageTransition><Home /></PageTransition>} />
              <Route path="/symptoms" element={<PageTransition><SwipeablePageWrapper><Symptoms /></SwipeablePageWrapper></PageTransition>} />
              <Route path="/types" element={<PageTransition><SwipeablePageWrapper><CancerTypes /></SwipeablePageWrapper></PageTransition>} />
              <Route path="/investigations" element={<PageTransition><SwipeablePageWrapper><Investigations /></SwipeablePageWrapper></PageTransition>} />
              <Route path="/treatments" element={<PageTransition><SwipeablePageWrapper><Treatments /></SwipeablePageWrapper></PageTransition>} />
              <Route path="/screening" element={<PageTransition><SwipeablePageWrapper><Screening /></SwipeablePageWrapper></PageTransition>} />
              <Route path="/facts" element={<PageTransition><SwipeablePageWrapper><Facts /></SwipeablePageWrapper></PageTransition>} />
              <Route path="/myths" element={<PageTransition><SwipeablePageWrapper><Myths /></SwipeablePageWrapper></PageTransition>} />
              <Route path="/prevention" element={<PageTransition><SwipeablePageWrapper><Prevention /></SwipeablePageWrapper></PageTransition>} />
              <Route path="/diet" element={<PageTransition><SwipeablePageWrapper><DietNutrition /></SwipeablePageWrapper></PageTransition>} /> 
              <Route path="/survivorship" element={<PageTransition><SwipeablePageWrapper><Survivorship /></SwipeablePageWrapper></PageTransition>} />
              <Route path="/rps" element={<PageTransition><SwipeablePageWrapper><RPS /></SwipeablePageWrapper></PageTransition>} />
              <Route path="/about" element={<PageTransition><About /></PageTransition>} />
              <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
          </Routes>
      </AnimatePresence>
  );
};

const App: React.FC = () => {
  const [showPreloader, setShowPreloader] = useState(true);
  const [isUnmounting, setIsUnmounting] = useState(false);
  
  // Initialize state directly from localStorage to prevent flash
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const savedLang = localStorage.getItem('app_lang') as Language;
      return savedLang === 'hi' ? 'hi' : 'en';
    }
    return 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('app_theme') as Theme;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
      // Check system preference
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light'; // Default fallback to light
  });
  
  // Singleton Audio Context Ref
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    // Fake loading for lux feel - with graceful exit
    // SEO OPTIMIZATION: Content renders immediately behind the preloader
    const loadingTimer = setTimeout(() => {
      setIsUnmounting(true);
      setTimeout(() => {
        setShowPreloader(false);
      }, 500); // This should match the fade-out duration
    }, 2500);

    return () => {
      clearTimeout(loadingTimer);
      // Cleanup audio context on unmount
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Theme synchronization effect
  useEffect(() => {
    const root = window.document.documentElement;
    const body = window.document.body; // Sync body as well to ensure consistency
    
    if (theme === 'dark') {
      root.classList.add('dark');
      body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
    }
    
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  // Language synchronization effect
  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('app_lang', language);
  }, [language]);

  // Robust Audio Feedback
  const playSoftTick = useCallback(() => {
    // Haptic Feedback
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
    
    try {
      // Initialize AudioContext lazily on first user interaction
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const ctx = audioContextRef.current;
      
      // Resume if suspended (browser autoplay policy)
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(800, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.05);
      
      gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      oscillator.start();
      oscillator.stop(ctx.currentTime + 0.05);
    } catch (e) {
      // Fail silently if audio is not supported
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    playSoftTick();
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  }, [playSoftTick]);

  const toggleTheme = useCallback(() => {
    playSoftTick();
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, [playSoftTick]);

  // Memoize context value to prevent unnecessary re-renders of children
  const contextValue = useMemo(() => ({
    language,
    toggleLanguage,
    theme,
    toggleTheme,
    playTick: playSoftTick
  }), [language, theme, toggleLanguage, toggleTheme, playSoftTick]);

  return (
    <ErrorBoundary>
      <AppContext.Provider value={contextValue}>
        {/* Preloader is now an overlay, allowing main app to mount immediately for SEO */}
        {showPreloader && <Preloader isUnmounting={isUnmounting} language={language} />}
        
        <AiAssistantProvider>
          <HashRouter>
            <ScrollToTop />
            <Layout>
              <Suspense fallback={<LoadingFallback />}>
                <AnimatedRoutes />
              </Suspense>
            </Layout>
          </HashRouter>
        </AiAssistantProvider>
      </AppContext.Provider>
    </ErrorBoundary>
  );
};

export default App;
