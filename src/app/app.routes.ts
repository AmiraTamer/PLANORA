import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/public-layout/public-layout.component').then(
        (c) => c.PublicLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/landing/landing.component').then((c) => c.LandingComponent),
        title: 'PLANORA — Carbon Accounting & Sustainability Platform',
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
