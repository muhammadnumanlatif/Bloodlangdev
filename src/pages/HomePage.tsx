import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, Check, ChevronDown, Copy, Terminal} from 'lucide-react';
import {ASSETS, HOME_FAQS} from '../data/bloodContent';
import {SafeImage} from '../components/SafeImage';
import {SeoHead} from '../components/SeoHead';
import {prefetchRoute} from '../utils/routePrefetch';

export function HomePage() {
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const installCmd = 'curl -fsSL https://blood-lang.org/install.sh | sh';

  const copyCommand = () => {
    navigator.clipboard?.writeText(installCmd);
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1800);
  };

  return (
    <>
      <SeoHead
        title="BloodForge – Build Software & Games with Blood"
        description="Build fast, memory-safe native software, GPU interfaces, WebAssembly apps, and 60fps games with the Blood programming language—ready for Cloudflare."
        path="/"
        image={ASSETS.heroEngine}
        breadcrumbs={[{name: 'Home', path: '/'}]}
        faqs={HOME_FAQS}
      />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between space-y-8 lg:col-span-6">
            <div className="space-y-5">
              <p className="text-xs font-medium text-red-400">
                Systems Language Platform · Native LLVM &amp; WebAssembly
              </p>
              <h1 className="text-balance font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-zinc-50">
                Build native software and 60fps games with Blood.
              </h1>
              <p className="max-w-2xl font-mono text-sm leading-loose text-zinc-200 sm:text-[15px]">
                a{' '}
                <a href="#incremental" className="blood-ink">
                  STUPIDLY FAST
                </a>{' '}
                language for building anything.{' '}
                <a href="#memory-safety" className="blood-ink">
                  MEMORY-SAFE
                </a>{' '}
                with{' '}
                <a href="#typed-effects" className="blood-ink">
                  TYPED EFFECTS
                </a>{' '}
                and{' '}
                <a href="#verification" className="blood-ink">
                  BUILT-IN VERIFICATION
                </a>
                . no garbage collector. includes a{' '}
                <Link
                  to="/software#gpu-ui"
                  onMouseEnter={() => prefetchRoute('/software')}
                  className="blood-ink"
                >
                  NATIVE UI
                </Link>{' '}
                library.
              </p>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
                Compile desktop tools, HTTP/SQL services, and real-time game engines via LLVM or
                compact WebAssembly binaries built for global Cloudflare edge delivery.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/docs"
                  onMouseEnter={() => prefetchRoute('/docs')}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-500"
                >
                  <span>Start Building</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/games"
                  onMouseEnter={() => prefetchRoute('/games')}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-800 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900"
                >
                  <span>Explore Game Engines</span>
                </Link>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg border border-zinc-800/90 bg-zinc-950 px-4 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Terminal className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  <code className="truncate font-mono text-xs text-zinc-300">{installCmd}</code>
                </div>
                <button
                  type="button"
                  onClick={copyCommand}
                  aria-label="Copy Blood install command"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-zinc-800 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                >
                  {copiedCmd ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SafeImage
              src={ASSETS.heroEngine}
              alt="Blood systems engineering core running wireframe terrain and native compiler pipelines"
              aspectClass="aspect-video lg:h-full"
              className="rounded-2xl border border-zinc-800/90"
              priority
            />
          </div>
        </div>

        {/* Factual Compiler Summary Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-y border-zinc-800/80 py-6 md:grid-cols-4">
          <div className="space-y-1">
            <p className="font-mono text-2xl font-semibold text-zinc-50 tabular-nums">~0.2s</p>
            <p className="text-xs text-zinc-400">Incremental blood check</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-semibold text-zinc-50 tabular-nums">No GC</p>
            <p className="text-xs text-zinc-400">Compile-time memory safety</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-semibold text-zinc-50 tabular-nums">0 &apos;a</p>
            <p className="text-xs text-zinc-400">Zero lifetime annotations</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-semibold text-zinc-50 tabular-nums">Native + WASM</p>
            <p className="text-xs text-zinc-400">LLVM &amp; WebAssembly targets</p>
          </div>
        </div>
      </section>

      {/* Dual Domain Showcase: Software & Games */}
      <section data-gsap-reveal className="cv-auto mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="text-xs font-medium text-red-400">Software &amp; Game Engineering</p>
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-zinc-50">
            One systems language from GPU apps to 60fps worlds
          </h2>
          <p className="text-base leading-relaxed text-zinc-400">
            Share zero-allocation data structures, typed capability interfaces, and property test
            suites across desktop utilities, edge APIs, and interactive games.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <article className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-950 p-6 lg:col-span-7">
            <div className="space-y-5">
              <SafeImage
                src={ASSETS.softwareUi}
                alt="Minimalist workstation running native GPU CAD and audio signal processing"
                aspectClass="aspect-[4/3]"
                className="rounded-xl border border-zinc-800/70"
              />
              <div className="space-y-2">
                <p className="text-xs text-zinc-400">
                  01. Native Software <span aria-hidden="true">·</span> GPU UI, CLI &amp; HTTP/SQL
                </p>
                <h3 className="font-display text-2xl font-semibold text-zinc-100">
                  Desktop tools, servers, and Cloudflare edge binaries
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Build responsive native interfaces with Blood&apos;s GPU UI library, compile
                  single-binary CLI tools, and ship SQL or HTTP handlers with explicit effect
                  declarations for effortless integration testing.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4">
              <Link
                to="/software"
                onMouseEnter={() => prefetchRoute('/software')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-red-400 hover:text-red-300"
              >
                <span>Explore Software Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-950 p-6 lg:col-span-5">
            <div className="space-y-5">
              <SafeImage
                src={ASSETS.gamesWorld}
                alt="Dark basalt fortress game world with volumetric lantern lighting"
                aspectClass="aspect-[4/3]"
                className="rounded-xl border border-zinc-800/70"
              />
              <div className="space-y-2">
                <p className="text-xs text-zinc-400">
                  02. Game Development <span aria-hidden="true">·</span> 60/120fps &amp; WASM
                </p>
                <h3 className="font-display text-2xl font-semibold text-zinc-100">
                  Zero-GC frame pacing and structured concurrency
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Hold tight 8.33ms or 16.67ms frame budgets without GC stutters. Parallelize AI
                  and asset loading inside bounded task scopes, then ship browser builds to
                  Cloudflare Pages as compact WebAssembly.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4">
              <Link
                to="/games"
                onMouseEnter={() => prefetchRoute('/games')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-red-400 hover:text-red-300"
              >
                <span>Explore Game Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Core Language Guarantees */}
      <section
        data-gsap-reveal
        className="cv-auto border-y border-zinc-800/80 bg-[#0c0c0f] py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <p className="text-xs font-medium text-red-400">Language Architecture</p>
              <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-zinc-50">
                Built for speed, safety, and automated verification
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Designed by Anomaly for both human engineers and AI coding agents, Blood pairs
                low-level native performance with sub-second compiler checks.
              </p>
              <Link
                to="/docs"
                onMouseEnter={() => prefetchRoute('/docs')}
                className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-zinc-100 hover:text-red-400"
              >
                <span>Install Blood CLI</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="divide-y divide-zinc-800/80 lg:col-span-8">
              <div id="memory-safety" className="grid gap-3 pb-6 sm:grid-cols-12">
                <span className="font-mono text-sm text-red-400 sm:col-span-2">01</span>
                <div className="space-y-1.5 sm:col-span-10">
                  <h3 className="font-display text-lg font-semibold text-zinc-100">
                    Memory-safe ownership without lifetime annotations
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    Compile-time ownership tracking eliminates garbage collection pauses while
                    omitting Rust-style lifetime parameter ceremony, keeping architecture refactors
                    fast for both developers and coding agents.
                  </p>
                </div>
              </div>

              <div id="typed-effects" className="grid gap-3 py-6 sm:grid-cols-12">
                <span className="font-mono text-sm text-red-400 sm:col-span-2">02</span>
                <div className="space-y-1.5 sm:col-span-10">
                  <h3 className="font-display text-lg font-semibold text-zinc-100">
                    Typed effects for deterministic testing
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    Functions explicitly declare external effects like Filesystem, Network, Clock,
                    Audio, or Gpu. During tests, Blood swaps live I/O for deterministic mocks at
                    compile time without dependency-injection boilerplate.
                  </p>
                </div>
              </div>

              <div id="verification" className="grid gap-3 py-6 sm:grid-cols-12">
                <span className="font-mono text-sm text-red-400 sm:col-span-2">03</span>
                <div className="space-y-1.5 sm:col-span-10">
                  <h3 className="font-display text-lg font-semibold text-zinc-100">
                    Built-in property shrinking and model checking
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    The standard toolchain ships with property-based testing (including automatic
                    input shrinking) and finite state model checking (`verify`) to catch state
                    machine bugs and concurrency races before shipping.
                  </p>
                </div>
              </div>

              <div id="incremental" className="grid gap-3 pt-6 sm:grid-cols-12">
                <span className="font-mono text-sm text-red-400 sm:col-span-2">04</span>
                <div className="space-y-1.5 sm:col-span-10">
                  <h3 className="font-display text-lg font-semibold text-zinc-100">
                    Sub-second incremental checks and affected-only tests
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    `blood check` validates incremental edits in ~0.2 seconds, and `blood test`
                    skips suites unaffected by your diff—turning edit-verify cycles into instant
                    feedback loops.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Answer FAQ Section (SEO / AEO) */}
      <section data-gsap-reveal className="cv-auto mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-2">
          <p className="text-xs font-medium text-red-400">Technical Answers</p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            Frequently asked questions about Blood
          </h2>
        </div>

        <div className="divide-y divide-zinc-800 border-y border-zinc-800">
          {HOME_FAQS.map((faq, index) => {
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
      </section>
    </>
  );
}
