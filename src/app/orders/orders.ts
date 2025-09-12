import { Component, computed, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OrderService } from '../services/order-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders',
  imports: [CommonModule, RouterLink],
  templateUrl: './orders.html',
  styleUrl: './orders.css'
})
export class Orders implements OnInit {
  protected readonly showDeleteModal = signal<boolean>(false);
  protected readonly orderToDelete = signal<Order | null>(null);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);

  // State signals
  protected readonly orders = signal<Order[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly error = signal<string | null>(null);

  constructor() {
    this.loadOrders
  }

  ngOnInit(): void {
    console.log('CustomersComponent start initialization');
    this.loadOrders();
  }

  protected async loadOrders(): Promise<void> {
    try {
      this.isLoading.set(true);
      this.error.set(null);

      const orders = await this.orderService.getOrders();
      this.orders.set(orders);
    } catch (err) {
      console.error('Failed to load orders:', err);
      this.error.set('Failed to load orders. Please try again.');
      this.orders.set([]);
    } finally {
      this.isLoading.set(false);
    }
  }

  protected formatPrice(value: number): string {
    return `$${value.toFixed(2)}`;
  }

  protected statusBadge = computed(() => {
    return (status: string): string => {
      switch (status) {
        case 'COMPLETED':
        case 'DELIVERED':
          return 'bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full';
        case 'PENDING':
          return 'bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded-full';
        case 'PROCESSING':
          return 'bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full';
        case 'SHIPPED':
          return 'bg-indigo-100 text-indigo-800 text-xs font-semibold px-2 py-1 rounded-full';
        default:
          return 'bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded-full';
      }
    };
  });

  /*
  private fetchOrders(): void {
    setTimeout(() => {
      const mockOrders: Order[] = [
        { id: 1, customerId: '4b064805-93c5-479c-a624-573d27790e8c', productName: 'Gaming Mouse', quantity: 2, price: 49.99, totalAmount: 99.98, orderDate: new Date('2024-03-10T10:00:00Z'), status: 'COMPLETED' },
        { id: 2, customerId: '8f7d9e1c-5a2d-4f3b-8c1a-2e9f4c7d5a6b', productName: 'Mechanical Keyboard', quantity: 1, price: 129.99, totalAmount: 129.99, orderDate: new Date('2024-03-11T12:30:00Z'), status: 'SHIPPED' },
        { id: 3, customerId: 'a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d', productName: 'LED Monitor 27"', quantity: 1, price: 299.00, totalAmount: 299.00, orderDate: new Date('2024-03-12T15:45:00Z'), status: 'PROCESSING' },
        { id: 4, customerId: 'd6e7f8a9-b0c1-2d3e-4f5a-6b7c8d9e0f1a', productName: 'Webcam', quantity: 3, price: 75.50, totalAmount: 226.50, orderDate: new Date('2024-03-13T09:15:00Z'), status: 'PENDING' },
        { id: 5, customerId: 'c9d8e7f6-a5b4-c3d2-e1f0-a9b8c7d6e5f4', productName: 'Headphones', quantity: 1, price: 99.99, totalAmount: 99.99, orderDate: new Date('2024-03-14T11:00:00Z'), status: 'DELIVERED' },
      ];
      this.orders.set(mockOrders);
      this.isLoading.set(false);
    }, 1000);


  }
*/
  protected onDeleteOrder(order: Order): void {
    this.orderToDelete.set(order);
    this.showDeleteModal.set(true);
  }

  protected confirmDelete(): void {
    const orderId = this.orderToDelete()?.id;
    if (orderId) {
      this.isLoading.set(true);
      setTimeout(() => {
        const updatedOrders = this.orders().filter(o => o.id !== orderId);
        this.orders.set(updatedOrders);
        this.isLoading.set(false);
        this.showDeleteModal.set(false);
        this.orderToDelete.set(null);
      }, 500);
    }
  }

  protected cancelDelete(): void {
    this.showDeleteModal.set(false);
    this.orderToDelete.set(null);
  }
}
