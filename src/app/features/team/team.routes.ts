import { Routes } from '@angular/router';

export const TEAM_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./team-list/team-list.component').then((m) => m.TeamListComponent) },
  { path: 'new', loadComponent: () => import('./team-form/team-form.component').then((m) => m.TeamFormComponent) },
  {
    path: ':id/edit',
    loadComponent: () => import('./team-form/team-form.component').then((m) => m.TeamFormComponent),
  },
];
