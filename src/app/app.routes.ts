import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { AdminLayoutComponent } from './shared/layouts/admin-layout/admin-layout.component';

export const routes: Routes = [
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      { path: 'blogs', loadChildren: () => import('./features/blogs/blogs.routes').then((m) => m.BLOGS_ROUTES) },
      {
        path: 'projects',
        loadChildren: () => import('./features/projects/projects.routes').then((m) => m.PROJECTS_ROUTES),
      },
      {
        path: 'services',
        loadChildren: () => import('./features/services/services.routes').then((m) => m.SERVICES_ROUTES),
      },
      { path: 'team', loadChildren: () => import('./features/team/team.routes').then((m) => m.TEAM_ROUTES) },
      {
        path: 'messages',
        loadChildren: () => import('./features/messages/messages.routes').then((m) => m.MESSAGES_ROUTES),
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
