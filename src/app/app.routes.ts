import { Routes } from '@angular/router';
import { authGuardChild } from './auth.guard';

export const routes: Routes = [
  // Default → redirect to login
  { path: '', pathMatch: 'full', redirectTo: '/user/login' },

  // User Routes
  {
    path: 'user',
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'login' },
      {
        path: 'register',
        loadComponent: () =>
          import('./user/registration/registration.component').then(
            (m) => m.RegistrationComponent
          ),
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./user/login/login.component').then((m) => m.LoginComponent),
      },

      // Protected Routes
      {
        path: 'invoices',
        canActivateChild: [authGuardChild],
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./invoices/invoices.component').then(
                (m) => m.InvoicesComponent
              ),
          },
          {
            path: 'createinvoice',
            loadComponent: () =>
              import('./invoices/createinvoice/createinvoice.component').then(
                (m) => m.CreateinvoiceComponent
              ),
          },
          {
            path: 'updateinvoice/:id',
            loadComponent: () =>
              import('./invoices/updateinvoice/updateinvoice.component').then(
                (m) => m.UpdateinvoiceComponent
              ),
          },
          {
            path: 'deleteinvoice/:id',
            loadComponent: () =>
              import('./invoices/deleteinvoice/deleteinvoice.component').then(
                (m) => m.DeleteinvoiceComponent
              ),
          },
        ],
      },
      {
        path: 'customers',
        canActivateChild: [authGuardChild],
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./customers/customers.component').then(
                (m) => m.CustomersComponent
              ),
          },
          {
            path: 'createcustomer',
            loadComponent: () =>
              import(
                './customers/createcustomer/createcustomer.component'
              ).then((m) => m.CreatecustomerComponent),
          },
          {
            path: 'updatecustomer/:id',
            loadComponent: () =>
              import(
                './customers/updatecustomer/updatecustomer.component'
              ).then((m) => m.UpdatecustomerComponent),
          },
          {
            path: 'deletecustomer/:id',
            loadComponent: () =>
              import(
                './customers/deletecustomer/deletecustomer.component'
              ).then((m) => m.DeletecustomerComponent),
          },
        ],
      },
    ],
  },
];
