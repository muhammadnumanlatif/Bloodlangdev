export const routeLoaders = {
  '/software': () => import('../pages/SoftwarePage').then((m) => ({default: m.SoftwarePage})),
  '/games': () => import('../pages/GamesPage').then((m) => ({default: m.GamesPage})),
  '/games/blood-rush': () =>
    import('../pages/BloodRushPage').then((m) => ({default: m.BloodRushPage})),
  '/docs': () => import('../pages/DocsPage').then((m) => ({default: m.DocsPage})),
  '/privacy': () => import('../pages/PrivacyPage').then((m) => ({default: m.PrivacyPage})),
} as const;

const prefetched = new Set<string>();

export function prefetchRoute(to: string) {
  const basePath = to.split('#')[0] || '/';
  if (prefetched.has(basePath)) return;
  const loader = routeLoaders[basePath as keyof typeof routeLoaders];
  if (loader) {
    prefetched.add(basePath);
    void loader();
  }
}
