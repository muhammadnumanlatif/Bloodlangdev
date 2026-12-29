import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {ASSETS} from '../data/bloodContent';
import {SafeImage} from '../components/SafeImage';
import {SeoHead} from '../components/SeoHead';
import {prefetchRoute} from '../utils/routePrefetch';

export function SoftwarePage() {
  return (
    <>
      <SeoHead
        title="Software Engineering in Blood – Native UI, CLI & Edge"
        description="Create zero-GC desktop tools, native GPU interfaces, HTTP and SQL services, and Cloudflare WebAssembly modules with Blood."
        path="/software"
        image={ASSETS.softwareUi}
        type="article"
        articleHeadline="Building Native Software, GPU Interfaces, and Edge Services with Blood"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Software', path: '/software'},
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
            <p className="text-xs font-medium text-red-400">
              Native Software Engineering · Desktop, CLI &amp; Server
            </p>
            <h1 className="text-balance font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold leading-[1.1] tracking-tight text-zinc-50">
              Fast native software with zero runtime baggage.
            </h1>
            <p className="text-base leading-relaxed text-zinc-300">
              Blood compiles directly to native machine code via LLVM and compact WebAssembly.
              Build desktop creative tools, developer CLIs, and SQL-backed services using its
              built-in GPU UI, HTTP, and `@derive` toolchain—without embedding a browser runtime.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/docs"
                onMouseEnter={() => prefetchRoute('/docs')}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500"
              >
                <span>CLI Setup &amp; Deploy</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/games"
                onMouseEnter={() => prefetchRoute('/games')}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-zinc-700 hover:bg-zinc-900"
              >
                <span>Explore Game Engines</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SafeImage
              src={ASSETS.softwareUi}
              alt="Workstation displaying GPU-accelerated vector CAD mesh and audio signal curves"
              aspectClass="aspect-[4/3] lg:h-full"
              className="rounded-2xl border border-zinc-800"
              priority
            />
          </div>
        </div>
      </section>

      <section data-gsap-reveal id="gpu-ui" className="cv-auto border-t border-zinc-800/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-medium text-red-400">01. Native GPU UI</p>
              <h2 className="font-display text-2xl font-bold text-zinc-50 sm:text-3xl">
                Hardware-accelerated desktop interfaces without browser overhead
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Blood includes a <span className="blood-ink">NATIVE UI</span> library rendered
                directly on the GPU. Avoid embedding a heavy browser engine while keeping frame
                pacing smooth during waveform scrubbing or canvas panning.
              </p>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#070709] p-5 font-mono text-xs leading-relaxed text-zinc-200">
{`// Built-in Native GPU UI with explicit Gpu & Clock effects
fn studio_window(state: &mut MixerState) !{Gpu, Clock} {
  ui.window("Audio Router", width: 1280, height: 800, || {
    ui.row(gap: 16, || {
      ui.waveform(state.samples, color: Color.crimson())
      if ui.button("Export Binary") {
        state.pending_export = true
      }
    })
  })
}`}
              </pre>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
                  <h3 className="font-display text-base font-semibold text-zinc-100">
                    Compile-time `@derive` codecs
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    Derive binary file formats, JSON serialization, and structural equality without
                    hand-written boilerplate.
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
                  <h3 className="font-display text-base font-semibold text-zinc-100">
                    Headless UI verification
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    Swap the `Gpu` effect in `blood test` to verify UI state transitions in CI
                    without launching a window manager.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        data-gsap-reveal
        id="cli-systems"
        className="cv-auto border-t border-zinc-800/80 bg-[#0c0c0f] py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <p className="text-xs font-medium text-red-400">02. CLI &amp; Systems Tooling</p>
              <h2 className="font-display text-2xl font-bold text-zinc-50 sm:text-3xl">
                Explicit I/O capabilities with sub-second checks
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Functions touching disk or system time declare `!{'{Filesystem, Clock}'}` in their
                signatures. `blood check` verifies edits in ~0.2s, and tests run against virtual
                filesystems in memory.
              </p>
            </div>

            <div className="lg:col-span-7">
              <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#070709] p-5 font-mono text-xs leading-relaxed text-zinc-300">
{`fn sync_artifacts(src: Path, dst: Path) -> Result<u64, IoError> !{Filesystem, Clock} {
  let started = Clock.now()
  let entries = Filesystem.list_dir(src)?
  let mut copied: u64 = 0

  for file in entries {
    if file.modified_after(started.minus_hours(24)) {
      Filesystem.copy(file.path, dst.join(file.name))?
      copied += 1
    }
  }
  Ok(copied)
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section data-gsap-reveal id="http-sql" className="cv-auto border-t border-zinc-800/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SafeImage
                src={ASSETS.wasmEdge}
                alt="Edge compute modules linked by crimson optical filaments"
                aspectClass="aspect-[4/3]"
                className="rounded-2xl border border-zinc-800"
              />
            </div>

            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-medium text-red-400">03. HTTP, SQL &amp; Edge Targets</p>
              <h2 className="font-display text-2xl font-bold text-zinc-50 sm:text-3xl">
                Built-in HTTP, SQL, and WebAssembly for Cloudflare
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Blood includes standard library support for HTTP routing, SQL queries, and bounded
                structured concurrency. Compile compute kernels to WebAssembly for Cloudflare
                Workers or Pages while terminating public TLS at the Cloudflare edge, since
                Blood&apos;s native TLS and cryptography are currently unaudited.
              </p>
              <div className="pt-2">
                <Link
                  to="/docs#cloudflare"
                  onMouseEnter={() => prefetchRoute('/docs')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-red-400 hover:text-red-300"
                >
                  <span>See Cloudflare Deployment Guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
