import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserRole } from '../models/auth.interface';
import { AuthService } from '../services/auth.service';

/**
 * Use after authGuard, with the allowed roles in the route data:
 *   canActivate: [authGuard, roleGuard], data: { roles: ['COMPANY_ADMIN'] }
 * A user with another role is sent to their own dashboard.
 */
export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const allowedRoles = (route.data['roles'] ?? []) as UserRole[];
  const role = authService.currentUser()?.role;

  if (role && allowedRoles.includes(role)) {
    return true;
  } else {
    return router.parseUrl(authService.getHomeRoute());
  }
};
