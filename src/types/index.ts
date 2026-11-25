export type CategorySlug =
  | 'all'
  | 'kurtas-kurtis'
  | 'ethnic-sets'
  | 'co-ord-sets'
  | 'dresses';

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  sku: string;
  category: CategorySlug;
  categoryLabel: string;
  subCategory: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  fabric: string;
  fit: string;
  occasion: 'Festive Wear' | 'Daily Wear' | 'Work Wear' | 'Small Gathering';
  care: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  images: string[];
  colors: ProductColor[];
  sizes: ProductSize[];
  inStockSizes: ProductSize[];
  description: string;
  details: string[];
}

export interface CartItem {
  id: string;
  product: Product;
  size: ProductSize;
  color: string;
  quantity: number;
}

export type Currency = 'INR' | 'USD' | 'GBP' | 'EUR' | 'AED';

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  memberSince: string;
}

export interface OrderLineItem {
  productId: string;
  name: string;
  sku: string;
  size: ProductSize;
  color: string;
  quantity: number;
  price: number;
  originalPrice?: number;
  image: string;
}

export interface CustomerOrder {
  id: string;
  date: string;
  itemsCount: number;
  totalAmount: number;
  status: 'In Transit' | 'Delivered' | 'Sitapura Loom Dispatch' | 'Confirmed';
  productName: string;
  productImage: string;
  size: ProductSize;
  awb: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  shippingAddress?: string;
  cityStatePin?: string;
  paymentMethod?:
    | 'Prepaid UPI'
    | 'Credit / Debit Card'
    | 'Net Banking'
    | 'Cash on Delivery (COD)';
  paymentStatus?: 'Paid' | 'Payable on Delivery (COD)';
  subtotal?: number;
  discountAmount?: number;
  couponCode?: string;
  shippingFee?: number;
  items?: OrderLineItem[];
  sku?: string;
}

export type AdminRole =
  | 'super_admin'
  | 'catalog_manager'
  | 'order_manager'
  | 'marketing_manager';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  avatar?: string;
  isOwner?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: 'active' | 'invited' | 'suspended';
  requireApproval: boolean;
  invitedAt: string;
  invitedBy: string;
  lastActive?: string;
}

export interface ChangeRequest {
  id: string;
  submittedBy: {
    email: string;
    name: string;
    role: AdminRole;
  };
  targetType:
    | 'product_edit'
    | 'product_create'
    | 'product_delete'
    | 'banner_edit'
    | 'coupon_create'
    | 'announcement_edit';
  targetId?: string;
  targetTitle: string;
  summary: string;
  proposedData: any;
  previousData?: any;
  timestamp: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
}

export interface B2BInquiryItem {
  id: string;
  date: string;
  companyName: string;
  countryCity: string;
  email: string;
  phone: string;
  businessType: string;
  moq: string;
  categories: string[];
  customBranding: string;
  monthlyCapacity: string;
  websiteOrLicense?: string;
  notes?: string;
  status: 'new' | 'contacted' | 'samples_sent' | 'contract_pending' | 'closed';
}

export interface PromoCoupon {
  code: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  minOrderValue: number;
  isActive: boolean;
  usageCount: number;
  description: string;
}

export interface HeroSlideData {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  link: string;
}

export interface SiteSettingsData {
  storeName: string;
  legalEntity: string;
  gstin: string;
  atelierAddress: string;
  phone: string;
  email: string;
  whatsapp: string;
  operatingHours: string;
  freeShippingAbove: number;
}
