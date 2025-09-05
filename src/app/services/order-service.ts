import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
   private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/v1/orders'; // Adjust base URL as needed

  /**
   * Get all orders
   */
  async getOrders(): Promise<Order[]> {
    try {
      return await firstValueFrom(
        this.http.get<Order[]>(this.apiUrl)
      );
    } catch (error) {
      this.handleError('Failed to fetch customers', error);
      throw error;
    }
  }

  async getOrdersByCustomerId(customerId: string): Promise<Order[]> {
    try {
      return await firstValueFrom(
        this.http.get<Order[]>(`${this.apiUrl}/customers/${customerId}/orders`)
      );
    } catch (error) {
      this.handleError(`Failed to fetch orders for customer ID: ${customerId}`, error);
      throw error;
    }
  }

  /**
   * Get a single order by ID
   */
  async getOrder(id: string): Promise<Order> {
    try {
      return await firstValueFrom(
        this.http.get<Order>(`${this.apiUrl}/${id}`)
      );
    } catch (error) {
      this.handleError(`Failed to fetch order with ID: ${id}`, error);
      throw error;
    }
  }

  /**
   * Create a new order
   */
  async createOrder(order: Omit<Order, 'id'>): Promise<Order> {
    try {
      return await firstValueFrom(
        this.http.post<Order>(this.apiUrl, order)
      );
    } catch (error) {
      this.handleError('Failed to create order', error);
      throw error;
    }
  }

  /**
   * Update an existing order
   */
  async updateOrder(id: string, order: Partial<Order>): Promise<Order> {
    try {
      return await firstValueFrom(
        this.http.put<Order>(`${this.apiUrl}/${id}`, order)
      );
    } catch (error) {
      this.handleError(`Failed to update order with ID: ${id}`, error);
      throw error;
    }
  }

  /**
   * Delete a order
   */
  async deleteOrder(id: string): Promise<void> {
    try {
      await firstValueFrom(
        this.http.delete<void>(`${this.apiUrl}/${id}`)
      );
    } catch (error) {
      this.handleError(`Failed to delete order with ID: ${id}`, error);
      throw error;
    }
  }

  /**
   * Search orders by name or email
   */
  async searchOrders(query: string): Promise<Order[]> {
    try {
      return await firstValueFrom(
        this.http.get<Order[]>(`${this.apiUrl}/search`, {
          params: { q: query }
        })
      );
    } catch (error) {
      this.handleError(`Failed to search orders with query: ${query}`, error);
      throw error;
    }
  }

  /**
   * Handle HTTP errors
   */
  private handleError(message: string, error: unknown): void {
    console.error(message, error);
    
    if (error instanceof HttpErrorResponse) {
      // Handle specific HTTP error status codes
      switch (error.status) {
        case 404:
          console.error('Resource not found');
          break;
        case 400:
          console.error('Bad request:', error.error);
          break;
        case 500:
          console.error('Server error:', error.error);
          break;
        default:
          console.error(`HTTP ${error.status}: ${error.message}`);
      }
    }
  }
}

