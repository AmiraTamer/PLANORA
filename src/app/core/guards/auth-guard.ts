import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/** Only signed-in users may open the page; others go to the sign-in page. */
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // The server cannot read the token (it lives in the browser storage).
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  if (authService.getToken() && authService.isLogged()) {
    return true;
  } else {
    return router.parseUrl('/sign-in');
  }
};
