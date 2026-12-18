import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { IntroOverlay } from './components/IntroOverlay';
import { AboutContactPage } from './pages/AboutContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { OrderPage } from './pages/OrderPage';
import { navigateTo, parseHashRoute, type AppRoute, type ParsedHashRoute } from './utils/router';

const PAGE_TITLES: Record<AppRoute, string> = {
  '/': 'Ever After Cake Atelier — Luxury Wedding Cakes',
  '/about': 'About & Contact — Ever After Cake Atelier',
  '/order': 'Mock Cake Order Configurator — Ever After Cake Atelier',
  '/gallery': '36-Design Wedding Cake Gallery — Ever After Cake Atelier',
};

const INTRO_SESSION_KEY = 'ever_after_intro_played';

function shouldPlayIntroOnHome(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [routeState, setRouteState] = useState<ParsedHashRoute>(() =>
    parseHashRoute(window.location.hash)
  );
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    const initialPath = parseHashRoute(window.location.hash).path;
    return initialPath === '/' && shouldPlayIntroOnHome();
  });

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/');
    }

    const handleHashChange = () => {
      setRouteState(parseHashRoute(window.location.hash));
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[routeState.path];

    if (routeState.path === '/') {
      if (shouldPlayIntroOnHome()) {
        setShowIntro(true);
        try {
          window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
        } catch {
          // Ignore storage restrictions
        }
      }
    } else if (showIntro) {
      setShowIntro(false);
    }
  }, [routeState.path, showIntro]);

  useEffect(() => {
    if (showIntro) {
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      } catch {
        // Ignore storage restrictions
      }
    }
  }, [showIntro]);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleNavigate = (path: AppRoute, query?: Record<string, string>) => {
    navigateTo(path, query);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#282525]">
      {showIntro && <IntroOverlay onComplete={handleIntroComplete} />}

      <Header currentRoute={routeState.path} onNavigate={(path) => handleNavigate(path)} />

      <main id="main-content" className="flex-1">
        {routeState.path === '/' && <HomePage onNavigate={handleNavigate} />}
        {routeState.path === '/about' && <AboutContactPage onNavigate={handleNavigate} />}
        {routeState.path === '/order' && (
          <OrderPage
            initialThemeId={routeState.params.get('theme')}
            onNavigate={handleNavigate}
          />
        )}
        {routeState.path === '/gallery' && (
          <GalleryPage
            initialCategory={routeState.params.get('category')}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={(path) => handleNavigate(path)} />
    </div>
  );
}
