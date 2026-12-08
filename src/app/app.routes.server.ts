import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Landing is static content -> prerendered at build time.
  { path: '', renderMode: RenderMode.Prerender },
  // Everything else is rendered on the server per request.
  { path: '**', renderMode: RenderMode.Server },
];
