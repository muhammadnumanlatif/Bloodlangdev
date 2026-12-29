import {useState} from 'react';
import {AlertTriangle, Check, Copy} from 'lucide-react';
import {ASSETS} from '../data/bloodContent';
import {SafeImage} from '../components/SafeImage';
import {SeoHead} from '../components/SeoHead';

type TargetPlatform = 'unix' | 'wsl';

export function DocsPage() {
  const [platform, setPlatform] = useState<TargetPlatform>('unix');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const installSnippet =
    platform === 'unix'
      ? `curl -fsSL https://blood-lang.org/install.sh | sh
export PATH="$HOME/.blood/bin:$PATH"
blood new my-project && cd my-project
blood check
blood test
blood run`
      : `# Inside Windows WSL2 (Ubuntu) with clang and lld installed
sudo apt update && sudo apt install -y clang lld curl
curl -fsSL https://blood-lang.org/install.sh | sh
export PATH="$HOME/.blood/bin:$PATH"
blood new my-project && cd my-project && blood test`;

  const agentPrompt = `Set up Blood from https://github.com/anomalyco/blood and read AGENTS.md.
Scaffold a project with typed effects and verify every change with blood check and blood test.`;

  const cloudflareSnippet = `# Compile Blood WebAssembly module into your static dist/ folder
blood build --target wasm32-unknown

# Deploy static app + WASM assets to Cloudflare Pages
npx wrangler pages deploy dist --project-name my-blood-app`;

  const copyBlock = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <>
      <SeoHead
        title="Blood Quickstart, Agent Workflows & Cloudflare Deploy"
        description="Install the Blood CLI, run sub-second blood check and blood test workflows, pair with AGENTS.md, and deploy WebAssembly builds to Cloudflare."
        path="/docs"
        image={ASSETS.wasmEdge}
        type="article"
        articleHeadline="Blood CLI Quickstart, AI Agent Workflows, and Cloudflare Deployment"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Docs', path: '/docs'},
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-medium text-red-400">
            Documentation · CLI, Agent Prompts &amp; Cloudflare
          </p>
          <h1 className="text-balance font-display text-[clamp(2.1rem,3.6vw,3.2rem)] font-bold tracking-tight text-zinc-50">
            Install Blood and deploy to Cloudflare
          </h1>
          <p className="text-base leading-relaxed text-zinc-300">
            Set up the official Blood CLI from blood-lang.org, run incremental checks and affected
            tests, and ship WebAssembly builds globally on Cloudflare Pages.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 pb-16 sm:px-6 lg:px-8">
        {/* CLI Install */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium text-red-400">01. Toolchain Setup</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-zinc-50">
                Install the Blood CLI
              </h2>
            </div>

            <div className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg border border-zinc-800 bg-[#09090b] p-1">
              <button
                type="button"
                onClick={() => setPlatform('unix')}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  platform === 'unix' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                macOS / Linux
              </button>
              <button
                type="button"
                onClick={() => setPlatform('wsl')}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  platform === 'wsl' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Windows (WSL2)
              </button>
            </div>
          </div>

          <div className="relative mt-5">
            <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#070709] p-5 pr-24 font-mono text-xs leading-relaxed text-zinc-200">
              {installSnippet}
            </pre>
            <button
              type="button"
              onClick={() => copyBlock('install', installSnippet)}
              className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-zinc-600"
            >
              {copiedKey === 'install' ? (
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

        {/* Agent Workflow */}
        <div id="agents" className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <p className="text-xs font-medium text-red-400">02. AI Agent Workflow</p>
              <h2 className="font-display text-2xl font-bold text-zinc-50">
                Pair coding agents with AGENTS.md
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Blood is built for tight agent verification loops: coding agents like OpenCode or
                Claude read the repository skill specification and validate edits in ~0.2s via
                `blood check`.
              </p>
            </div>
            <div className="relative lg:col-span-7">
              <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#070709] p-5 pr-24 font-mono text-xs leading-relaxed text-zinc-200">
                {agentPrompt}
              </pre>
              <button
                type="button"
                onClick={() => copyBlock('agent', agentPrompt)}
                className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-zinc-600"
              >
                {copiedKey === 'agent' ? (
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

        {/* Cloudflare Deployment */}
        <div id="cloudflare" className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-medium text-red-400">03. Cloudflare Pages &amp; WASM</p>
              <h2 className="font-display text-2xl font-bold text-zinc-50">
                Deploy Blood WebAssembly apps globally
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Compile browser games or compute utilities to WebAssembly and publish the static
                output to Cloudflare Pages with edge TLS termination and global asset caching.
              </p>

              <div className="relative">
                <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#070709] p-5 pr-24 font-mono text-xs leading-relaxed text-zinc-200">
                  {cloudflareSnippet}
                </pre>
                <button
                  type="button"
                  onClick={() => copyBlock('cf', cloudflareSnippet)}
                  className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-zinc-600"
                >
                  {copiedKey === 'cf' ? (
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

            <div className="lg:col-span-5">
              <SafeImage
                src={ASSETS.wasmEdge}
                alt="Global edge compute nodes connected with crimson optical links"
                aspectClass="aspect-[4/3]"
                className="rounded-xl border border-zinc-800"
              />
            </div>
          </div>
        </div>

        {/* Pre-Alpha Status Notice */}
        <div id="status" className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>Pre-Alpha Status &amp; Safe Evaluation</span>
            </div>
            <h2 className="font-display text-xl font-bold text-zinc-50">
              Current compiler boundaries
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Blood is in early pre-alpha. Built-in cryptography and TLS are unaudited and the
              ownership checker still has active gaps, so maintainers recommend using Blood for
              prototypes, local tooling, indie game engines, and WASM sandboxes rather than
              production security-critical services.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
