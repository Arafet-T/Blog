import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {

  const auserv = inject(AuthService)
  const router = inject(Router)

  if (auserv.isLogedin()) return true;
  else {
    router.navigate(['/login'])
    return false
  }

};
