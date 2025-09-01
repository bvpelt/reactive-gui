import { Customer } from "./customer";

/**
 * Customer validation errors
 */
export interface CustomerValidationError {
  field: keyof Customer;
  message: string;
}