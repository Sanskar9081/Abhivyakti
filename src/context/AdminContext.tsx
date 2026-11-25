'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  AdminUser,
  AdminRole,
  TeamMember,
  ChangeRequest,
  B2BInquiryItem,
  PromoCoupon,
  HeroSlideData,
  SiteSettingsData,
  CustomerOrder,
} from '@/types';
import { PRODUCTS, HERO_BANNERS } from '@/data/mockData';

interface AdminContextType {
  // Authentication & RBAC
  adminUser: AdminUser | null;
  adminLogin: (email: string, pin?: string) => { success: boolean; message: string };
  adminLogout: () => void;
  switchAdminSimulator: (email: string) => void;
  teamMembers: TeamMember[];
  inviteTeamMember: (
    name: string,
    email: string,
    role: AdminRole,
    requireApproval: boolean
  ) => { success: boolean; message: string; inviteLink: string };
  updateTeamMember: (id: string, updates: Partial<TeamMember>) => void;
  removeTeamMember: (id: string) => void;
  toggleMemberApproval: (id: string) => void;

  // Approval Workflow
  changeRequests: ChangeRequest[];
  pendingRequestsCount: number;
  approveChangeRequest: (id: string) => void;
  rejectChangeRequest: (id: string, reason?: string) => void;

  // Live Editable Content
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => { queued: boolean; message: string };
  updateProduct: (id: string, updates: Partial<Product>) => { queued: boolean; message: string };
  deleteProduct: (id: string) => { queued: boolean; message: string };

  // Orders & Fulfillment
  orders: CustomerOrder[];
  addOrder: (order: CustomerOrder) => void;
  updateOrderStatus: (
    orderId: string,
    status: CustomerOrder['status'],
    awb?: string
  ) => void;

  // B2B Wholesale Inquiries
  b2bInquiries: B2BInquiryItem[];
  addB2BInquiry: (
    inquiry: Omit<B2BInquiryItem, 'id' | 'date' | 'status'>
  ) => void;
  updateB2BStatus: (id: string, status: B2BInquiryItem['status']) => void;

  // Banners, Announcements, Coupons, Settings
  announcements: string[];
  updateAnnouncements: (list: string[]) => { queued: boolean; message: string };
  heroBanners: HeroSlideData[];
  updateHeroBanner: (
    id: string,
    updates: Partial<HeroSlideData>
  ) => { queued: boolean; message: string };
  coupons: PromoCoupon[];
  addCoupon: (coupon: PromoCoupon) => { queued: boolean; message: string };
  toggleCoupon: (code: string) => void;
  siteSettings: SiteSettingsData;
  updateSiteSettings: (updates: Partial<SiteSettingsData>) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// Initial Whitelist
const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Sanjay Udaiwal',
    email: 'sanjay.udaiwal@gmail.com',
    role: 'super_admin',
    status: 'active',
    requireApproval: false,
    invitedAt: '15 January 2024',
    invitedBy: 'Founder / System',
    lastActive: 'Just now',
  },
  {
    id: 'team-2',
    name: 'Radhika Sharma',
    email: 'radhika.jaipur@abhivyakti.com',
    role: 'catalog_manager',
    status: 'active',
    requireApproval: true,
    invitedAt: '10 October 2026',
    invitedBy: 'sanjay.udaiwal@gmail.com',
    lastActive: '18 mins ago',
  },
  {
    id: 'team-3',
    name: 'Karan Udaiwal',
    email: 'karan.dispatch@abhivyakti.com',
    role: 'order_manager',
    status: 'active',
    requireApproval: false,
    invitedAt: '02 November 2026',
    invitedBy: 'sanjay.udaiwal@gmail.com',
    lastActive: '2 hours ago',
  },
  {
    id: 'team-4',
    name: 'Meera Sen',
    email: 'meera.marketing@abhivyakti.com',
    role: 'marketing_manager',
    status: 'invited',
    requireApproval: true,
    invitedAt: '20 November 2026',
    invitedBy: 'sanjay.udaiwal@gmail.com',
  },
];

