export interface MegaLinkItem {
  label: string;
  to: string;
  description: string;
}

export interface MegaMenuSection {
  id: 'software' | 'games' | 'language';
  label: string;
  to: string;
  columns: {
    heading: string;
    items: MegaLinkItem[];
  }[];
  featured: {
    kicker: string;
    title: string;
    summary: string;
    to: string;
    cta: string;
    image: string;
  };
}

export const ASSETS = {
  heroEngine: '/src/assets/images/hero_blood_engine_1798532421135.jpg',
  softwareUi: '/src/assets/images/software_native_ui_1798532422071.jpg',
  gamesWorld: '/src/assets/images/games_voxel_world_1798532419943.jpg',
  wasmEdge: '/src/assets/images/wasm_edge_network_1798532422173.jpg',
  tacticalArena: '/src/assets/images/showcase_tactical_arena_1798532421076.jpg',
} as const;

export const MEGA_MENUS: Record<string, MegaMenuSection> = {
  software: {
    id: 'software',
    label: 'Software',
    to: '/software',
    columns: [
      {
        heading: 'Native Applications',
        items: [
          {
            label: 'Native GPU UI',
            to: '/software#gpu-ui',
            description: 'Build desktop interfaces directly on the GPU without bundling a browser shell.',
          },
          {
            label: 'CLI & Systems Tools',
            to: '/software#cli-systems',
            description: 'Compile single native binaries via LLVM with sub-second incremental checks.',
          },
          {
            label: 'HTTP & SQL Services',
            to: '/software#http-sql',
            description: 'Standard library networking and SQL with explicit side-effect signatures.',
          },
        ],
      },
      {
        heading: 'Edge & Workflow',
        items: [
          {
            label: 'WebAssembly for Cloudflare',
            to: '/docs#cloudflare',
            description: 'Compile Blood targets to compact WASM binaries for Cloudflare Pages and Workers.',
          },
          {
            label: 'AI Agent Workflows',
            to: '/docs#agents',
            description: 'Pair OpenCode or Claude with AGENTS.md and affected-only test suites.',
          },
        ],
      },
    ],
    featured: {
      kicker: 'Native Software Stack',
      title: 'Zero-GC desktop apps, CLIs, and edge binaries',
      summary: 'Write fast systems software without lifetime annotations or runtime garbage collection pauses.',
      to: '/software',
      cta: 'Explore Software Guide',
      image: ASSETS.softwareUi,
    },
  },
  games: {
    id: 'games',
    label: 'Games',
    to: '/games',
    columns: [
      {
        heading: 'Engine Foundations',
        items: [
          {
            label: '60/120fps Frame Pacing',
            to: '/games#game-loop',
            description: 'Keep frame budgets predictable without stop-the-world GC spikes.',
          },
          {
            label: 'Structured Concurrency',
            to: '/games#concurrency',
            description: 'Run parallel pathfinding and asset streaming inside bounded task scopes.',
          },
          {
            label: 'Typed GPU & Audio Effects',
            to: '/games#effects',
            description: 'Test gameplay loops headlessly by mocking hardware effects at compile time.',
          },
        ],
      },
      {
        heading: 'Sample Games & WASM',
        items: [
          {
            label: 'BLOOD RUSH (Playable)',
            to: '/games/blood-rush',
            description: 'Play our 60fps 9:16 reflex arcade demo built around Blood v0.0.25 mechanics.',
          },
          {
            label: 'Browser WebAssembly Builds',
            to: '/games#wasm-play',
            description: 'Compile game crates to WebAssembly for instant browser delivery on Cloudflare.',
          },
          {
            label: 'Deploy to Cloudflare Pages',
            to: '/docs#cloudflare',
            description: 'Host WASM game builds globally with immutable asset caching.',
          },
        ],
      },
    ],
    featured: {
      kicker: 'Playable Sample Game · v0.0.25',
      title: 'BLOOD RUSH — 60fps Arcade Reflex Demo',
      summary: 'Catch owned & wasm tokens, trigger 2x Turbo, and dodge null ptr or GC pause hazards live.',
      to: '/games/blood-rush',
      cta: 'Play BLOOD RUSH Now',
      image: ASSETS.tacticalArena,
    },
  },
  language: {
    id: 'language',
    label: 'Language',
    to: '/#memory-safety',
    columns: [
      {
        heading: 'Core Architecture',
        items: [
          {
            label: 'Memory-Safe Without Lifetimes',
            to: '/#memory-safety',
            description: 'Compile-time ownership tracking with no garbage collector and no lifetime annotations.',
          },
          {
            label: 'Typed Effects',
            to: '/#typed-effects',
            description: 'Functions declare Filesystem, Network, Clock, and GPU effects in their types.',
          },
          {
            label: 'Built-In Verification',
            to: '/#verification',
            description: 'Property-based input shrinking and bounded model checking via verify.',
          },
        ],
      },
      {
        heading: 'Toolchain & Status',
        items: [
          {
            label: 'Sub-Second Incremental Checks',
            to: '/#incremental',
            description: 'blood check and affected-only blood test keep feedback loops tight.',
          },
          {
            label: 'Pre-Alpha Safety Boundaries',
            to: '/docs#status',
            description: 'Review unaudited components and safe evaluation practices before shipping.',
          },
        ],
      },
    ],
    featured: {
      kicker: 'Compiler & Runtime',
      title: 'Built for both human engineers and coding agents',
      summary: 'Fast incremental feedback and explicit effect boundaries simplify refactoring and verification.',
      to: '/docs',
      cta: 'Read CLI Quickstart',
      image: ASSETS.wasmEdge,
    },
  },
};

export const HOME_FAQS = [
  {
    question: 'What is Blood and why use it for software and game development?',
    answer:
      'Blood (blood-lang.org) is an open-source systems programming language by Anomaly that compiles to native machine code via LLVM and to WebAssembly without a garbage collector. For software and games, this yields predictable frame budgets, compile-time ownership without lifetime annotations, and typed effects that simplify automated testing.',
  },
  {
    question: 'How do typed effects improve testing in games and services?',
    answer:
      'Functions in Blood declare external capabilities such as Filesystem, Network, Clock, Audio, or Gpu directly in their signatures. During blood test runs, real hardware or network layers can be swapped for deterministic in-memory fakes at compile time.',
  },
  {
    question: 'Can Blood projects run on Cloudflare?',
    answer:
      'Yes. Blood compiles directly to WebAssembly, allowing compute engines, utilities, and browser games to be hosted as static WASM bundles on Cloudflare Pages or executed inside Cloudflare Workers while terminating public TLS at the Cloudflare edge.',
  },
  {
    question: 'Is Blood ready for production workloads today?',
    answer:
      'No. Blood is currently in early pre-alpha. Cryptography and TLS implementations are unaudited and ownership checks still have open edge cases, so its maintainers advise against production security-critical deployments right now.',
  },
];
