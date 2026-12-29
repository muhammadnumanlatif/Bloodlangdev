import {Suspense, lazy, useEffect} from 'react';
import {BrowserRouter, Navigate, Route, Routes, useLocation} from 'react-router-dom';
import {HeaderMegaMenu} from './components/HeaderMegaMenu';
import {Footer} from './components/Footer';
import {PageTransitionShell} from './components/PageTransitionShell';
import {HomePage} from './pages/HomePage';
import {routeLoaders} from './utils/routePrefetch';

const SoftwarePage = lazy(routeLoaders['/software']);
const GamesPage = lazy(routeLoaders['/games']);
const BloodRushPage = lazy(routeLoaders['/games/blood-rush']);
const DocsPage = lazy(routeLoaders['/docs']);
const PrivacyPage = lazy(routeLoaders['/privacy']);

function ScrollAndFocusManager() {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
        return;
      }
    }
    window.scrollTo({top: 0, left: 0, behavior: 'auto'});
  }, [pathname, hash]);

  return null;
}

function RouteFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-busy="true">
      <div className="h-8 w-56 rounded bg-zinc-900" />
      <div className="mt-4 h-4 w-96 max-w-full rounded bg-zinc-900/70" />
    </div>
  );
}

function AppShell() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-zinc-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-red-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <HeaderMegaMenu />
      <ScrollAndFocusManager />

      <main id="main-content" className="flex-1">
        <PageTransitionShell routeKey={location.pathname}>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/software" element={<SoftwarePage />} />
              <Route path="/games" element={<GamesPage />} />
              <Route path="/games/blood-rush" element={<BloodRushPage />} />
              <Route path="/docs" element={<DocsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </PageTransitionShell>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
