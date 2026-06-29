import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: ':documentId',
    loadComponent: () => import('./doc-viewer-shell.component').then((m) => m.DocViewerShellComponent),
  },
];
