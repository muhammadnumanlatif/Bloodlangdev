import {useEffect} from 'react';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface VideoGameSchema {
  name: string;
  genre: string;
  gamePlatform: string;
  applicationCategory: string;
  operatingSystem: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FaqItem[];
  articleHeadline?: string;
  videoGame?: VideoGameSchema;
}

export function SeoHead({
  title,
  description,
  path,
  image = '/src/assets/images/hero_blood_engine_1798532421135.jpg',
  type = 'website',
  breadcrumbs = [],
  faqs = [],
  articleHeadline,
  videoGame,
}: SeoHeadProps) {
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://bloodforge.dev';
    const normalizedPath = path === '/' ? '/' : path;
    const canonicalUrl = `${origin}${normalizedPath}`;
    const resolvedImage = image.startsWith('http') ? image : `${origin}${image}`;

    document.title = title;

    setMeta('name', 'description', description);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', resolvedImage);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', resolvedImage);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = canonicalUrl;

    const graphNodes: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        name: 'BloodForge',
        url: origin,
      },
      {
        '@type': 'WebPage',
        name: title,
        description,
        url: canonicalUrl,
        isPartOf: {
          '@type': 'WebSite',
          name: 'BloodForge',
          url: origin,
        },
      },
    ];

    if (articleHeadline) {
      graphNodes.push({
        '@type': 'TechArticle',
        headline: articleHeadline,
        description,
        url: canonicalUrl,
        image: resolvedImage,
        author: {
          '@type': 'Organization',
          name: 'BloodForge',
        },
      });
    }

    if (videoGame) {
      graphNodes.push({
        '@type': 'VideoGame',
        name: videoGame.name,
        description,
        url: canonicalUrl,
        image: resolvedImage,
        genre: videoGame.genre,
        gamePlatform: videoGame.gamePlatform,
        applicationCategory: videoGame.applicationCategory,
        operatingSystem: videoGame.operatingSystem,
        playMode: 'SinglePlayer',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        author: {
          '@type': 'Organization',
          name: 'BloodForge',
        },
      });
    }

    if (breadcrumbs.length > 0) {
      graphNodes.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${origin}${crumb.path}`,
        })),
      });
    }

    if (faqs.length > 0) {
      graphNodes.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    let ldScript = document.getElementById('ld-json-graph') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'ld-json-graph';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graphNodes,
    });
  }, [title, description, path, image, type, breadcrumbs, faqs, articleHeadline, videoGame]);

  return null;
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}
