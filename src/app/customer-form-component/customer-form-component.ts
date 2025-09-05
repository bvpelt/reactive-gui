import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { CustomerService } from '../services/customer-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-customer-form-component',
  imports: [ReactiveFormsModule],
  templateUrl: './customer-form-component.html',
  styleUrl: './customer-form-component.css'
})
export class CustomerFormComponent implements OnInit {
  // Services
  private fb = inject(FormBuilder);
  private customerService = inject(CustomerService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // State signals
  protected readonly isLoading = signal(false);
  protected readonly isSubmitting = signal(false);
  protected readonly globalError = signal<string | null>(null);
  protected readonly successMessage = signal<string | null>(null);
  protected readonly validationErrors = signal<ValidationErrors>({});
  private readonly customerId = signal<string | null>(null);

  // Computed signals
  protected readonly isEditMode = computed(() => !!this.customerId());

  // Reactive form
  protected customerForm: FormGroup;

  constructor() {
    this.customerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
      phone: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(20)]],
      address: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(200)]]
    });
  }

  ngOnInit(): void {
    // Check if this is edit mode
    const id = this.route.snapshot.paramMap.get('id');
    console.log('CustomerFormComponent initialized with id:', id);
    if (id) {
      this.customerId.set(id);
      this.loadCustomer(id);
    }
  }

  private async loadCustomer(id: string): Promise<void> {
    console.log('Loading customer with id:', id);
    try {
      this.isLoading.set(true);
      this.globalError.set(null);

      const customer = await this.customerService.getCustomer(id);
      
      // Populate form with customer data
      this.customerForm.patchValue({
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address
      });
    } catch (error) {
      console.error('Failed to load customer:', error);
      this.globalError.set('Failed to load customer data. Please try again.');
    } finally {
      this.isLoading.set(false);
    }
  }

  protected async onSubmit(): Promise<void> {
    if (this.customerForm.invalid) {
      this.markAllFieldsAsTouched();
      return;
    }

    try {
      this.isSubmitting.set(true);
      this.globalError.set(null);
      this.successMessage.set(null);
      this.validationErrors.set({});

      const formData = this.customerForm.value;

      if (this.isEditMode()) {
        await this.customerService.updateCustomer(this.customerId()!, formData);
        this.successMessage.set('Customer updated successfully!');
      } else {
        await this.customerService.createCustomer(formData);
        this.successMessage.set('Customer created successfully!');
        
        // Reset form for adding another customer
        this.customerForm.reset();
        this.markAllFieldsAsUntouched();
      }

      // Navigate back after a short delay to show success message
      setTimeout(() => {
        this.navigateToCustomers();
      }, 1500);

    } catch (error: any) {
      console.error('Failed to save customer:', error);
      
      if (error?.error?.validationErrors) {
        this.validationErrors.set(error.error.validationErrors);
      } else {
        this.globalError.set('Failed to save customer. Please try again.');
      }
    } finally {
      this.isSubmitting.set(false);
    }
  }

  protected onCancel(): void {
    if (this.customerForm.dirty) {
      const confirmed = window.confirm('You have unsaved changes. Are you sure you want to cancel?');
      if (!confirmed) return;
    }
    this.navigateToCustomers();
  }

  protected navigateToCustomers(): void {
    this.router.navigate(['/customers']);
  }

  protected viewCustomerOrders(): void {
    if (this.customerId()) {
      this.router.navigate(['/customers', this.customerId(), 'orders']);
    }
  }

  protected addOrderForCustomer(): void {
    if (this.customerId()) {
      this.router.navigate(['/orders/new'], {
        queryParams: { customerId: this.customerId() }
      });
    }
  }

  protected async deleteCustomer(): Promise<void> {
    if (!this.customerId()) return;

    const customerName = this.customerForm.get('name')?.value || 'this customer';
    const confirmed = window.confirm(
      `Are you sure you want to delete ${customerName}? This action cannot be undone and will also delete all associated orders.`
    );

    if (!confirmed) return;

    try {
      this.isSubmitting.set(true);
      await this.customerService.deleteCustomer(this.customerId()!);
      this.router.navigate(['/customers']);
    } catch (error) {
      console.error('Failed to delete customer:', error);
      this.globalError.set('Failed to delete customer. Please try again.');
    } finally {
      this.isSubmitting.set(false);
    }
  }

  // Form validation helpers
  protected isFieldInvalid(fieldName: string): boolean {
    const field = this.customerForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  protected isFieldValid(fieldName: string): boolean {
    const field = this.customerForm.get(fieldName);
    return !!(field && field.valid && (field.dirty || field.touched));
  }

  protected getFieldErrors(fieldName: string): string[] {
    const field = this.customerForm.get(fieldName);
    const errors: string[] = [];

    if (field?.errors && (field.dirty || field.touched)) {
      if (field.errors['required']) {
        errors.push(`${this.getFieldDisplayName(fieldName)} is required.`);
      }
      if (field.errors['email']) {
        errors.push('Please enter a valid email address.');
      }
      if (field.errors['minlength']) {
        const minLength = field.errors['minlength'].requiredLength;
        errors.push(`${this.getFieldDisplayName(fieldName)} must be at least ${minLength} characters.`);
      }
      if (field.errors['maxlength']) {
        const maxLength = field.errors['maxlength'].requiredLength;
        errors.push(`${this.getFieldDisplayName(fieldName)} cannot exceed ${maxLength} characters.`);
      }
    }

    // Add server-side validation errors
    const serverErrors = this.validationErrors()[fieldName];
    if (serverErrors) {
      errors.push(...serverErrors);
    }

    return errors;
  }

  private getFieldDisplayName(fieldName: string): string {
    const displayNames: { [key: string]: string } = {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      address: 'Address'
    };
    return displayNames[fieldName] || fieldName;
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.customerForm.controls).forEach(key => {
      this.customerForm.get(key)?.markAsTouched();
    });
  }

  private markAllFieldsAsUntouched(): void {
    Object.keys(this.customerForm.controls).forEach(key => {
      this.customerForm.get(key)?.markAsUntouched();
    });
  }
}
