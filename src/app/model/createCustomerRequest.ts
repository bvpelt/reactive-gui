/**
 * Customer creation payload (without ID)
 */
export interface CreateCustomerRequest {
  name: string;
  email: string;
  phone: string;
  address: string;
}