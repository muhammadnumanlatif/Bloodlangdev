import {useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, ChevronDown, Maximize2, Minimize2, Play} from 'lucide-react';
import {ASSETS} from '../data/bloodContent';
import {SeoHead} from '../components/SeoHead';
import {prefetchRoute} from '../utils/routePrefetch';

const GAME_URL = '/assets/aistudio/blood_rush_tiktok_arcade_game_b7abc756.html';

const BLOOD_RUSH_FAQS = [
  {
    question: 'How do you play BLOOD RUSH on desktop and mobile?',
    answer:
      'Press PLAY inside the game window, then move the compiler paddle with the Arrow keys, A/D keys, or touch/mouse drag—or tap falling Blood tokens directly. Catch clean tokens like owned, wasm, effect Clock, and blood check to build up to an x8 combo multiplier while avoiding hazards like null ptr and GC pause.',
  },
  {
    question: 'What do the power-ups and ranks in BLOOD RUSH represent?',
    answer:
      'Grabbing v0.0.25 Shield absorbs one crash hazard without losing a life or resetting your combo, while 2x Turbo doubles all token points for 6 seconds. Scoring higher promotes your rank from Pre-Alpha Tester to Effect Handler, Zero-GC Ninja, Compiler Whisperer, and Wasm Wizard (5,000+ points).',
  },
  {
    question: 'How does BLOOD RUSH showcase Blood framework game concepts?',
    answer:
      'BLOOD RUSH models a deterministic 60fps fixed-timestep arcade loop with synthesized Web Audio effects, typed capability tokens (effect Clock, effect FS, wasm, derive), zero garbage-collection hitches, and responsive mobile-first 9:16 framing ready for Cloudflare edge hosting.',
  },
];

