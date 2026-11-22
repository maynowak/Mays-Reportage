import { findReportageEntryBySlug } from '../content/reportagen';
import { localeFromPathname, reportagePath, STATIC_ROUTES, type StaticRouteKey } from './routes';
import type { Locale } from './types';

/**
 * Resolves the explicit counterpart URL for the language switch. It never
 * guesses slugs: reportage slugs are looked up in the registry. Missing
 * translations fall back to the archive, so no unpublished page is linked.
 */
export function alternatePathFor(pathname: string, target: Locale): string {
  const current = localeFromPathname(pathname);

  for (const key of Object.keys(STATIC_ROUTES) as StaticRouteKey[]) {
    if (STATIC_ROUTES[key][current] === pathname) {
      return STATIC_ROUTES[key][target];
    }
  }

  const slug =
    pathname.match(/^\/reportagen\/([^/]+)$/)?.[1] ??
    pathname.match(/^\/en\/reportages\/([^/]+)$/)?.[1];

  if (slug) {
    const entry = findReportageEntryBySlug(current, decodeURIComponent(slug));
    const translation = entry?.translations[target];
    if (translation?.status === 'published') {
      return reportagePath(target, translation.content.slug);
    }
    return STATIC_ROUTES.archive[target];
  }

  return STATIC_ROUTES.home[target];
}