// Initial Change Requests in Approval Queue
const INITIAL_CHANGE_REQUESTS: ChangeRequest[] = [
  {
    id: 'CR-101',
    submittedBy: {
      name: 'Radhika Sharma',
      email: 'radhika.jaipur@abhivyakti.com',
      role: 'catalog_manager',
    },
    targetType: 'product_edit',
    targetId: 'prod-1',
    targetTitle: 'Women Ivory & Azure Cutwork Lace Tiered Dress',
    summary: 'Adjust sale price from ₹1,499 to ₹1,299 for upcoming seasonal promotion.',
    proposedData: { price: 1299, discountPercent: 63 },
    previousData: { price: 1499, discountPercent: 57 },
    timestamp: 'Today at 02:45 PM',
    status: 'pending',
  },
  {
    id: 'CR-102',
    submittedBy: {
      name: 'Meera Sen',
      email: 'meera.marketing@abhivyakti.com',
      role: 'marketing_manager',
    },
    targetType: 'announcement_edit',
    targetTitle: 'Top Announcement Marquee Bar',
    summary: 'Add limited-time promotion: "USE CODE JAIPUR15 FOR EXTRA 15% OFF ON ANARKALI SUIT SETS"',
    proposedData: [
      'USE CODE JAIPUR15 FOR EXTRA 15% OFF ON ANARKALI SUIT SETS',
      'FREE SHIPPING ON ORDERS ABOVE ₹799 | EASY 7-DAY RETURNS & EXCHANGE',
      'DIRECT FROM JAIPUR SITAPURA FACTORY | 100% SKIN-FRIENDLY FABRICS',
    ],
    timestamp: 'Today at 11:15 AM',
    status: 'pending',
  },
];

// Initial B2B Inquiries
const INITIAL_B2B: B2BInquiryItem[] = [
  {
    id: 'B2B-892',
    date: '24 Nov 2026',
    companyName: 'Bohemian Soul Boutique LLC',
    countryCity: 'Austin, Texas, USA',
    email: 'sarah.boutique@bohosoul.com',
    phone: '+1 512 889 2314',
    businessType: 'Boutique Chain',
    moq: '300–500 pcs',
    categories: ['Kurtas & Tunics', 'Ethnic Sets with Dupatta'],
    customBranding: 'Yes (Custom Labels & Private Tagging)',
    monthlyCapacity: '$8,500 USD',
    notes: 'Looking for 100% pure mulmul cotton tiered dresses with natural Sanganeri block prints for spring boutique drop.',
    status: 'new',
  },
  {
    id: 'B2B-871',
    date: '21 Nov 2026',
    companyName: 'Zari Couture UK Ltd',
    countryCity: 'London, United Kingdom',
    email: 'procurement@zaricouture.co.uk',
    phone: '+44 20 7946 0912',
    businessType: 'Importer & Wholesaler',
    moq: '500+ pcs',
    categories: ['Festive Co-ord Sets', 'Custom Orders (Private Labeling)'],
    customBranding: 'Yes (Private Labeling)',
    monthlyCapacity: '1,200 units',
    notes: 'Need air-cargo export clearance via Jaipur airport directly to Heathrow.',
    status: 'contacted',
  },
  {
    id: 'B2B-840',
    date: '16 Nov 2026',
    companyName: 'Al-Noor Ethnic Trading LLC',
    countryCity: 'Dubai, UAE',
    email: 'tariq@alnoortrading.ae',
    phone: '+971 4 391 2000',
    businessType: 'Distributor',
    moq: '500+ pcs',
    categories: ['Kurtas & Tunics', 'Bohemian & Ethnic Dresses'],
    customBranding: 'No (Abhivyakti Stock)',
    monthlyCapacity: '$15,000 USD',
    notes: 'Reordering repeat collection for festive wedding season.',
    status: 'samples_sent',
  },
];

