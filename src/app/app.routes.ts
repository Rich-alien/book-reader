import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: 'document',
    loadChildren: () => import('./shell/doc-viewer-shell/doc-viewer.routes').then((m) => m.routes),
  },
];
