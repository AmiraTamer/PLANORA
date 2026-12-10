import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { guestGuard } from './core/guards/guest-guard';
import { roleGuard } from './core/guards/role-guard';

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
  {
    path: '',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout.component').then((c) => c.AuthLayoutComponent),
    canActivateChild: [guestGuard],
    children: [
      {
        path: 'sign-in',
        loadComponent: () =>
          import('./features/sign-in/sign-in.component').then((c) => c.SignInComponent),
        title: 'Sign In — PLANORA',
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/register/register.component').then((c) => c.RegisterComponent),
        title: 'Create Account — PLANORA',
      },
      {
        path: 'verify',
        loadComponent: () =>
          import('./features/verify-otp/verify-otp.component').then((c) => c.VerifyOtpComponent),
        title: 'Verify Email — PLANORA',
      },
    ],
  },
  // TEMPORARY dashboards (placeholder page) — one route per role, see ROLE_HOME_ROUTES.
  {
    path: 'system-admin',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then((c) => c.DashboardComponent),
    title: 'Dashboard — PLANORA',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['SYSTEM_ADMIN'] },
  },
  {
    path: 'company-admin',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then((c) => c.DashboardComponent),
    title: 'Dashboard — PLANORA',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['COMPANY_ADMIN'] },
  },
  {
    path: 'branch-manager',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then((c) => c.DashboardComponent),
    title: 'Dashboard — PLANORA',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['BRANCH_MANAGER'] },
  },
  {
    path: 'employee',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then((c) => c.DashboardComponent),
    title: 'Dashboard — PLANORA',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['EMPLOYEE'] },
  },
  { path: '**', redirectTo: '' },
];