// Initial Customer Orders
const INITIAL_ORDERS: CustomerOrder[] = [
  {
    id: 'ABH-10492',
    date: '23 November 2026',
    itemsCount: 1,
    totalAmount: 1499,
    status: 'In Transit',
    productName: 'Women Ivory & Azure Cutwork Lace Tiered Dress',
    productImage: '/brand_assets/catalog_02.jpg',
    size: 'M',
    awb: 'DEL-JPR-9281749',
    customerName: 'Pooja Kashyap',
    customerPhone: '+91 98290 84712',
    shippingAddress: 'House 42, Civil Lines, Near Raj Mandir',
    cityStatePin: 'Jaipur, Rajasthan - 302006',
    paymentMethod: 'Prepaid UPI',
    sku: 'ABH-DRS-01',
  },
  {
    id: 'ABH-10381',
    date: '14 November 2026',
    itemsCount: 1,
    totalAmount: 899,
    status: 'Delivered',
    productName: 'Rani Pink Embroidered Boho Tunic Dress',
    productImage: '/brand_assets/catalog_01.jpg',
    size: 'L',
    awb: 'BLU-JPR-4198270',
    customerName: 'Meenakshi Iyer',
    customerPhone: '+91 94140 33819',
    shippingAddress: 'Flat 304, Green Glen Layout, Bellandur',
    cityStatePin: 'Bengaluru, Karnataka - 560103',
    paymentMethod: 'Cash on Delivery (COD)',
    sku: 'ABH-KRT-01',
  },
  {
    id: 'ABH-10255',
    date: '28 October 2026',
    itemsCount: 1,
    totalAmount: 1399,
    status: 'Delivered',
    productName: 'Indigo Dabu Print Pleated Shirt Dress',
    productImage: '/brand_assets/catalog_07.jpg',
    size: 'M',
    awb: 'DEL-JPR-7182934',
    customerName: 'Ananya Deshmukh',
    customerPhone: '+91 98201 44921',
    shippingAddress: 'Plot 18, Prabhat Colony, Santacruz East',
    cityStatePin: 'Mumbai, Maharashtra - 400055',
    paymentMethod: 'Prepaid UPI',
    sku: 'ABH-COD-01',
  },
  {
    id: 'ABH-10118',
    date: '24 November 2026',
    itemsCount: 2,
    totalAmount: 3198,
    status: 'Sitapura Loom Dispatch',
    productName: 'Sanganeri Sunny Yellow Flared Tiered Dress + Dupatta Set',
    productImage: '/brand_assets/catalog_03.jpg',
    size: 'XL',
    awb: 'Awaiting Pickup',
    customerName: 'Kavita Verma',
    customerPhone: '+91 99100 81273',
    shippingAddress: 'Tower B-1402, ATS Greens, Sector 50',
    cityStatePin: 'Noida, Uttar Pradesh - 201301',
    paymentMethod: 'Prepaid UPI',
    sku: 'ABH-SET-01',
  },
];

// Initial Coupons
const INITIAL_COUPONS: PromoCoupon[] = [
  {
    code: 'PADHARO',
    discountType: 'flat',
    discountValue: 200,
    minOrderValue: 799,
    isActive: true,
    usageCount: 142,
    description: 'Welcome discount for first-time Jaipur shoppers',
  },
  {
    code: 'JAIPUR15',
    discountType: 'percentage',
    discountValue: 15,
    minOrderValue: 1499,
    isActive: true,
    usageCount: 88,
    description: '15% off on pure mulmul and festive co-ords',
  },
  {
    code: 'EXPORTBULK',
    discountType: 'percentage',
    discountValue: 20,
    minOrderValue: 4999,
    isActive: true,
    usageCount: 19,
    description: 'Special concession for sample orders above ₹4,999',
  },
];

const INITIAL_ANNOUNCEMENTS = [
  'FREE SHIPPING ON ORDERS ABOVE ₹799 | EASY 7-DAY RETURNS & EXCHANGE',
  'DIRECT FROM JAIPUR SITAPURA FACTORY | 100% SKIN-FRIENDLY FABRICS',
  'USE CODE PADHARO FOR FLAT ₹200 OFF ON FIRST ORDER',
];

