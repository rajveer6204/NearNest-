export type UserRole = 'CUSTOMER' | 'SELLER' | 'ADMIN';

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  role: UserRole;
  createdAt: number;
}

export interface SellerProfile {
  uid: string;
  ownerName: string;
  email: string;
  phone: string;
  shopName: string;
  shopCategory: string;
  shopAddress: string;
  approvalStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  sellerApprovalId?: string;
  createdAt: number;
}

export interface Shop {
  shopId: string;
  ownerUid: string;
  shopName: string;
  category: string;
  description: string;
  address: string;
  latitude: number;
  longitude: number;
  isOpen: boolean;
  approvalStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  rating?: number;
  image?: string;
}

export interface Product {
  productId: string;
  shopId: string;
  name: string;
  category: string;
  description: string;
  price: number;
  unit: string;
  stockQuantity: number;
  imageUrl?: string | null;
  isAvailable: boolean;
  shopName?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage?: string;
  quantity: number;
  unit: string;
  priceAtOrder: number;
  itemSubtotal: number;
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PREPARING' | 'READY' | 'DELIVERED' | 'CANCELLED';

export interface Order {
  orderId: string;
  customerUid: string;
  customerName: string;
  customerPhone: string;
  shopId: string;
  shopName: string;
  sellerUid: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  deliveryAddress: string;
  paymentMethod: string; // 'Cash on Delivery (COD)' | 'UPI (GPay/PhonePe)'
  paymentStatus: 'PENDING' | 'COMPLETED' | 'FAILED';
  orderStatus: OrderStatus;
  createdAt: number;
  updatedAt: number;
}

export interface SellerApplication {
  id: string;
  applicantName: string;
  shopName: string;
  category: string;
  phone: string;
  email: string;
  address: string;
  description: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  applicationDate?: string;
  approvalId?: string;
  rejectionReason?: string;
  createdAt?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description?: string;
}
