import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {ASSETS} from '../data/bloodContent';
import {SafeImage} from '../components/SafeImage';
import {SeoHead} from '../components/SeoHead';
import {prefetchRoute} from '../utils/routePrefetch';

export function GamesPage() {
  return (
    <>
      <SeoHead
        title="Game Development in Blood – 60fps Loops & WASM"
        description="Build deterministic 60fps and 120fps games in Blood with zero garbage collection pauses, structured concurrency, typed effects, and WebAssembly builds."
        path="/games"
        image={ASSETS.gamesWorld}
        type="article"
        articleHeadline="Building Deterministic 60fps and 120fps Games in Blood"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Games', path: '/games'},
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
            <p className="text-xs font-medium text-red-400">
              Game Development · Native Engines &amp; Browser WebAssembly
            </p>
            <h1 className="text-balance font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold leading-[1.1] tracking-tight text-zinc-50">
              Predictable frame pacing without GC spikes.
            </h1>
            <p className="font-mono text-sm leading-loose text-zinc-200">
              <span className="blood-ink">MEMORY-SAFE</span> frame budgets with no garbage
              collector, <span className="blood-ink">TYPED EFFECTS</span> for audio &amp; GPU,{' '}
              <span className="blood-ink">BUILT-IN VERIFICATION</span> for state invariants, and{' '}
              <span className="blood-ink">NATIVE UI</span> overlays.
            </p>
            <p className="text-sm leading-relaxed text-zinc-400">
              Games demand strict 8.33ms or 16.67ms frame budgets. Blood eliminates stop-the-world
              garbage collection pauses without forcing gameplay programmers to annotate lifetimes.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/games/blood-rush"
                onMouseEnter={() => prefetchRoute('/games/blood-rush')}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500"
              >
                <span>Play BLOOD RUSH Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/docs#cloudflare"
                onMouseEnter={() => prefetchRoute('/docs')}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-zinc-700 hover:bg-zinc-900"
              >
                <span>Deploy WASM Builds</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SafeImage
              src={ASSETS.gamesWorld}
              alt="Dark basalt canyon fortress real-time 3D game scene illuminated by volumetric lantern light"
              aspectClass="aspect-[4/3] lg:h-full"
              className="rounded-2xl border border-zinc-800"
              priority
            />
          </div>
        </div>
      </section>

      <section data-gsap-reveal id="game-loop" className="cv-auto border-t border-zinc-800/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="text-xs font-medium text-red-400">01. Deterministic Frame Pacing</p>
            <h2 className="font-display text-3xl font-bold text-zinc-50">
              Consistent 60fps and 120fps update budgets
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="font-mono text-lg font-semibold text-red-400 tabular-nums">16.67 ms</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-zinc-100">
                Fixed-timestep simulation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Compile-time ownership frees transient frame allocations deterministically without
                unexpected garbage collection pauses.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="font-mono text-lg font-semibold text-red-400 tabular-nums">8.33 ms</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-zinc-100">
                Native GPU UI &amp; HUD overlays
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Render vector HUDs, inventories, and frame-time overlays directly with Blood&apos;s
                built-in GPU UI primitives.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="font-mono text-lg font-semibold text-red-400 tabular-nums">verify</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-zinc-100">
                Model-checked game state
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Check turn resolution, inventory transfers, and state machines with property
                shrinking and bounded `verify` checks.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        data-gsap-reveal
        id="concurrency"
        className="cv-auto border-t border-zinc-800/80 bg-[#0c0c0f] py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-medium text-red-400">02. Structured Concurrency</p>
              <h2 className="font-display text-2xl font-bold text-zinc-50 sm:text-3xl">
                Parallel pathfinding and chunk streaming in bounded scopes
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Blood bounds spawned tasks inside lexical scopes (`scope`, `race`, and timeouts).
                Every AI or mesh task completes or cancels before the frame advances—preventing
                dangling background fibers across scene transitions.
              </p>
            </div>

            <div className="lg:col-span-7">
              <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#070709] p-5 font-mono text-xs leading-relaxed text-zinc-300">
{`fn update_world_tick(world: &mut World, dt: f32) !{Gpu, Audio, Random} {
  // Spawned AI and streaming tasks join cleanly before rendering
  scope |tasks| {
    tasks.spawn(|| world.step_ai_pathfinding(dt))
    tasks.spawn(|| world.stream_visible_chunks())
  }

  Gpu.render_scene(world.camera, world.meshes)
  Audio.mix_spatial_sources(world.listener, world.emitters)
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section data-gsap-reveal id="wasm-play" className="cv-auto border-t border-zinc-800/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6" id="effects">
              <p className="text-xs font-medium text-red-400">03. Typed Effects &amp; WebAssembly</p>
              <h2 className="font-display text-2xl font-bold text-zinc-50 sm:text-3xl">
                Test gameplay headlessly, publish WebAssembly on Cloudflare
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                With `Gpu`, `Audio`, and `Random` declared as typed effects, you can run automated
                combat and physics tests headlessly in milliseconds—then compile the simulation to
                WebAssembly for instant browser play via Cloudflare Pages.
              </p>
              <Link
                to="/docs#cloudflare"
                onMouseEnter={() => prefetchRoute('/docs')}
                className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-red-400 hover:text-red-300"
              >
                <span>See Cloudflare WASM hosting setup</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={ASSETS.tacticalArena}
                alt="Isometric tactical strategy arena rendered with crimson sightlines"
                aspectClass="aspect-video"
                className="rounded-2xl border border-zinc-800"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