export function BloodRushPage() {
  const [expanded, setExpanded] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const gameFrameRef = useRef<HTMLIFrameElement>(null);
  const arcadeWrapRef = useRef<HTMLDivElement>(null);

  const focusGame = () => {
    arcadeWrapRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    window.setTimeout(() => {
      gameFrameRef.current?.focus();
    }, 250);
  };

  return (
    <>
      <SeoHead
        title="Play BLOOD RUSH – Free 60fps Arcade Game Built with Blood"
        description="Play BLOOD RUSH online: a fast 9:16 vertical arcade reflex game powered by Blood v0.0.25 concepts. Catch owned & wasm tokens, dodge GC pauses, and climb ranks."
        path="/games/blood-rush"
        image={ASSETS.tacticalArena}
        type="article"
        articleHeadline="BLOOD RUSH — 60fps Vertical Arcade Game Built with the Blood Framework"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Games', path: '/games'},
          {name: 'BLOOD RUSH', path: '/games/blood-rush'},
        ]}
        faqs={BLOOD_RUSH_FAQS}
        videoGame={{
          name: 'BLOOD RUSH',
          genre: 'Arcade Reflex Game',
          gamePlatform: 'Web Browser, Mobile Touch, Desktop Keyboard',
          applicationCategory: 'GameApplication',
          operatingSystem: 'Web, iOS, Android, macOS, Windows, Linux',
        }}
      />

      {/* Fullscreen In-App Arcade Modal Overlay when Expanded */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="BLOOD RUSH Fullscreen Arcade"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black/95 p-3 sm:p-6"
        >
          <div className="mb-3 flex w-full max-w-[440px] items-center justify-between">
            <span className="font-mono text-xs font-semibold text-zinc-300">
              BLOOD RUSH · v0.0.25
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-100 hover:border-zinc-500"
            >
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Exit Fullscreen</span>
            </button>
          </div>
          <div className="aspect-[9/16] h-[84dvh] max-h-[840px] w-auto max-w-full overflow-hidden rounded-[28px] border border-zinc-700 bg-[#050507] shadow-2xl">
            <iframe
              src={GAME_URL}
              title="BLOOD RUSH — v0.0.25 Arcade Reflex Game Fullscreen"
              className="h-full w-full border-0"
              allow="autoplay"
            />
          </div>
        </div>
      )}

      {/* CRO Hero + Live Playable 9:16 Game Viewport */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-medium text-red-400">
              Playable Sample Game · Blood v0.0.25 · 60fps Vertical Arcade
            </p>
            <h1 className="text-balance font-display text-[clamp(2.2rem,4vw,3.6rem)] font-bold leading-[1.08] tracking-tight text-zinc-50">
              Play BLOOD RUSH right in your browser.
            </h1>
            <p className="font-mono text-sm leading-loose text-zinc-200">
              Catch <span className="blood-ink">owned</span>,{' '}
              <span className="blood-ink">wasm</span>, and{' '}
              <span className="blood-ink">blood check</span> tokens at 60fps—dodge{' '}
              <code className="text-red-400">null ptr</code> and{' '}
              <code className="text-red-400">GC pause</code> hazards before your build aborts.
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
              Built as a playable vertical arcade showcase for the Blood game development workflow:
              instant touch/drag or keyboard response, procedural Web Audio synthesis, wave
              escalation every 14 seconds, and up to an x8 combo multiplier.
            </p>

            {/* Primary CRO Conversion Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={focusGame}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-500"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Play Now</span>
              </button>
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-800 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
                <span>Fullscreen Mode</span>
              </button>
              <Link
                to="/docs"
                onMouseEnter={() => prefetchRoute('/docs')}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-red-400 hover:text-red-300"
              >
                <span>Build Your Own Game</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Key Game Facts Strip */}
            <div className="grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-6">
              <div>
                <p className="font-mono text-xl font-semibold text-zinc-50 tabular-nums">60 fps</p>
                <p className="text-xs text-zinc-400">Canvas &amp; Web Audio</p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold text-zinc-50 tabular-nums">x8 Max</p>
                <p className="text-xs text-zinc-400">Combo multiplier</p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold text-zinc-50 tabular-nums">9:16</p>
                <p className="text-xs text-zinc-400">Mobile &amp; desktop ready</p>
              </div>
            </div>
          </div>

          {/* Embedded Playable 9:16 Arcade Cabinet */}
          <div ref={arcadeWrapRef} className="flex flex-col items-center lg:col-span-6">
            <div className="aspect-[9/16] w-full max-w-[380px] overflow-hidden rounded-[28px] border border-zinc-800 bg-[#050507] shadow-[0_25px_80px_-20px_rgba(244,31,70,0.22)]">
              <iframe
                ref={gameFrameRef}
                src={GAME_URL}
                title="BLOOD RUSH — v0.0.25 Arcade Reflex Game"
                className="h-full w-full border-0"
                allow="autoplay"
              />
            </div>
            <p className="mt-3 font-mono text-xs text-zinc-500">
              Controls: Drag Paddle · Arrow / A-D Keys · Space to Pause · Tap Tokens
            </p>
          </div>
        </div>
      </section>

      {/* Play-by-Play Guide & Token Mechanics (SEO / CRO Clarity) */}
      <section
        data-gsap-reveal
        className="cv-auto border-t border-zinc-800/80 bg-[#0c0c0f] py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="text-xs font-medium text-red-400">Play-by-Play Breakdown</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-50">
              Tokens, power-ups, and rank progression
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Every 14 seconds triggers a faster wave. Chain clean catches without missing to scale
              your combo up to x8, then stack 2x Turbo for double points.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="font-mono text-xs font-semibold text-emerald-400">01. Collect Tokens</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-zinc-100">
                Build your combo multiplier
              </h3>
              <ul className="mt-3 space-y-2 font-mono text-xs text-zinc-400 tabular-nums">
                <li>blood check — 130 base pts</li>
                <li>wasm — 120 base pts</li>
                <li>derive — 115 base pts</li>
                <li>owned — 110 base pts</li>
                <li>effect Clock / effect FS — 100 base pts</li>
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="font-mono text-xs font-semibold text-cyan-400">02. Power-Ups</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-zinc-100">
                Survive late waves
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-400">
                <li>
                  <span className="font-mono text-cyan-300">v0.0.25 Shield</span> — Blocks the next
                  hazard impact without losing a heart or resetting your combo.
                </li>
                <li>
                  <span className="font-mono text-emerald-300">2x Turbo</span> — Doubles all token
                  scores for 6 seconds, stacking with your active combo multiplier.
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="font-mono text-xs font-semibold text-rose-400">03. Dodge Hazards</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-zinc-100">
                Protect your 3 build lives
              </h3>
              <ul className="mt-3 space-y-2 font-mono text-xs text-zinc-400">
                <li>null ptr — Costs 1 life &amp; resets combo</li>
                <li>data race — Costs 1 life &amp; resets combo</li>
                <li>panic! — Costs 1 life &amp; resets combo</li>
                <li>GC pause — Costs 1 life &amp; resets combo</li>
              </ul>
            </div>
          </div>

          {/* Rank Ladder */}
          <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-xs font-medium text-zinc-400">Score Rank Progression</p>
            <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-5">
              <div>
                <p className="font-mono text-xs text-zinc-500 tabular-nums">0+ pts</p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-200">Pre-Alpha Tester</p>
              </div>
              <div>
                <p className="font-mono text-xs text-zinc-500 tabular-nums">600+ pts</p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-200">Effect Handler</p>
              </div>
              <div>
                <p className="font-mono text-xs text-zinc-500 tabular-nums">1,500+ pts</p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-200">Zero-GC Ninja</p>
              </div>
              <div>
                <p className="font-mono text-xs text-zinc-500 tabular-nums">2,800+ pts</p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-200">Compiler Whisperer</p>
              </div>
              <div>
                <p className="font-mono text-xs text-red-400 tabular-nums">5,000+ pts</p>
                <p className="mt-0.5 text-sm font-semibold text-red-400">Wasm Wizard</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CRO Developer Conversion Block */}
      <section data-gsap-reveal className="cv-auto border-t border-zinc-800/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-zinc-800 bg-zinc-950 p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-red-400">Ship Your Own Blood Game</p>
              <h2 className="font-display text-2xl font-bold text-zinc-50 sm:text-3xl">
                Ready to build deterministic 60fps games and deploy to Cloudflare?
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Install the Blood CLI, explore structured entity concurrency, and publish fast
                browser WebAssembly builds on Cloudflare Pages in minutes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/docs"
                onMouseEnter={() => prefetchRoute('/docs')}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-500"
              >
                <span>Start with Blood CLI</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/games"
                onMouseEnter={() => prefetchRoute('/games')}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-zinc-800 px-5 py-3 text-sm font-medium text-zinc-200 hover:border-zinc-700 hover:bg-zinc-900"
              >
                <span>Game Engine Architecture</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SEO & AEO FAQ Section */}
      <section
        data-gsap-reveal
        className="cv-auto border-t border-zinc-800/80 bg-[#0b0b0e] py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <p className="text-xs font-medium text-red-400">Game FAQ</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Questions about BLOOD RUSH &amp; Blood games
            </h2>
          </div>

          <div className="divide-y divide-zinc-800 border-y border-zinc-800">
            {BLOOD_RUSH_FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base font-semibold text-zinc-100">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
                        isOpen ? 'rotate-180 text-red-400' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
