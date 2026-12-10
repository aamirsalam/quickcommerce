import type { GstRate } from '@/lib/format';

export type SellerStatus = 'pending' | 'approved' | 'rejected';
export type OrderStatus = 'placed' | 'shipped' | 'delivered' | 'cancelled';

export interface Category { id: string; slug: string; name: string }
export interface SellerCategory { id: string; name: string }

export interface Seller {
  id: string;
  name: string;
  businessName: string;
  sellerCategoryId: string;
  gstin: string;
  phone: string;
  status: SellerStatus;
  rejectionReason?: string;
  appliedAt: string;
}

export interface ProductImage { src: string; alt: string }

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  categoryId: string;
  sellerId: string;
  /** GST-inclusive price in paise. */
  pricePaise: number;
  gstRate: GstRate;
  hsn: string;
  images: ProductImage[];
  stock: number;
  hidden: boolean;
}

export interface OrderItem { productId: string; qty: number; unitPricePaise: number }

export interface Order {
  id: string;
  sellerId: string;
  items: OrderItem[];
  status: OrderStatus;
  placedAt: string;
  customerName: string;
  pincode: string;
}

export type SellerApplicationInput = Pick<Seller, 'name' | 'businessName' | 'sellerCategoryId' | 'gstin' | 'phone'>;
export type ProductInput = Pick<Product, 'title' | 'description' | 'categoryId' | 'pricePaise' | 'gstRate' | 'hsn' | 'images' | 'stock'>;

export type CommerceErrorCode = 'not_found' | 'forbidden' | 'invalid' | 'conflict';

export class CommerceError extends Error {
  constructor(public code: CommerceErrorCode, message: string, public field?: string, public fieldErrors?: Record<string, string>) {
    super(message);
    this.name = 'CommerceError';
  }
}
