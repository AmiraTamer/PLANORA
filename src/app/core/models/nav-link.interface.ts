/** In-page navigation link (fragment = section id on the landing page). */
export interface NavLink {
  labelKey: string;
  fragment: string;
}

export interface FooterLink {
  labelKey: string;
  route: string;
  fragment?: string;
}

export interface FooterColumn {
  headingKey: string;
  links: FooterLink[];
}

export const LANDING_NAV_LINKS: readonly NavLink[] = [
  { labelKey: 'nav.home', fragment: 'home' },
  { labelKey: 'nav.about', fragment: 'about' },
  { labelKey: 'nav.platform', fragment: 'platform' },
  { labelKey: 'nav.howItWorks', fragment: 'how-it-works' },
  { labelKey: 'nav.calculator', fragment: 'calculator' },
  { labelKey: 'nav.contact', fragment: 'contact' },
];

/**
 * Routes used by landing-page links.
 * signIn / register are real pages (app.routes.ts). The legal pages are not built yet
 * and fall back to the landing page via the `**` route.
 * TODO: add the legal pages.
 */
export const FUTURE_ROUTES = {
  signIn: '/sign-in',
  register: '/register',
  privacy: '/privacy',
  terms: '/terms',
  security: '/security',
} as const;
