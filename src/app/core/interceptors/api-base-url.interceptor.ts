import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

/**
 * Prefixes relative API calls with `environment.apiBaseUrl`.
 * Usage in services: `http.get('/projects')` -> `${apiBaseUrl}/projects`.
 * Absolute URLs (http/https) and local assets (`assets/`, `./`) are left untouched.
 */
export const apiBaseUrlInterceptor: HttpInterceptorFn = (req, next) => {
  const url = req.url;
  const isAbsolute = /^https?:\/\//i.test(url);
  const isAsset = url.startsWith('assets/') || url.startsWith('/assets/') || url.startsWith('./');

  if (isAbsolute || isAsset) {
    return next(req);
  }

  const base = environment.apiBaseUrl.replace(/\/+$/, '');
  const path = url.replace(/^\/+/, '');
  return next(req.clone({ url: `${base}/${path}` }));
};
