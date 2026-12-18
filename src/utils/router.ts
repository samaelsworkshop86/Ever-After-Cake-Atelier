export type AppRoute = '/' | '/about' | '/order' | '/gallery';

export interface ParsedHashRoute {
  path: AppRoute;
  params: URLSearchParams;
}

export function parseHashRoute(rawHash: string): ParsedHashRoute {
  const cleaned = rawHash.replace(/^#/, '') || '/';
  const [rawPath, queryString = ''] = cleaned.split('?');
  const normalized = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;

  let path: AppRoute = '/';
  if (normalized === '/about') path = '/about';
  else if (normalized === '/order') path = '/order';
  else if (normalized === '/gallery') path = '/gallery';

  return {
    path,
    params: new URLSearchParams(queryString),
  };
}

export function navigateTo(path: AppRoute, query?: Record<string, string>) {
  const qs = query ? new URLSearchParams(query).toString() : '';
  const targetHash = qs ? `#${path}?${qs}` : `#${path}`;
  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash;
  } else {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
}
