import { useEffect } from 'react';
import { SITE_URL } from '../content/site';
import { LOCALES, type Locale } from '../i18n/types';
export { buildArticleJsonLd } from './structured-data';

const SEO_ATTR = 'data-managed-seo';

const OG_LOCALES: Record<Locale, string> = {
  de: 'de_DE',
  en: 'en_US',
};

function setMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    element.setAttribute(SEO_ATTR, 'true');
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setLink(
  rel: string,
  href: string,
  extra?: Record<string, string>,
  selector = `link[rel="${rel}"]`,
): void {
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    element.setAttribute(SEO_ATTR, 'true');
    document.head.appendChild(element);
  }
  element.href = href;
  Object.entries(extra ?? {}).forEach(([name, value]) => element?.setAttribute(name, value));
}

export interface SeoInput {
  title: string;
  description: string;
  canonicalPath: string;
  locale: Locale;
  alternates?: Partial<Record<Locale, string>>;
  image: string;
  imageAlt: string;
  type?: 'website' | 'article';
  preloadImage?: string;
  preloadSrcSet?: string;
  jsonLd?: Record<string, unknown>;
  noIndex?: boolean;
}

export function useSeo(input: SeoInput): void {
  const {
    title,
    description,
    canonicalPath,
    locale,
    alternates,
    image,
    imageAlt,
    type = 'website',
    preloadImage,
    preloadSrcSet,
    jsonLd,
    noIndex = false,
  } = input;

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = locale;
    document.documentElement.setAttribute('xml:lang', locale);

    const absolute = (path: string) => new URL(path, SITE_URL).href;

    setMeta('name', 'description', description);
    setMeta('name', 'robots', noIndex ? 'noindex,follow' : 'index,follow');
    setLink('canonical', absolute(canonicalPath));
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:image', absolute(image));
    setMeta('property', 'og:image:alt', imageAlt);
    setMeta('property', 'og:url', absolute(canonicalPath));
    setMeta('property', 'og:locale', OG_LOCALES[locale]);

    document.head
      .querySelectorAll('meta[property="og:locale:alternate"]')
      .forEach((element) => element.remove());
    for (const alternateLocale of LOCALES) {
      if (alternateLocale === locale || !alternates?.[alternateLocale]) continue;
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:locale:alternate');
      meta.setAttribute('content', OG_LOCALES[alternateLocale]);
      meta.setAttribute(SEO_ATTR, 'true');
      document.head.appendChild(meta);
    }

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', absolute(image));
    setMeta('name', 'twitter:image:alt', imageAlt);

    document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((element) => element.remove());
    for (const alternateLocale of LOCALES) {
      const path = alternates?.[alternateLocale];
      if (!path) continue;
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = alternateLocale;
      link.href = absolute(path);
      link.setAttribute(SEO_ATTR, 'true');
      document.head.appendChild(link);
    }
    if (alternates?.de === '/') {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = 'x-default';
      link.href = absolute('/');
      link.setAttribute(SEO_ATTR, 'true');
      document.head.appendChild(link);
    }

    if (preloadImage) {
      setLink(
        'preload',
        absolute(preloadImage),
        {
          as: 'image',
          ...(preloadSrcSet ? { imagesrcset: preloadSrcSet, imagesizes: '100vw' } : {}),
        },
        'link[rel="preload"][as="image"]',
      );
    }

    // Static HTML may already contain route-specific JSON-LD (social crawlers).
    // Hydration replaces it with the same data from the active React page.
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((element) => {
      element.remove();
    });

    let script: HTMLScriptElement | null = null;
    if (jsonLd) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute(SEO_ATTR, 'true');
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      script?.remove();
    };
  }, [
    title,
    description,
    canonicalPath,
    locale,
    alternates,
    image,
    imageAlt,
    type,
    preloadImage,
    preloadSrcSet,
    jsonLd,
    noIndex,
  ]);
}
