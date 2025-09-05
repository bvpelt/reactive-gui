import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Customer } from '../model/customer';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/v1/customers'; // Adjust base URL as needed

  /**
   * Get all customers
   */
  async getCustomers(): Promise<Customer[]> {
    try {
      return await firstValueFrom(
        this.http.get<Customer[]>(this.apiUrl)
      );
    } catch (error) {
      this.handleError('Failed to fetch customers', error);
      throw error;
    }
  }

  /**
   * Get a single customer by ID
   */
  async getCustomer(id: string): Promise<Customer> {
    console.log('Fetching customer with ID:', id);
    try {
      return await firstValueFrom(
        this.http.get<Customer>(`${this.apiUrl}/${id}`)
      );
    } catch (error) {
      console.error('Error fetching customer:', error);
      this.handleError(`Failed to fetch customer with ID: ${id}`, error);
      throw error;
    }
  }

  /**
   * Create a new customer
   */
  async createCustomer(customer: Omit<Customer, 'id'>): Promise<Customer> {
    try {
      return await firstValueFrom(
        this.http.post<Customer>(this.apiUrl, customer)
      );
    } catch (error) {
      this.handleError('Failed to create customer', error);
      throw error;
    }
  }

  /**
   * Update an existing customer
   */
  async updateCustomer(id: string, customer: Partial<Customer>): Promise<Customer> {
    try {
      return await firstValueFrom(
        this.http.put<Customer>(`${this.apiUrl}/${id}`, customer)
      );
    } catch (error) {
      this.handleError(`Failed to update customer with ID: ${id}`, error);
      throw error;
    }
  }

  /**
   * Delete a customer
   */
  async deleteCustomer(id: string): Promise<void> {
    try {
      await firstValueFrom(
        this.http.delete<void>(`${this.apiUrl}/${id}`)
      );
    } catch (error) {
      this.handleError(`Failed to delete customer with ID: ${id}`, error);
      throw error;
    }
  }

  /**
   * Search customers by name or email
   */
  async searchCustomers(query: string): Promise<Customer[]> {
    try {
      return await firstValueFrom(
        this.http.get<Customer[]>(`${this.apiUrl}/search`, {
          params: { q: query }
        })
      );
    } catch (error) {
      this.handleError(`Failed to search customers with query: ${query}`, error);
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
