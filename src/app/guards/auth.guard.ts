import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../services';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);

  if (authService.isAuthenticated()) {
    return true;
  }

  snackBar.open('🔒 Morate se prijaviti da biste pristupili ovoj stranici', 'Zatvori', {
    duration: 3000,
    panelClass: 'warning-snackbar'
  });

  router.navigate(['/login']);
  return false;
};
