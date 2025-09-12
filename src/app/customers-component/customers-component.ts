import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../model/customer';
import { CustomerService } from '../services/customer-service';

@Component({
  selector: 'app-customers-component',
  imports: [],
  templateUrl: './customers-component.html',
  styleUrl: './customers-component.css'
})
export default class CustomersComponent implements OnInit {
  // Services
  private customerService = inject(CustomerService);
  private router = inject(Router);

  // State signals
  protected readonly customers = signal<Customer[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly error = signal<string | null>(null);

  // Computed signals
  protected readonly hasCustomers = computed(() => this.customers().length > 0);

  ngOnInit(): void {
    console.log('CustomersComponent start initialization');
    this.loadCustomers();
  }

  protected async loadCustomers(): Promise<void> {
    try {
      this.isLoading.set(true);
      this.error.set(null);
      
      const customers = await this.customerService.getCustomers();
      this.customers.set(customers);
    } catch (err) {
      console.error('Failed to load customers:', err);
      this.error.set('Failed to load customers. Please try again.');
      this.customers.set([]);
    } finally {
      this.isLoading.set(false);
    }
  }

  protected navigateToAddCustomer(): void {
    this.router.navigate(['/customers/new']);
  }

  protected editCustomer(customerId: string): void {
    console.log('Navigating to edit customer with ID:', customerId, ' /customers/edit/', customerId);
    this.router.navigate(['/customers/edit', customerId]);
  }

  protected viewCustomerOrders(customerId: string): void {
    this.router.navigate(['/customers', customerId, 'orders']);
  }

  protected addOrderForCustomer(customerId: string): void {
    this.router.navigate(['/orders/new'], { 
      queryParams: { customerId } 
    });
  }

  protected async deleteCustomer(customerId: string, customerName: string): Promise<void> {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${customerName} and all their orders? This action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    try {
      this.isLoading.set(true);
      await this.customerService.deleteCustomer(customerId);
      
      // Remove the deleted customer from the local state
      this.customers.update(customers => 
        customers.filter(customer => customer.id !== customerId)
      );
      
      // Show success message (you might want to use a toast service instead)
      alert(`${customerName} has been successfully deleted.`);
    } catch (err) {
      console.error('Failed to delete customer:', err);
      alert('Failed to delete customer. Please try again.');
    } finally {
      this.isLoading.set(false);
    }
  }
}

