import {useEffect, useRef, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import gsap from 'gsap';
import {ArrowRight, ChevronDown, Menu, X} from 'lucide-react';
import {MEGA_MENUS, MegaMenuSection} from '../data/bloodContent';
import {prefetchRoute} from '../utils/routePrefetch';
import {SafeImage} from './SafeImage';

type MenuKey = 'software' | 'games' | 'language';

export function HeaderMegaMenu() {
  const {pathname} = useLocation();
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MenuKey | null>('software');
  const headerWrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerWrapRef.current && !headerWrapRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  useEffect(() => {
    if (!activeMenu || !panelRef.current) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        {opacity: 0, y: -8},
        {opacity: 1, y: 0, duration: 0.18, ease: 'power2.out', clearProps: 'transform'}
      );
    }, panelRef);

    return () => ctx.revert();
  }, [activeMenu]);

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setActiveMenu(null), 150);
  };

  const cancelClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const currentSection: MegaMenuSection | null = activeMenu ? MEGA_MENUS[activeMenu] : null;

  return (
    <div
      ref={headerWrapRef}
      onMouseLeave={scheduleClose}
      onMouseEnter={cancelClose}
      className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090b]/95 backdrop-blur-md"
    >
      {/* Top Bar Contract: Zone 1 (Wordmark) — Zone 2 (4 Nav Links) — Zone 3 (1 Primary CTA) */}
      <header className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight text-zinc-100"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-red-500"
          >
            <path
              d="M12 2L20 7V17L12 22L4 17V7L12 2Z"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M12 7V17M7.5 9.5L16.5 14.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </svg>
          <span>BloodForge</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {(['software', 'games', 'language'] as MenuKey[]).map((key) => {
            const section = MEGA_MENUS[key];
            const isOpen = activeMenu === key;
            const isActiveRoute = pathname === section.to;
            return (
              <div
                key={key}
                className="relative flex items-center"
                onMouseEnter={() => {
                  cancelClose();
                  setActiveMenu(key);
                  prefetchRoute(section.to);
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mega-panel-${key}`}
                  onClick={() => setActiveMenu(isOpen ? null : key)}
                  className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-2 text-sm font-medium transition-colors ${
                    isOpen || isActiveRoute
                      ? 'text-zinc-100'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  <span>{section.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-red-400' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            );
          })}

          <Link
            to="/games/blood-rush"
            onMouseEnter={() => {
              setActiveMenu(null);
              prefetchRoute('/games/blood-rush');
            }}
            onFocus={() => prefetchRoute('/games/blood-rush')}
            className={`shrink-0 whitespace-nowrap py-2 text-sm font-medium transition-colors ${
              pathname === '/games/blood-rush'
                ? 'text-zinc-100 underline decoration-red-500 underline-offset-8'
                : 'text-red-400 hover:text-red-300'
            }`}
          >
            Blood Rush
          </Link>

          <Link
            to="/docs"
            onMouseEnter={() => {
              setActiveMenu(null);
              prefetchRoute('/docs');
            }}
            onFocus={() => prefetchRoute('/docs')}
            className={`shrink-0 whitespace-nowrap py-2 text-sm font-medium transition-colors ${
              pathname === '/docs'
                ? 'text-zinc-100 underline decoration-red-500 underline-offset-8'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            Docs
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/docs"
            onMouseEnter={() => prefetchRoute('/docs')}
            onFocus={() => prefetchRoute('/docs')}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-500 sm:inline-flex"
          >
            Get Started
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-800 text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Desktop Mega Menu Panel */}
      {currentSection && (
        <div
          id={`mega-panel-${currentSection.id}`}
          ref={panelRef}
          onMouseEnter={cancelClose}
          className="hidden border-t border-zinc-800/80 bg-[#0d0d10] shadow-2xl md:block"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-6 py-8 lg:px-8">
            <div className="col-span-8 grid grid-cols-2 gap-8">
              {currentSection.columns.map((col) => (
                <div key={col.heading} className="space-y-4">
                  <p className="text-xs font-semibold text-zinc-400">{col.heading}</p>
                  <ul className="space-y-3">
                    {col.items.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onMouseEnter={() => prefetchRoute(item.to)}
                          onFocus={() => prefetchRoute(item.to)}
                          onClick={() => setActiveMenu(null)}
                          className="group block rounded-lg p-2.5 transition-colors hover:bg-zinc-900/90"
                        >
                          <div className="flex items-center justify-between text-sm font-medium text-zinc-100 group-hover:text-red-400">
                            <span>{item.label}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                            {item.description}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="col-span-4 flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-5">
              <div className="space-y-3">
                <SafeImage
                  src={currentSection.featured.image}
                  alt={currentSection.featured.title}
                  aspectClass="aspect-[4/3]"
                  className="rounded-lg"
                />
                <p className="text-xs font-medium text-red-400">
                  {currentSection.featured.kicker}
                </p>
                <p className="font-display text-base font-semibold text-zinc-100">
                  {currentSection.featured.title}
                </p>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {currentSection.featured.summary}
                </p>
              </div>
              <Link
                to={currentSection.featured.to}
                onMouseEnter={() => prefetchRoute(currentSection.featured.to)}
                onClick={() => setActiveMenu(null)}
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-zinc-100 hover:text-red-400"
              >
                <span>{currentSection.featured.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Mega Accordion */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-t border-zinc-800 bg-[#0d0d10] px-4 py-5 md:hidden">
          <div className="space-y-2">
            {(['software', 'games', 'language'] as MenuKey[]).map((key) => {
              const section = MEGA_MENUS[key];
              const isExpanded = mobileExpanded === key;
              return (
                <div key={key} className="border-b border-zinc-800/80 pb-2">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setMobileExpanded(isExpanded ? null : key)}
                    className="flex min-h-[44px] w-full items-center justify-between py-2 text-left text-sm font-semibold text-zinc-100"
                  >
                    <span>{section.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-400 transition-transform ${
                        isExpanded ? 'rotate-180 text-red-400' : ''
                      }`}
                    />
                  </button>
                  {isExpanded && (
                    <div className="space-y-4 pb-3 pl-2 pt-1">
                      {section.columns.map((col) => (
                        <div key={col.heading} className="space-y-2">
                          <p className="text-xs font-medium text-zinc-500">{col.heading}</p>
                          <ul className="space-y-1">
                            {col.items.map((item) => (
                              <li key={item.to}>
                                <Link
                                  to={item.to}
                                  onClick={() => setMobileOpen(false)}
                                  className="block rounded-md py-2 text-sm text-zinc-300 hover:text-white"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              to="/games/blood-rush"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center border-b border-zinc-800/80 text-sm font-semibold text-red-400"
            >
              Play BLOOD RUSH (Sample Game)
            </Link>
            <Link
              to="/docs"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center border-b border-zinc-800/80 text-sm font-semibold text-zinc-100"
            >
              Docs &amp; Cloudflare Deploy
            </Link>
            <Link
              to="/privacy"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center text-sm font-medium text-zinc-400"
            >
              Privacy Policy
            </Link>

            <div className="pt-3">
              <Link
                to="/docs"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
