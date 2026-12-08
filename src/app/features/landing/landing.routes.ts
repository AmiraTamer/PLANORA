import { Routes } from '@angular/router';

export const LANDING_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../../shared/layouts/public-layout/public-layout').then((m) => m.PublicLayout),
    children: [
      {
        path: '',
        title: 'PLANORA — Carbon Accounting & Sustainability Platform',
        loadComponent: () => import('./pages/landing-page/landing-page').then((m) => m.LandingPage),
      },
    ],
  },
];
