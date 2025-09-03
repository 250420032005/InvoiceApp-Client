import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';

export const authGuardChild: CanActivateChildFn = (childRoute, state) => {
  const router = inject(Router);
  const isLoggedIn = !!localStorage.getItem('token'); // or your auth logic

  if (!isLoggedIn) {
    router.navigate(['/user/login']); // redirect to login if not logged in
    return false;
  }

  return true;
};
