import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./pages/counter/counter.component')},
    { path: 'posts', loadComponent: () => import('./pages/posts-list/posts-list.component') },
    { path: 'createPost', loadComponent: () => import('./pages/post-form/post-form.component') },
    { path: 'employees', loadComponent: () => import('./pages/users-list/users-list.component') },
    {
        path: '**',
        redirectTo: ''
    }
];
