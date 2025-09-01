/**
 * Customer update payload (all fields optional except ID)
 */
export interface UpdateCustomerRequest {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
}