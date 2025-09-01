interface Order {
  id: number;
  productName: string;
  quantity: number;
  price: number;
  totalAmount: number;
  orderDate: string;
  status: 'COMPLETED' | 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | string;
}