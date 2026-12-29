import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const manifestPath = path.join(rootDir, 'src', 'data', 'routesManifest.json');
const publicDir = path.join(rootDir, 'public');
const sitemapPath = path.join(publicDir, 'sitemap.xml');

const siteUrl = (process.env.SITE_URL || 'https://bloodforge.dev').replace(/\/+$/, '');
const today = new Date().toISOString().split('T')[0];

const routes = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const urlEntries = routes
  .map((route) => {
    const loc = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
    const imageTag = route.image
      ? `\n    <image:image>\n      <image:loc>${siteUrl}${route.image}</image:loc>\n      <image:title>${escapeXml(route.title)}</image:title>\n    </image:image>`
      : '';

    return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq || 'weekly'}</changefreq>
    <priority>${route.priority || '0.8'}</priority>${imageTag}
  </url>`;
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
${urlEntries}
</urlset>
`;

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.writeFileSync(sitemapPath, xml, 'utf8');
console.log(`Generated sitemap.xml with ${routes.length} routes at ${sitemapPath}`);

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
