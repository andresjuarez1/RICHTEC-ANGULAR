import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/presentation/home/home.component';
import { LayoutComponent } from './shared/menu/layout/layout.component';
import { AboutUsComponent } from './features/about-us/presentation/about-us/about-us.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
      },
      {
        path: 'about-us',
        component: AboutUsComponent,
      },
      {
        path: 'servicios',
        loadComponent: () =>
          import('./features/services/presentation/services/services.component').then(
            (c) => c.ServicesComponent
          ),
      },
      {
        path: 'proyectos',
        loadComponent: () =>
          import('./features/projects/presentation/projects/projects.component').then(
            (c) => c.ProjectsComponent
          ),
      },
      {
        path: 'contacto',
        loadComponent: () =>
          import('./features/contact/presentation/contact/contact.component').then(
            (c) => c.ContactComponent
          ),
      },
    ],
  },
];
