import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/presentation/home/home.component';
import { LayoutComponent } from './shared/menu/layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
      },
    ],
  },
];
