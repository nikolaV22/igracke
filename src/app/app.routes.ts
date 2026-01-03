import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/landing/landing').then(m => m.LandingComponent)
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/landing/landing').then(m => m.LandingComponent)
    // TODO: Replace with actual home component when implemented
  }
];
