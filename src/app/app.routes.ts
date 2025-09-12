import { Routes } from '@angular/router';
import { Home } from './home/home'
import { CustomerOrdersComponent } from './customer-orders-component/customer-orders-component';
import { Orders } from './orders/orders';


export const routes: Routes = [
  { path: '', component: Home },
  { path: 'customers', loadComponent: () => import('./customers-component/customers-component') },
  { path: 'customers/edit/:id', loadComponent: () => import('./customer-form-component/customer-form-component').then(m => m.CustomerFormComponent)},
  { path: 'customers/:id/orders', component: CustomerOrdersComponent },
  { path: 'orders', loadComponent: () => import('./orders/orders').then(m => m.Orders)  }, // component: Orders },  // TODO: Replace with OrderFormComponent when implemented
  { path: 'orders/edit/:id', component: CustomerOrdersComponent },  // TODO: Replace with OrderFormComponent when implemented
  { path: 'orders/new?:id', component: CustomerOrdersComponent },  // TODO: Replace with OrderFormComponent when implemented
  //  { path: 'orders', loadComponent: () => import('./orders/orders.component') },
  // ... other routes
];