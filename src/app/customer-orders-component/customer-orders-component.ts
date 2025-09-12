import { Component, inject, OnInit, signal } from '@angular/core';
import { CustomerService } from '../services/customer-service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Customer } from '../model/customer';
import { OrderService } from '../services/order-service';
import { DecimalPipe } from '@angular/common';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customer-orders-component',
  imports: [ CommonModule, RouterModule, DecimalPipe],
  templateUrl: './customer-orders-component.html',
  styleUrl: './customer-orders-component.css'
})
export class CustomerOrdersComponent implements OnInit {
  // Services
  private customerService = inject(CustomerService);
  private orderService = inject(OrderService);
  private router = inject(Router);
//  private routerLink = inject(RouterLink);
  private route = inject(ActivatedRoute);

  // State signals
  protected readonly isLoading = signal(true);
  protected readonly customer = signal<Customer | null>(null);
  protected readonly orders = signal<Order[]>([]);

  ngOnInit(): void {
    const customerId = this.route.snapshot.paramMap.get('id');
    if (customerId) {
      this.loadCustomerOrders(customerId);
    } else {
      this.isLoading.set(false);
      // Handle the case where no customer ID is provided, e.g., navigate to a 404 page
    }
  }

  private async loadCustomerOrders(id: string): Promise<void> {
    this.isLoading.set(true);
    try {
      const [customerData, ordersData] = await Promise.all([
        this.customerService.getCustomer(id),
        this.orderService.getOrdersByCustomerId(id),
      ]);
      this.customer.set(customerData);
      this.orders.set(ordersData);
    } catch (error) {
      console.error('Failed to load customer orders:', error);
      // Implement robust error handling, e.g., show an error message
    } finally {
      this.isLoading.set(false);
    }
  }

  protected async deleteOrder(orderId: string, productName: string): Promise<void> {
    const confirmed = window.confirm(`Are you sure you want to delete the order for "${productName}"? This action cannot be undone.`);
    if (confirmed) {
      try {
        await this.orderService.deleteOrder(orderId);
        // Optimistically remove the order from the list
        this.orders.update(currentOrders => currentOrders.filter(o => o.id.toString() !== orderId));
      } catch (error) {
        console.error('Failed to delete order:', error);
        // Show an error message to the user
      }
    }
  }

  // Method to determine dynamic class based on status
  protected getStatusClass(status: string): string {
    switch (status) {
      case 'COMPLETED':
      case 'DELIVERED':
        return 'bg-success';
      case 'PENDING':
        return 'bg-warning text-dark';
      case 'PROCESSING':
        return 'bg-info';
      case 'SHIPPED':
        return 'bg-primary';
      default:
        return 'bg-danger';
    }
  }
}