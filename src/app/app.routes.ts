import { Routes } from '@angular/router';
import { LoginPage } from './login/login.page';
import { RegisterPage } from './register/register.page';
import { MainLayoutPage } from './main-layout/main-layout.page';
import { HomePage } from './home/home.page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginPage,
  },
  {
    path: 'register',
    component: RegisterPage,
  },
  {
    path: '',
    component: MainLayoutPage,
    children: [
      {
        path: 'home',
        component: HomePage,
      },
      {
        path: 'products',
        loadComponent: () => import('./products/products.page').then(m => m.ProductsPage)
      },
      {
        path: 'product-form',
        loadComponent: () => import('./product-form/product-form.page').then(m => m.ProductFormPage)
      },
      {
        path: 'product-form/:id',
        loadComponent: () => import('./product-form/product-form.page').then(m => m.ProductFormPage)
      },
      {
        path: 'product-form/:id/:mode',
        loadComponent: () => import('./product-form/product-form.page').then(m => m.ProductFormPage)
      },
      // RUTAS DE CLIENTES
      {
        path: 'customers',
        loadComponent: () => import('./customers/customers.page').then(m => m.CustomersPage)
      },
      {
        path: 'customer-form',
        loadComponent: () => import('./customer-form/customer-form.page').then(m => m.CustomerFormPage)
      },
      {
        path: 'customer-form/:id',
        loadComponent: () => import('./customer-form/customer-form.page').then(m => m.CustomerFormPage)
      },
      {
        path: 'customer-form/:id/:mode',
        loadComponent: () => import('./customer-form/customer-form.page').then(m => m.CustomerFormPage)
      },
    ]
  },
];