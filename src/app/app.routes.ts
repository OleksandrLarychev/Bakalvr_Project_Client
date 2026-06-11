import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        title: 'Polygraphy Shop — Каталог поліграфії',
        loadComponent: () => import('./pages/catalog/catalog').then((m) => m.Catalog),
    },
    {
        path: 'cart',
        title: 'Кошик — Polygraphy Shop',
        loadComponent: () => import('./pages/cart/cart').then((m) => m.Cart),
    },
    {
        path: 'admin',
        title: 'Кабінет — Polygraphy Shop',
        loadComponent: () => import('./pages/admin/admin').then((m) => m.Admin),
    },
    {
        path: 'contacts',
        title: 'Контакти — Polygraphy Shop',
        loadComponent: () => import('./pages/contacts/contacts').then((m) => m.Contacts),
    },
    { path: '**', redirectTo: '' },
];
