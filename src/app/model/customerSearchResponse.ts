import { Customer } from "./customer";

/**
 * Customer search response
 */
export interface CustomerSearchResponse {
  customers: Customer[];
  total: number;
  page: number;
  pageSize: number;
}