import { Routes } from '@angular/router';
import { Home } from './home/home'


export const routes: Routes = [
  { path: '', component: Home },
  { path: 'customers', loadComponent: () => import('./customers-component/customers-component') },
  { path: 'customers/edit/:id', loadComponent: () => import('./customer-form-component/customer-form-component').then(m => m.CustomerFormComponent)}
  //  { path: 'orders', loadComponent: () => import('./orders/orders.component') },
  // ... other routes
];