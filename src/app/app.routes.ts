import { Routes } from '@angular/router';
import { PrivacyComponent } from './pages/privacy/privacy.component';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
        title: 'CHANGAN CULIACÁN',
    },
    {
        path: 'modelos',
        component: HomeComponent,
        title: 'Modelos',
    },
    {
        path: 'nosotros',
        component: HomeComponent,
        title: 'Nosotros',
    },
    {
        path: 'post-venta',
        component: HomeComponent,
        title: 'Post venta',
    },
    {
        path: 'contacto',
        component: HomeComponent,
        title: 'Contacto',
    },
    {
        path: 'prueba',
        component: HomeComponent,
        title: 'Prueba de manejo',
    },
    {
        path: 'privacidad',
        loadComponent: () => import('./pages/privacy/privacy.component').then(m => m.PrivacyComponent),
        title: 'Aviso de privacidad',
    },
    {
        path: 'terminos',
        loadComponent: () => import('./pages/privacy/privacy.component').then(m => m.PrivacyComponent),
        title: 'Términos y Condiciones',
    },
    {
        path: '**',
        redirectTo: ''
    }
];
