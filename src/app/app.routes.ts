import { Routes } from '@angular/router';
import { Home } from './home/home'


export const routes: Routes = [
  { path: '', component: Home },
//  { path: 'customers', loadComponent: () => import('./customers/customers.component') },
//  { path: 'orders', loadComponent: () => import('./orders/orders.component') },
  // ... other routes
];