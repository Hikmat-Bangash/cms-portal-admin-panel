import { Routes } from '@angular/router';

export const MESSAGES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./message-list/message-list.component').then((m) => m.MessageListComponent),
  },
];