const INITIAL_SETTINGS: SiteSettingsData = {
  storeName: 'Abhivyakti India',
  legalEntity: 'Abhivyakti Garment Manufacturing & Exports Private Limited',
  gstin: '08AABCA1234F1Z5',
  atelierAddress: 'H-1/901, RIICO Industrial Area Sitapura, Jaipur 302022, Rajasthan, India',
  phone: '+91-9462593057',
  email: 'sanjay.udaiwal@gmail.com',
  whatsapp: '+919462593057',
  operatingHours: 'Monday – Saturday: 9:30 AM – 6:30 PM (GMT +5:30)',
  freeShippingAbove: 799,
};

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Current Admin User & Whitelist
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(INITIAL_TEAM);

  // 2. Approval Queue
  const [changeRequests, setChangeRequests] =
    useState<ChangeRequest[]>(INITIAL_CHANGE_REQUESTS);

  // 3. Live Editable Storefront Content
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [orders, setOrders] = useState<CustomerOrder[]>(INITIAL_ORDERS);
  const [b2bInquiries, setB2BInquiries] = useState<B2BInquiryItem[]>(INITIAL_B2B);
  const [announcements, setAnnouncements] = useState<string[]>(INITIAL_ANNOUNCEMENTS);
  const [heroBanners, setHeroBanners] = useState<HeroSlideData[]>(HERO_BANNERS);
  const [coupons, setCoupons] = useState<PromoCoupon[]>(INITIAL_COUPONS);
  const [siteSettings, setSiteSettings] = useState<SiteSettingsData>(INITIAL_SETTINGS);

  // Load persisted admin state on mount
  useEffect(() => {
    try {
      const savedAdminUser = localStorage.getItem('abhivyakti_admin_session');
      if (savedAdminUser) setAdminUser(JSON.parse(savedAdminUser));

      const savedTeam = localStorage.getItem('abhivyakti_admin_team');
      if (savedTeam) setTeamMembers(JSON.parse(savedTeam));

      const savedCR = localStorage.getItem('abhivyakti_admin_cr');
      if (savedCR) setChangeRequests(JSON.parse(savedCR));

      const savedProducts = localStorage.getItem('abhivyakti_live_products');
      if (savedProducts) setProducts(JSON.parse(savedProducts));

      const savedOrders = localStorage.getItem('abhivyakti_admin_orders');
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      const savedB2B = localStorage.getItem('abhivyakti_admin_b2b');
      if (savedB2B) setB2BInquiries(JSON.parse(savedB2B));

      const savedAnnounce = localStorage.getItem('abhivyakti_admin_announcements');
      if (savedAnnounce) setAnnouncements(JSON.parse(savedAnnounce));

      const savedSettings = localStorage.getItem('abhivyakti_admin_settings');
      if (savedSettings) setSiteSettings(JSON.parse(savedSettings));

      const savedCoupons = localStorage.getItem('abhivyakti_admin_coupons');
      if (savedCoupons) setCoupons(JSON.parse(savedCoupons));
    } catch (e) {
      console.error('Error loading admin state from localStorage', e);
    }
  }, []);

  // Helper to persist state
  const persistProducts = (updated: Product[]) => {
    setProducts(updated);
    try {
      localStorage.setItem('abhivyakti_live_products', JSON.stringify(updated));
    } catch (e) {}
  };

  const persistCR = (updated: ChangeRequest[]) => {
    setChangeRequests(updated);
    try {
      localStorage.setItem('abhivyakti_admin_cr', JSON.stringify(updated));
    } catch (e) {}
  };

  const persistTeam = (updated: TeamMember[]) => {
    setTeamMembers(updated);
    try {
      localStorage.setItem('abhivyakti_admin_team', JSON.stringify(updated));
    } catch (e) {}
  };

  // Check if current user requires approval
  const isApprovalRequired = () => {
    if (!adminUser) return true;
    if (adminUser.role === 'super_admin' || adminUser.isOwner) return false;
    const member = teamMembers.find((m) => m.email.toLowerCase() === adminUser.email.toLowerCase());
    return member ? member.requireApproval : true;
  };

  // Admin Login with Whitelist verification
  const adminLogin = (email: string, pin?: string) => {
    const trimmed = email.trim().toLowerCase();
    const matched = teamMembers.find((m) => m.email.toLowerCase() === trimmed);

    if (!matched) {
      return {
        success: false,
        message:
          'Access Denied: This email address is not in the authorized atelier administrator whitelist. Please request an invite from the Super Admin (Sanjay Udaiwal).',
      };
    }

    if (matched.status === 'suspended') {
      return {
        success: false,
        message: 'Access Suspended: This administrator profile has been temporarily deactivated by the Super Admin.',
      };
    }

    const sessionUser: AdminUser = {
      id: matched.id,
      name: matched.name,
      email: matched.email,
      role: matched.role,
      isOwner: matched.role === 'super_admin',
    };

    setAdminUser(sessionUser);
    try {
      localStorage.setItem('abhivyakti_admin_session', JSON.stringify(sessionUser));
    } catch (e) {}

    // Update lastActive
    const updatedTeam = teamMembers.map((m) =>
      m.id === matched.id ? { ...m, lastActive: 'Just now', status: 'active' as const } : m
    );
    persistTeam(updatedTeam);

    return {
      success: true,
      message: `Authenticated as ${sessionUser.name} (${sessionUser.role.replace('_', ' ').toUpperCase()})`,
    };
  };

  const adminLogout = () => {
    setAdminUser(null);
    try {
      localStorage.removeItem('abhivyakti_admin_session');
    } catch (e) {}
  };

  // Quick Role Simulator Switcher for Owner Testing
  const switchAdminSimulator = (email: string) => {
    adminLogin(email);
  };

  // Invite Team Member
  const inviteTeamMember = (
    name: string,
    email: string,
    role: AdminRole,
    requireApproval: boolean
  ) => {
    const trimmedEmail = email.trim().toLowerCase();
    const existing = teamMembers.find((m) => m.email.toLowerCase() === trimmedEmail);

    if (existing) {
      return {
        success: false,
        message: `An administrator entry for ${trimmedEmail} already exists.`,
        inviteLink: '',
      };
    }

    const newMember: TeamMember = {
      id: 'team-' + Date.now(),
      name,
      email: trimmedEmail,
      role,
      status: 'invited',
      requireApproval,
      invitedAt: 'Today',
      invitedBy: adminUser?.email || 'sanjay.udaiwal@gmail.com',
    };

    const updated = [...teamMembers, newMember];
    persistTeam(updated);

    const inviteLink = `${typeof window !== 'undefined' ? window.location.origin : ''}/admin?invite=${encodeURIComponent(trimmedEmail)}`;

    return {
      success: true,
      message: `Invitation registered for ${trimmedEmail}. They can now authenticate using this email.`,
      inviteLink,
    };
  };

  const updateTeamMember = (id: string, updates: Partial<TeamMember>) => {
    const updated = teamMembers.map((m) =>
      m.id === id ? { ...m, ...updates } : m
    );
    persistTeam(updated);
  };

  const removeTeamMember = (id: string) => {
    const updated = teamMembers.filter((m) => m.id !== id);
    persistTeam(updated);
  };

  const toggleMemberApproval = (id: string) => {
    const updated = teamMembers.map((m) =>
      m.id === id ? { ...m, requireApproval: !m.requireApproval } : m
    );
    persistTeam(updated);
  };

  // Product Actions with Approval Routing
  const addProduct = (newProdData: Omit<Product, 'id'>) => {
    const newId = 'prod-' + Date.now();
    const fullProd: Product = { ...newProdData, id: newId };

    if (isApprovalRequired()) {
      const cr: ChangeRequest = {
        id: 'CR-' + Math.floor(100 + Math.random() * 900),
        submittedBy: {
          name: adminUser?.name || 'Team Editor',
          email: adminUser?.email || 'editor@abhivyakti.com',
          role: adminUser?.role || 'catalog_manager',
        },
        targetType: 'product_create',
        targetId: newId,
        targetTitle: fullProd.name,
        summary: `New Product Creation: "${fullProd.name}" (${fullProd.sku}) at ₹${fullProd.price}`,
        proposedData: fullProd,
        timestamp: 'Just now',
        status: 'pending',
      };
      persistCR([cr, ...changeRequests]);
      return {
        queued: true,
        message: 'Product submission sent to Super Admin for approval before publishing live.',
      };
    }

    // Direct publish by Super Admin
    persistProducts([fullProd, ...products]);
    return {
      queued: false,
      message: `Product "${fullProd.name}" published live to storefront!`,
    };
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const target = products.find((p) => p.id === id);
    if (!target) return { queued: false, message: 'Product not found' };

    const proposed = { ...target, ...updates };

    if (isApprovalRequired()) {
      const cr: ChangeRequest = {
        id: 'CR-' + Math.floor(100 + Math.random() * 900),
        submittedBy: {
          name: adminUser?.name || 'Team Editor',
          email: adminUser?.email || 'editor@abhivyakti.com',
          role: adminUser?.role || 'catalog_manager',
        },
        targetType: 'product_edit',
        targetId: id,
        targetTitle: target.name,
        summary: `Updated Product Details for "${target.name}" (${Object.keys(updates).join(', ')})`,
        proposedData: updates,
        previousData: target,
        timestamp: 'Just now',
        status: 'pending',
      };
      persistCR([cr, ...changeRequests]);
      return {
        queued: true,
        message: 'Product modification submitted to Super Admin for approval.',
      };
    }

    const updatedList = products.map((p) => (p.id === id ? proposed : p));
    persistProducts(updatedList);
    return {
      queued: false,
      message: `Product "${target.name}" updated live on storefront!`,
    };
  };

  const deleteProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    if (!target) return { queued: false, message: 'Product not found' };

    if (isApprovalRequired()) {
      const cr: ChangeRequest = {
        id: 'CR-' + Math.floor(100 + Math.random() * 900),
        submittedBy: {
          name: adminUser?.name || 'Team Editor',
          email: adminUser?.email || 'editor@abhivyakti.com',
          role: adminUser?.role || 'catalog_manager',
        },
        targetType: 'product_delete',
        targetId: id,
        targetTitle: target.name,
        summary: `Requested Deletion of "${target.name}" (${target.sku})`,
        proposedData: { deleted: true },
        previousData: target,
        timestamp: 'Just now',
        status: 'pending',
      };
      persistCR([cr, ...changeRequests]);
      return {
        queued: true,
        message: 'Product deletion request sent to Super Admin for approval.',
      };
    }

    const updatedList = products.filter((p) => p.id !== id);
    persistProducts(updatedList);
    return {
      queued: false,
      message: `Product "${target.name}" removed from storefront.`,
    };
  };

  // Approval Execution by Super Admin
  const approveChangeRequest = (id: string) => {
    const cr = changeRequests.find((r) => r.id === id);
    if (!cr) return;

    if (cr.targetType === 'product_edit' && cr.targetId) {
      const updatedList = products.map((p) =>
        p.id === cr.targetId ? { ...p, ...cr.proposedData } : p
      );
      persistProducts(updatedList);
    } else if (cr.targetType === 'product_create') {
      persistProducts([cr.proposedData, ...products]);
    } else if (cr.targetType === 'product_delete' && cr.targetId) {
      persistProducts(products.filter((p) => p.id !== cr.targetId));
    } else if (cr.targetType === 'announcement_edit') {
      setAnnouncements(cr.proposedData);
      try {
        localStorage.setItem('abhivyakti_admin_announcements', JSON.stringify(cr.proposedData));
      } catch (e) {}
    } else if (cr.targetType === 'coupon_create') {
      setCoupons([cr.proposedData, ...coupons]);
      try {
        localStorage.setItem('abhivyakti_admin_coupons', JSON.stringify([cr.proposedData, ...coupons]));
      } catch (e) {}
    }

    const updatedCRs = changeRequests.map((r) =>
      r.id === id ? { ...r, status: 'approved' as const } : r
    );
    persistCR(updatedCRs);
  };

  const rejectChangeRequest = (id: string, reason = 'Not aligned with current atelier pricing strategy') => {
    const updatedCRs = changeRequests.map((r) =>
      r.id === id ? { ...r, status: 'rejected' as const, rejectionReason: reason } : r
    );
    persistCR(updatedCRs);
  };

  // Orders Fulfillment
  const addOrder = (order: CustomerOrder) => {
    setOrders((prev) => {
      const updated = [order, ...prev];
      try {
        localStorage.setItem('abhivyakti_admin_orders', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const updateOrderStatus = (
    orderId: string,
    status: CustomerOrder['status'],
    awb?: string
  ) => {
    const updated = orders.map((o) =>
      o.id === orderId ? { ...o, status, ...(awb ? { awb } : {}) } : o
    );
    setOrders(updated);
    try {
      localStorage.setItem('abhivyakti_admin_orders', JSON.stringify(updated));
    } catch (e) {}
  };

  // B2B Inquiries
  const addB2BInquiry = (inquiry: Omit<B2BInquiryItem, 'id' | 'date' | 'status'>) => {
    const newEntry: B2BInquiryItem = {
      ...inquiry,
      id: 'B2B-' + Math.floor(100 + Math.random() * 900),
      date: 'Today',
      status: 'new',
    };
    const updated = [newEntry, ...b2bInquiries];
    setB2BInquiries(updated);
    try {
      localStorage.setItem('abhivyakti_admin_b2b', JSON.stringify(updated));
    } catch (e) {}
  };

  const updateB2BStatus = (id: string, status: B2BInquiryItem['status']) => {
    const updated = b2bInquiries.map((b) => (b.id === id ? { ...b, status } : b));
    setB2BInquiries(updated);
    try {
      localStorage.setItem('abhivyakti_admin_b2b', JSON.stringify(updated));
    } catch (e) {}
  };

  // Announcements & Marketing
  const updateAnnouncements = (list: string[]) => {
    if (isApprovalRequired()) {
      const cr: ChangeRequest = {
        id: 'CR-' + Math.floor(100 + Math.random() * 900),
        submittedBy: {
          name: adminUser?.name || 'Marketing Editor',
          email: adminUser?.email || 'marketing@abhivyakti.com',
          role: adminUser?.role || 'marketing_manager',
        },
        targetType: 'announcement_edit',
        targetTitle: 'Top Announcement Bar Text',
        summary: `Proposed Announcement Updates (${list.length} slides)`,
        proposedData: list,
        previousData: announcements,
        timestamp: 'Just now',
        status: 'pending',
      };
      persistCR([cr, ...changeRequests]);
      return {
        queued: true,
        message: 'Announcement updates queued for Super Admin approval.',
      };
    }

    setAnnouncements(list);
    try {
      localStorage.setItem('abhivyakti_admin_announcements', JSON.stringify(list));
    } catch (e) {}
    return { queued: false, message: 'Announcement bar updated live!' };
  };

  const updateHeroBanner = (id: string, updates: Partial<HeroSlideData>) => {
    const updated = heroBanners.map((h) => (h.id === id ? { ...h, ...updates } : h));
    setHeroBanners(updated);
    return { queued: false, message: 'Hero slide updated!' };
  };

  const addCoupon = (coupon: PromoCoupon) => {
    if (isApprovalRequired()) {
      const cr: ChangeRequest = {
        id: 'CR-' + Math.floor(100 + Math.random() * 900),
        submittedBy: {
          name: adminUser?.name || 'Marketing Editor',
          email: adminUser?.email || 'marketing@abhivyakti.com',
          role: adminUser?.role || 'marketing_manager',
        },
        targetType: 'coupon_create',
        targetTitle: `Coupon: ${coupon.code}`,
        summary: `Create promo coupon "${coupon.code}" (${coupon.discountValue}${coupon.discountType === 'percentage' ? '%' : '₹'} off)`,
        proposedData: coupon,
        timestamp: 'Just now',
        status: 'pending',
      };
      persistCR([cr, ...changeRequests]);
      return {
        queued: true,
        message: 'Coupon creation queued for Super Admin approval.',
      };
    }

    const updated = [coupon, ...coupons];
    setCoupons(updated);
    try {
      localStorage.setItem('abhivyakti_admin_coupons', JSON.stringify(updated));
    } catch (e) {}
    return { queued: false, message: `Coupon ${coupon.code} active now!` };
  };

  const toggleCoupon = (code: string) => {
    const updated = coupons.map((c) =>
      c.code === code ? { ...c, isActive: !c.isActive } : c
    );
    setCoupons(updated);
    try {
      localStorage.setItem('abhivyakti_admin_coupons', JSON.stringify(updated));
    } catch (e) {}
  };

  const updateSiteSettings = (updates: Partial<SiteSettingsData>) => {
    const updated = { ...siteSettings, ...updates };
    setSiteSettings(updated);
    try {
      localStorage.setItem('abhivyakti_admin_settings', JSON.stringify(updated));
    } catch (e) {}
  };

  const pendingRequestsCount = changeRequests.filter((r) => r.status === 'pending').length;

  return (
    <AdminContext.Provider
      value={{
        adminUser,
        adminLogin,
        adminLogout,
        switchAdminSimulator,
        teamMembers,
        inviteTeamMember,
        updateTeamMember,
        removeTeamMember,
        toggleMemberApproval,

        changeRequests,
        pendingRequestsCount,
        approveChangeRequest,
        rejectChangeRequest,

        products,
        addProduct,
        updateProduct,
        deleteProduct,

        orders,
        addOrder,
        updateOrderStatus,

        b2bInquiries,
        addB2BInquiry,
        updateB2BStatus,

        announcements,
        updateAnnouncements,
        heroBanners,
        updateHeroBanner,
        coupons,
        addCoupon,
        toggleCoupon,
        siteSettings,
        updateSiteSettings,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
