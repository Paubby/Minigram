import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home'
import { CreatePost } from './pages/create-post/create-post';
import { Register } from './pages/register/register';

export const routes: Routes = [
    { path: '', loadComponent: () => Home },
    { path: 'login', loadComponent: () => Login },
    { path: 'register', loadComponent: () => Register },
    { path: 'create', loadComponent: () => CreatePost},
    
];
