import {Link, useLocation} from 'react-router-dom';
import {prefetchRoute} from '../utils/routePrefetch';

export function Footer() {
  const {pathname} = useLocation();

  return (
    <footer className="border-t border-zinc-800/80 bg-[#070709]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="space-y-3 md:col-span-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-zinc-100"
          >
            <span>BloodForge</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Build native desktop software, GPU interfaces, WebAssembly services, and deterministic
            60fps games with the Blood systems programming language.
          </p>
          <p className="text-xs leading-relaxed text-zinc-500">
            Blood is early pre-alpha software created by Anomaly. Cryptography and TLS remain
            unaudited; evaluate for prototypes and non-critical workloads.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-zinc-200">Software</p>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <Link
                  to="/software"
                  onMouseEnter={() => prefetchRoute('/software')}
                  className={pathname === '/software' ? 'text-zinc-100' : 'hover:text-zinc-100'}
                >
                  Overview
                </Link>
              </li>
              <li>
                <Link
                  to="/software#gpu-ui"
                  onMouseEnter={() => prefetchRoute('/software')}
                  className="hover:text-zinc-100"
                >
                  Native GPU UI
                </Link>
              </li>
              <li>
                <Link
                  to="/software#cli-systems"
                  onMouseEnter={() => prefetchRoute('/software')}
                  className="hover:text-zinc-100"
                >
                  CLI &amp; Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/software#http-sql"
                  onMouseEnter={() => prefetchRoute('/software')}
                  className="hover:text-zinc-100"
                >
                  HTTP &amp; SQL
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-zinc-200">Games</p>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <Link
                  to="/games"
                  onMouseEnter={() => prefetchRoute('/games')}
                  className={pathname === '/games' ? 'text-zinc-100' : 'hover:text-zinc-100'}
                >
                  Engine Guide
                </Link>
              </li>
              <li>
                <Link
                  to="/games#game-loop"
                  onMouseEnter={() => prefetchRoute('/games')}
                  className="hover:text-zinc-100"
                >
                  Frame Pacing
                </Link>
              </li>
              <li>
                <Link
                  to="/games#concurrency"
                  onMouseEnter={() => prefetchRoute('/games')}
                  className="hover:text-zinc-100"
                >
                  Task Scopes
                </Link>
              </li>
              <li>
                <Link
                  to="/games/blood-rush"
                  onMouseEnter={() => prefetchRoute('/games/blood-rush')}
                  className={
                    pathname === '/games/blood-rush'
                      ? 'font-medium text-red-400'
                      : 'text-red-400 hover:text-red-300'
                  }
                >
                  BLOOD RUSH Game
                </Link>
              </li>
              <li>
                <Link
                  to="/games#wasm-play"
                  onMouseEnter={() => prefetchRoute('/games')}
                  className="hover:text-zinc-100"
                >
                  Browser WASM
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-zinc-200">Language</p>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <Link to="/#memory-safety" className="hover:text-zinc-100">
                  Memory Safety
                </Link>
              </li>
              <li>
                <Link to="/#typed-effects" className="hover:text-zinc-100">
                  Typed Effects
                </Link>
              </li>
              <li>
                <Link to="/#verification" className="hover:text-zinc-100">
                  Verification
                </Link>
              </li>
              <li>
                <Link to="/#incremental" className="hover:text-zinc-100">
                  0.2s Checks
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-zinc-200">Resources</p>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <Link
                  to="/docs"
                  onMouseEnter={() => prefetchRoute('/docs')}
                  className={pathname === '/docs' ? 'text-zinc-100' : 'hover:text-zinc-100'}
                >
                  CLI Quickstart
                </Link>
              </li>
              <li>
                <Link
                  to="/docs#cloudflare"
                  onMouseEnter={() => prefetchRoute('/docs')}
                  className="hover:text-zinc-100"
                >
                  Cloudflare Deploy
                </Link>
              </li>
              <li>
                <a
                  href="https://blood-lang.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-100"
                >
                  blood-lang.org
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/anomalyco/blood"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-100"
                >
                  GitHub Repo
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800/60">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} BloodForge. Independent Blood engineering resource.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/games/blood-rush"
              onMouseEnter={() => prefetchRoute('/games/blood-rush')}
              className="hover:text-zinc-300"
            >
              Play BLOOD RUSH
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/privacy"
              onMouseEnter={() => prefetchRoute('/privacy')}
              className="hover:text-zinc-300"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <a href="/sitemap.xml" className="hover:text-zinc-300">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
