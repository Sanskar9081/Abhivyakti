'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAdmin } from '@/context/AdminContext';
import { useShop } from '@/context/ShopContext';
import {
  AdminRole,
  Product,
  CustomerOrder,
  PromoCoupon,
  B2BInquiryItem,
  CategorySlug,
  ProductSize,
  TeamMember,
} from '@/types';
import {
  Shield,
  ShieldCheck,
  UserPlus,
  LayoutDashboard,
  Layers,
  PackageCheck,
  FileCheck2,
  Briefcase,
  Megaphone,
  Settings,
  Plus,
  Check,
  X,
  ExternalLink,
  LogOut,
  Tag,
  Search,
  Trash2,
  Edit3,
  AlertCircle,
  Eye,
  CheckCircle2,
  Copy,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Printer,
  Image as ImageIcon,
  CheckSquare,
  Square,
  QrCode,
  UserCog,
  FileText,
  Building2,
  Calendar,
  Upload,
} from 'lucide-react';

const CATALOG_PRESETS = [
  '/brand_assets/catalog_01.jpg',
  '/brand_assets/catalog_02.jpg',
  '/brand_assets/catalog_03.jpg',
  '/brand_assets/catalog_04.jpg',
  '/brand_assets/catalog_05.jpg',
  '/brand_assets/catalog_06.jpg',
  '/brand_assets/catalog_07.jpg',
  '/brand_assets/catalog_08.jpg',
  '/brand_assets/instagram/insta_01.webp',
  '/brand_assets/instagram/insta_02.webp',
  '/brand_assets/instagram/insta_03.webp',
  '/brand_assets/instagram/insta_04.webp',
];

const ALL_SIZES: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function AdminPage() {
  const {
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
    updateOrderStatus,

    b2bInquiries,
    updateB2BStatus,

    announcements,
    updateAnnouncements,
    coupons,
    addCoupon,
    toggleCoupon,
    siteSettings,
    updateSiteSettings,
  } = useAdmin();

  const { showToast } = useShop();

  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'products'
    | 'approvals'
    | 'team'
    | 'orders'
    | 'b2b'
    | 'marketing'
    | 'settings'
  >('overview');

  // Gatekeeper Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginError, setLoginError] = useState('');

  // Modals state
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [isAddCouponOpen, setIsAddCouponOpen] = useState(false);
  const [rejectModalCRId, setRejectModalCRId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [generatedInviteLink, setGeneratedInviteLink] = useState('');

  // Orders bulk selection & print modal
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [ordersToPrint, setOrdersToPrint] = useState<CustomerOrder[]>([]);

  // File Upload Refs & Handlers for Device / Gallery upload
  const addFileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    isEditMode: boolean = false
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    handleFileDirect(file, isEditMode);
    e.target.value = '';
  };

  const handleFileDirect = (file: File, isEditMode: boolean = false) => {
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPG, PNG, WEBP, etc.)', 'error');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      showToast('Photo size is greater than 12MB. Please select a smaller photo.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const dataUrl = uploadEvent.target?.result as string;
      if (dataUrl) {
        if (isEditMode && editingProduct) {
          setEditingProduct({
            ...editingProduct,
            images: [dataUrl, ...(editingProduct.images.slice(1) || [])],
          });
          showToast('Photo uploaded from device successfully', 'success');
        } else {
          setNewProductForm((prev) => ({
            ...prev,
            image: dataUrl,
          }));
          showToast('Photo uploaded from device successfully', 'success');
        }
      }
    };
    reader.onerror = () => {
      showToast('Failed to read the selected photo', 'error');
    };
    reader.readAsDataURL(file);
  };


  // Product Filter State
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('All');

  // New Product Form State
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    sku: '',
    category: 'kurtas-kurtis' as CategorySlug,
    subCategory: 'Atelier Handblock Style',
    price: 1299,
    originalPrice: 2499,
    fabric: '100% Pure Mulmul Cotton',
    craft: 'Hand Block Print',
    fit: 'Comfort Bohemian Fit',
    occasion: 'Daily Wear' as Product['occasion'],
    care: 'Gentle hand wash in cold water with mild detergent.',
    description: 'Bespoke women silhouette handcrafted at Sitapura facility, Jaipur.',
    image: '/brand_assets/catalog_01.jpg',
    inStock: true,
    sizes: ['S', 'M', 'L', 'XL'] as ProductSize[],
  });

  // Invite Form State
  const [inviteForm, setInviteForm] = useState({
    name: '',
    email: '',
    role: 'catalog_manager' as AdminRole,
    requireApproval: true,
  });

  // Coupon Form State
  const [couponForm, setCouponForm] = useState({
    code: '',
    discountType: 'percentage' as 'percentage' | 'flat',
    discountValue: 15,
    minOrderValue: 999,
    description: '',
  });

  // Announcement editable list
  const [editableAnnouncements, setEditableAnnouncements] = useState<string[]>(announcements);

  useEffect(() => {
    setEditableAnnouncements(announcements);
  }, [announcements]);

  // Check URL query parameters for invited email
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const inviteEmail = params.get('invite');
      if (inviteEmail) {
        setLoginEmail(inviteEmail);
      }
    }
  }, []);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const result = adminLogin(loginEmail);
    if (!result.success) {
      setLoginError(result.message);
      showToast(result.message, 'error');
    } else {
      showToast(result.message, 'success');
    }
  };

  const handleSimulateLogin = (email: string) => {
    setLoginEmail(email);
    setLoginError('');
    const result = adminLogin(email);
    if (result.success) {
      showToast(`Switched atelier session to ${email}`, 'info');
    } else {
      showToast(result.message, 'error');
    }
  };

  // Add Product Submit
  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const discount = Math.round(
      ((newProductForm.originalPrice - newProductForm.price) / newProductForm.originalPrice) * 100
    );

    const categoryLabels: Record<CategorySlug, string> = {
      'all': 'All Collections',
      'kurtas-kurtis': 'Kurtas & Kurtis',
      'ethnic-sets': 'Ethnic Sets with Dupatta',
      'co-ord-sets': 'Festive Co-ord Sets',
      'dresses': 'Ethnic Fusion Dresses',
    };

    const result = addProduct({
      name: newProductForm.name,
      slug: newProductForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      sku: newProductForm.sku || `ABH-${Math.floor(1000 + Math.random() * 9000)}`,
      category: newProductForm.category,
      categoryLabel: categoryLabels[newProductForm.category] || 'Kurtas & Kurtis',
      subCategory: newProductForm.subCategory || 'Atelier Jaipur Silhouette',
      price: Number(newProductForm.price),
      originalPrice: Number(newProductForm.originalPrice),
      discountPercent: discount > 0 ? discount : 0,
      fabric: newProductForm.fabric,
      fit: newProductForm.fit,
      occasion: newProductForm.occasion,
      care: newProductForm.care,
      rating: 4.8,
      reviewsCount: 16,
      inStock: newProductForm.inStock,
      images: [newProductForm.image],
      colors: [{ name: 'Artisan Natural', hex: '#EAE2D5' }],
      sizes: newProductForm.sizes.length > 0 ? newProductForm.sizes : ['S', 'M', 'L', 'XL'],
      inStockSizes: newProductForm.sizes.length > 0 ? newProductForm.sizes : ['S', 'M', 'L'],
      description: newProductForm.description,
      details: [
        'Ethically handcrafted in Sitapura industrial facility, Jaipur',
        '100% skin-friendly natural breathable cotton',
        'Traditional block motifs printed by master artisans',
      ],
    });

    showToast(result.message, result.queued ? 'info' : 'success');
    setIsAddProductOpen(false);
  };

  // Edit Product Submit
  const handleEditProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const discount = Math.round(
      ((editingProduct.originalPrice - editingProduct.price) / editingProduct.originalPrice) * 100
    );

    const result = updateProduct(editingProduct.id, {
      name: editingProduct.name,
      sku: editingProduct.sku,
      category: editingProduct.category,
      categoryLabel:
        editingProduct.category === 'kurtas-kurtis'
          ? 'Kurtas & Kurtis'
          : editingProduct.category === 'ethnic-sets'
          ? 'Ethnic Sets with Dupatta'
          : editingProduct.category === 'co-ord-sets'
          ? 'Festive Co-ord Sets'
          : 'Ethnic Fusion Dresses',
      subCategory: editingProduct.subCategory,
      price: Number(editingProduct.price),
      originalPrice: Number(editingProduct.originalPrice),
      discountPercent: discount > 0 ? discount : 0,
      fabric: editingProduct.fabric,
      fit: editingProduct.fit,
      occasion: editingProduct.occasion,
      care: editingProduct.care,
      description: editingProduct.description,
      inStock: editingProduct.inStock,
      images: editingProduct.images,
      sizes: editingProduct.sizes,
      inStockSizes: editingProduct.inStockSizes,
    });

    showToast(result.message, result.queued ? 'info' : 'success');
    setEditingProduct(null);
  };

  // Invite Submit
  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = inviteTeamMember(
      inviteForm.name,
      inviteForm.email,
      inviteForm.role,
      inviteForm.requireApproval
    );

    if (result.success) {
      setGeneratedInviteLink(result.inviteLink);
      showToast(result.message, 'success');
    } else {
      showToast(result.message, 'error');
    }
  };

  // Edit Team Member Submit
  const handleEditMemberSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;

    updateTeamMember(editingMember.id, {
      name: editingMember.name,
      email: editingMember.email,
      role: editingMember.role,
      requireApproval: editingMember.requireApproval,
      status: editingMember.status,
    });

    showToast(`Updated permissions for ${editingMember.name}`, 'success');
    setEditingMember(null);
  };

  // Coupon Submit
  const handleAddCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = addCoupon({
      code: couponForm.code.toUpperCase().trim(),
      discountType: couponForm.discountType,
      discountValue: Number(couponForm.discountValue),
      minOrderValue: Number(couponForm.minOrderValue),
      isActive: true,
      usageCount: 0,
      description: couponForm.description,
    });

    showToast(result.message, result.queued ? 'info' : 'success');
    setIsAddCouponOpen(false);
    setCouponForm({
      code: '',
      discountType: 'percentage',
      discountValue: 15,
      minOrderValue: 999,
      description: '',
    });
  };

  const handleAnnouncementsSave = () => {
    const result = updateAnnouncements(editableAnnouncements.filter((a) => a.trim().length > 0));
    showToast(result.message, result.queued ? 'info' : 'success');
  };

  // Orders selection helper
  const toggleSelectOrder = (id: string) => {
    setSelectedOrderIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAllOrders = () => {
    if (selectedOrderIds.length === orders.length) {
      setSelectedOrderIds([]);
    } else {
      setSelectedOrderIds(orders.map((o) => o.id));
    }
  };

  const handlePrintSelectedOrders = () => {
    const toPrint = orders.filter((o) => selectedOrderIds.includes(o.id));
    if (toPrint.length === 0) {
      showToast('Please select at least one order to print shipping labels', 'info');
      return;
    }
    setOrdersToPrint(toPrint);
    setIsPrintModalOpen(true);
  };

  const handlePrintSingleOrder = (order: CustomerOrder) => {
    setOrdersToPrint([order]);
    setIsPrintModalOpen(true);
  };

  // RBAC Permission checks
  const isSuperAdmin = adminUser?.role === 'super_admin' || adminUser?.isOwner;
  const canAccessProducts = isSuperAdmin || adminUser?.role === 'catalog_manager';
  const canAccessOrders = isSuperAdmin || adminUser?.role === 'order_manager';
  const canAccessB2B = isSuperAdmin || adminUser?.role === 'order_manager';
  const canAccessMarketing = isSuperAdmin || adminUser?.role === 'marketing_manager';
  const canAccessApprovals = isSuperAdmin;
  const canAccessTeam = isSuperAdmin;

  // Filtered products list
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(productSearch.toLowerCase());
    const matchesCategory =
      productCategoryFilter === 'All' || p.category === productCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // ==========================================
  // VIEW 1: GATEKEEPER LOGIN VIEW
  // Authentic Heritage Ivory / Linen Aesthetic with Official Transparent Logo
  // ==========================================
  if (!adminUser) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] text-[#1A1A1A] flex flex-col justify-center items-center px-4 py-16 relative">
        <div className="relative z-10 max-w-md w-full">
          {/* Atelier Crest with Official Transparent Logo */}
          <div className="text-center mb-8">
            <div className="relative w-14 h-14 mx-auto mb-3">
              <Image
                src="/brand_assets/logo.png"
                alt="Abhivyakti India Logo"
                fill
                sizes="56px"
                className="object-contain"
                priority
              />
            </div>
            <h1 className="font-sans text-xl sm:text-2xl tracking-[0.16em] uppercase text-[#1A1A1A] font-semibold">
              Abhivyakti India
            </h1>
            <p className="text-[11px] tracking-[0.25em] text-[#8B1E24] uppercase mt-1 font-medium">
              Sitapura Atelier &middot; Executive Console
            </p>
          </div>

          {/* Gatekeeper Card */}
          <div className="bg-white border border-[#E8E2D9] shadow-sm p-8 sm:p-10 relative">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#F0EAE1]">
              <ShieldCheck className="w-4 h-4 text-[#8B1E24]" />
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#1A1A1A] font-semibold">
                Whitelisted Access Control
              </span>
            </div>

            <p className="text-xs text-[#5C554E] mb-6 leading-relaxed font-light">
              This administrative console is restricted to verified email addresses approved by Super Admin{' '}
              <strong className="text-[#1A1A1A] font-medium">sanjay.udaiwal@gmail.com</strong>.
            </p>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#696159] mb-1.5 font-medium">
                  Administrator Email
                </label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="sanjay.udaiwal@gmail.com"
                  required
                  className="w-full bg-[#FAF7F2] border border-[#E5E0D8] focus:border-[#8B1E24] text-xs text-[#1A1A1A] px-3.5 py-3 outline-none transition-colors"
                />
              </div>

              {loginError && (
                <div className="p-3 bg-[#FDF0F1] border border-[#F2C4C8] text-[#8B1E24] text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-[#8B1E24] shrink-0 mt-0.5" />
                  <span className="leading-tight">{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#1A1A1A] hover:bg-[#8B1E24] text-white text-xs uppercase tracking-[0.2em] py-3.5 transition-colors font-medium flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <span>Authenticate Atelier Session</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Quick Testing Shortcuts for Owner */}
            <div className="mt-8 pt-6 border-t border-[#F0EAE1]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-widest text-[#9A6B26] font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>Owner Simulation Shortcuts</span>
                </span>
                <span className="text-[10px] text-neutral-400">1-Click Test</span>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleSimulateLogin('sanjay.udaiwal@gmail.com')}
                  className="w-full text-left bg-[#FAF7F2] hover:bg-[#F4EFE8] border border-[#E8E2D9] p-3 text-xs transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <div>
                    <div className="font-medium text-[#1A1A1A] flex items-center gap-1.5">
                      <span>Sanjay Udaiwal</span>
                      <span className="text-[9px] px-1.5 py-0.2 bg-[#8B1E24] text-white uppercase tracking-wider font-medium">
                        Super Admin
                      </span>
                    </div>
                    <div className="text-[11px] text-[#696159] mt-0.5">
                      sanjay.udaiwal@gmail.com (Full Control & Approvals)
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1A1A1A] transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSimulateLogin('radhika.jaipur@abhivyakti.com')}
                  className="w-full text-left bg-[#FAF7F2] hover:bg-[#F4EFE8] border border-[#E8E2D9] p-3 text-xs transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <div>
                    <div className="font-medium text-[#1A1A1A] flex items-center gap-1.5">
                      <span>Radhika Sharma</span>
                      <span className="text-[9px] px-1.5 py-0.2 bg-[#EAF3ED] text-[#1E5C35] border border-[#CDE3D5] uppercase tracking-wider font-medium">
                        Catalog Manager
                      </span>
                    </div>
                    <div className="text-[11px] text-[#696159] mt-0.5">
                      radhika.jaipur@abhivyakti.com (Approval Required)
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1A1A1A] transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSimulateLogin('karan.dispatch@abhivyakti.com')}
                  className="w-full text-left bg-[#FAF7F2] hover:bg-[#F4EFE8] border border-[#E8E2D9] p-3 text-xs transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <div>
                    <div className="font-medium text-[#1A1A1A] flex items-center gap-1.5">
                      <span>Karan Udaiwal</span>
                      <span className="text-[9px] px-1.5 py-0.2 bg-[#EFF2F6] text-[#2C4869] border border-[#D3DEEA] uppercase tracking-wider font-medium">
                        Order & Loom Dispatch
                      </span>
                    </div>
                    <div className="text-[11px] text-[#696159] mt-0.5">
                      karan.dispatch@abhivyakti.com (Orders & Logistics)
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1A1A1A] transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="text-center mt-6">
            <Link
              href="/"
              className="text-xs text-[#696159] hover:text-[#8B1E24] transition-colors inline-flex items-center gap-1.5 font-medium"
            >
              <span>&larr; Return to Customer Storefront</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: AUTHENTICATED ADMIN CONSOLE
  // Clean Luxury Jaipur Atelier Executive Desk with Transparent Logo & Plus Jakarta Typography
  // ==========================================
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1A1A] flex flex-col font-sans">
      {/* 1. TOP EXECUTIVE BAR */}
      <header className="bg-white border-b border-[#E8E2D9] px-4 lg:px-8 py-3.5 flex items-center justify-between sticky top-0 z-40 shadow-2xs">
        <div className="flex items-center gap-4">
          {/* TRANSPARENT BRAND LOGO + ABHIVYAKTI INDIA */}
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 shrink-0">
              <Image
                src="/brand_assets/logo.png"
                alt="Abhivyakti India Logo"
                fill
                sizes="36px"
                className="object-contain"
                priority
              />
            </div>
            <div>
              <div className="font-sans tracking-[0.14em] text-sm sm:text-base text-[#1A1A1A] font-semibold uppercase">
                ABHIVYAKTI INDIA
              </div>
              <div className="text-[9px] text-[#8B1E24] tracking-[0.2em] uppercase font-medium">
                Sitapura Jaipur &middot; Atelier Console
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center ml-4 pl-4 border-l border-[#E8E2D9] text-xs text-[#5C554E] gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="text-[11px] font-medium">Sitapura Loom Live &middot; Dispatch Active</span>
          </div>
        </div>

        {/* Top Right: User Identity & Role Simulator */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Role Simulator Switcher */}
          <div className="hidden sm:flex items-center gap-2 bg-[#FAF7F2] border border-[#E5E0D8] px-3 py-1.5">
            <span className="text-[10px] text-[#696159] uppercase tracking-wider font-medium">
              Simulate As:
            </span>
            <select
              value={adminUser.email}
              onChange={(e) => switchAdminSimulator(e.target.value)}
              className="bg-transparent text-xs text-[#1A1A1A] font-medium outline-none cursor-pointer"
            >
              {teamMembers.map((member) => (
                <option
                  key={member.id}
                  value={member.email}
                  className="bg-white text-[#1A1A1A]"
                >
                  {member.name} ({member.role.replace('_', ' ')})
                  {member.requireApproval ? ' [Approval Req]' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Pending Approval Badge Link for Super Admin */}
          {isSuperAdmin && (
            <button
              onClick={() => setActiveTab('approvals')}
              className={`relative px-3 py-1.5 border text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                pendingRequestsCount > 0
                  ? 'bg-[#FDF6E9] border-[#F5E2BE] text-[#8C5E14] animate-pulse'
                  : 'bg-[#FAF7F2] border-[#E5E0D8] text-[#5C554E] hover:text-[#1A1A1A]'
              }`}
              title="Super Admin Approvals Queue"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-[#8B1E24]" />
              <span className="hidden sm:inline">Approvals Queue</span>
              {pendingRequestsCount > 0 && (
                <span className="px-1.5 py-0.2 bg-[#8B1E24] text-white text-[10px] font-bold">
                  {pendingRequestsCount}
                </span>
              )}
            </button>
          )}

          {/* User Profile Badge */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-[#E8E2D9]">
            <div className="w-7 h-7 bg-[#8B1E24] text-white font-sans text-xs font-bold flex items-center justify-center">
              {adminUser.name.charAt(0)}
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs text-[#1A1A1A] font-medium flex items-center gap-1.5">
                <span>{adminUser.name}</span>
                <span className="text-[9px] px-1.5 py-0.2 bg-[#FAF7F2] text-[#8B1E24] border border-[#E8E2D9] uppercase tracking-wider font-semibold">
                  {adminUser.role.replace('_', ' ')}
                </span>
              </div>
              <div className="text-[10px] text-[#696159]">{adminUser.email}</div>
            </div>
          </div>

          {/* Visit Live Store */}
          <Link
            href="/"
            target="_blank"
            className="hidden lg:flex items-center gap-1.5 text-xs text-[#5C554E] hover:text-[#8B1E24] transition-colors"
            title="Open Live Customer Storefront"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Storefront</span>
          </Link>

          {/* Logout */}
          <button
            onClick={adminLogout}
            className="p-1.5 text-[#696159] hover:text-[#8B1E24] transition-colors cursor-pointer"
            title="Sign out of Atelier Console"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. BODY LAYOUT: SIDEBAR + MAIN CONTENT */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* SIDEBAR NAVIGATION */}
        <aside className="w-full md:w-64 bg-white border-r border-[#E8E2D9] p-3 md:p-5 shrink-0">
          <div className="text-[10px] text-[#8C827A] uppercase tracking-[0.2em] px-3.5 py-2 font-semibold">
            Atelier Management
          </div>

          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center gap-3 transition-colors cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[#FAF7F2] text-[#8B1E24] font-semibold border-l-2 border-[#8B1E24]'
                  : 'text-[#5C554E] hover:bg-[#FAF7F2] hover:text-[#1A1A1A]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </button>

            {canAccessProducts && (
              <button
                onClick={() => setActiveTab('products')}
                className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                  activeTab === 'products'
                    ? 'bg-[#FAF7F2] text-[#8B1E24] font-semibold border-l-2 border-[#8B1E24]'
                    : 'text-[#5C554E] hover:bg-[#FAF7F2] hover:text-[#1A1A1A]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Layers className="w-4 h-4" />
                  <span>Products & Catalog</span>
                </div>
                <span className="text-[10px] text-[#8C827A] bg-neutral-100 px-1.5 py-0.2">
                  {products.length}
                </span>
              </button>
            )}

            {isSuperAdmin && (
              <button
                onClick={() => setActiveTab('approvals')}
                className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                  activeTab === 'approvals'
                    ? 'bg-[#FAF7F2] text-[#8B1E24] font-semibold border-l-2 border-[#8B1E24]'
                    : 'text-[#5C554E] hover:bg-[#FAF7F2] hover:text-[#1A1A1A]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <FileCheck2 className="w-4 h-4" />
                  <span>Approvals Queue</span>
                </div>
                {pendingRequestsCount > 0 && (
                  <span className="px-1.5 py-0.2 bg-[#8B1E24] text-white text-[10px] font-bold">
                    {pendingRequestsCount}
                  </span>
                )}
              </button>
            )}

            {canAccessTeam && (
              <button
                onClick={() => setActiveTab('team')}
                className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                  activeTab === 'team'
                    ? 'bg-[#FAF7F2] text-[#8B1E24] font-semibold border-l-2 border-[#8B1E24]'
                    : 'text-[#5C554E] hover:bg-[#FAF7F2] hover:text-[#1A1A1A]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Team & Whitelist</span>
                </div>
                <span className="text-[10px] text-[#8C827A] bg-neutral-100 px-1.5 py-0.2">
                  {teamMembers.length}
                </span>
              </button>
            )}

            {canAccessOrders && (
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                  activeTab === 'orders'
                    ? 'bg-[#FAF7F2] text-[#8B1E24] font-semibold border-l-2 border-[#8B1E24]'
                    : 'text-[#5C554E] hover:bg-[#FAF7F2] hover:text-[#1A1A1A]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <PackageCheck className="w-4 h-4" />
                  <span>Orders & Print Slips</span>
                </div>
                <span className="text-[10px] text-[#8C827A] bg-neutral-100 px-1.5 py-0.2">
                  {orders.length}
                </span>
              </button>
            )}

            {canAccessB2B && (
              <button
                onClick={() => setActiveTab('b2b')}
                className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                  activeTab === 'b2b'
                    ? 'bg-[#FAF7F2] text-[#8B1E24] font-semibold border-l-2 border-[#8B1E24]'
                    : 'text-[#5C554E] hover:bg-[#FAF7F2] hover:text-[#1A1A1A]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Briefcase className="w-4 h-4" />
                  <span>B2B Export Leads</span>
                </div>
                <span className="text-[10px] text-[#8C827A] bg-neutral-100 px-1.5 py-0.2">
                  {b2bInquiries.length}
                </span>
              </button>
            )}

            {canAccessMarketing && (
              <button
                onClick={() => setActiveTab('marketing')}
                className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center gap-3 transition-colors cursor-pointer ${
                  activeTab === 'marketing'
                    ? 'bg-[#FAF7F2] text-[#8B1E24] font-semibold border-l-2 border-[#8B1E24]'
                    : 'text-[#5C554E] hover:bg-[#FAF7F2] hover:text-[#1A1A1A]'
                }`}
              >
                <Megaphone className="w-4 h-4" />
                <span>Banners & Coupons</span>
              </button>
            )}

            {isSuperAdmin && (
              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center gap-3 transition-colors cursor-pointer ${
                  activeTab === 'settings'
                    ? 'bg-[#FAF7F2] text-[#8B1E24] font-semibold border-l-2 border-[#8B1E24]'
                    : 'text-[#5C554E] hover:bg-[#FAF7F2] hover:text-[#1A1A1A]'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Atelier Settings</span>
              </button>
            )}
          </nav>

          {!isSuperAdmin && (
            <div className="mt-8 p-3.5 bg-[#FDF6E9] border border-[#F5E2BE] text-[11px] text-[#8C5E14] leading-relaxed">
              <div className="font-semibold text-[#1A1A1A] mb-1 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-[#8C5E14]" />
                <span>Approval Rule Active</span>
              </div>
              Modifications submitted from your account will be held for Super Admin Sanjay Udaiwal&apos;s authorization.
            </div>
          )}
        </aside>

        {/* MAIN CONTENT WORKSPACE */}
        <main className="flex-1 p-5 lg:p-8 overflow-y-auto max-w-7xl">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="border-b border-[#E8E2D9] pb-5">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8B1E24] font-semibold block mb-1">
                  SITAPURA ATELIER OVERVIEW
                </span>
                <h2 className="font-sans text-2xl md:text-3xl text-[#1A1A1A] font-semibold tracking-tight">
                  Executive Dashboard
                </h2>
                <p className="text-xs text-[#5C554E] mt-1 font-light">
                  Live operational overview for Abhivyakti India, Sitapura Industrial Facility, Jaipur.
                </p>
              </div>

              {/* Metric Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white border border-[#E8E2D9] p-5 shadow-xs">
                  <div className="text-[10px] text-[#8C827A] uppercase tracking-[0.16em] font-semibold">
                    Active Catalog
                  </div>
                  <div className="text-3xl font-sans text-[#1A1A1A] font-semibold tracking-tight mt-1">
                    {products.length}
                  </div>
                  <div className="text-[11px] text-emerald-700 mt-1 flex items-center gap-1 font-medium">
                    <span>100% Skin-Friendly</span>
                  </div>
                </div>

                <div className="bg-white border border-[#E8E2D9] p-5 shadow-xs">
                  <div className="text-[10px] text-[#8C827A] uppercase tracking-[0.16em] font-semibold">
                    Pending Approvals
                  </div>
                  <div className="text-3xl font-sans text-[#8B1E24] font-semibold tracking-tight mt-1">
                    {pendingRequestsCount}
                  </div>
                  <div className="text-[11px] text-[#8C5E14] mt-1 font-medium">
                    {pendingRequestsCount > 0 ? 'Requires Owner Action' : 'All Requests Clear'}
                  </div>
                </div>

                <div className="bg-white border border-[#E8E2D9] p-5 shadow-xs">
                  <div className="text-[10px] text-[#8C827A] uppercase tracking-[0.16em] font-semibold">
                    Loom Consignments
                  </div>
                  <div className="text-3xl font-sans text-[#1A1A1A] font-semibold tracking-tight mt-1">
                    {orders.length}
                  </div>
                  <div className="text-[11px] text-[#9A6B26] mt-1 font-medium">
                    Jaipur Dispatch Pipeline
                  </div>
                </div>

                <div className="bg-white border border-[#E8E2D9] p-5 shadow-xs">
                  <div className="text-[10px] text-[#8C827A] uppercase tracking-[0.16em] font-semibold">
                    Global B2B Inquiries
                  </div>
                  <div className="text-3xl font-sans text-[#1A1A1A] font-semibold tracking-tight mt-1">
                    {b2bInquiries.length}
                  </div>
                  <div className="text-[11px] text-neutral-600 mt-1">
                    USA &middot; UK &middot; UAE
                  </div>
                </div>
              </div>

              {/* Pending Approvals Summary for Super Admin */}
              {isSuperAdmin && pendingRequestsCount > 0 && (
                <div className="bg-[#FFF9F0] border border-[#EADBC4] p-6 shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-[#8C5E14]" />
                      <h3 className="text-xs uppercase tracking-wider text-[#1A1A1A] font-semibold">
                        Change Requests Awaiting Your Authorization ({pendingRequestsCount})
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveTab('approvals')}
                      className="text-xs text-[#8B1E24] hover:underline flex items-center gap-1 font-medium cursor-pointer"
                    >
                      <span>Review in Queue</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {changeRequests
                      .filter((r) => r.status === 'pending')
                      .slice(0, 3)
                      .map((cr) => (
                        <div
                          key={cr.id}
                          className="bg-white border border-[#E8E2D9] p-4 text-xs flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-[#8B1E24] font-semibold">{cr.id}</span>
                              <span className="font-medium text-[#1A1A1A]">{cr.targetTitle}</span>
                              <span className="text-[9px] px-1.5 py-0.2 bg-[#FAF7F2] text-[#696159] border border-[#E5E0D8] uppercase">
                                By {cr.submittedBy.name}
                              </span>
                            </div>
                            <p className="text-[#5C554E] text-[11px] mt-1 font-light">{cr.summary}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                approveChangeRequest(cr.id);
                                showToast(`Approved & published ${cr.id} live to storefront!`, 'success');
                              }}
                              className="px-3 py-1.5 bg-[#265C38] hover:bg-[#1E4D2E] text-white text-[11px] font-medium flex items-center gap-1 cursor-pointer transition-colors"
                            >
                              <Check className="w-3 h-3" />
                              <span>Approve</span>
                            </button>
                            <button
                              onClick={() => setRejectModalCRId(cr.id)}
                              className="px-3 py-1.5 bg-white border border-[#DCD5C9] hover:border-[#1A1A1A] text-[#1A1A1A] text-[11px] font-medium flex items-center gap-1 cursor-pointer transition-colors"
                            >
                              <X className="w-3 h-3" />
                              <span>Reject</span>
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Recent Orders Overview */}
              <div className="bg-white border border-[#E8E2D9] p-6 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs uppercase tracking-[0.16em] text-[#1A1A1A] font-semibold">
                    Recent Consignments & Ready Dispatches
                  </h3>
                  {canAccessOrders && (
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs text-[#8B1E24] hover:underline flex items-center gap-1 font-medium cursor-pointer"
                    >
                      <span>View All Orders & Print Labels</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E8E2D9] text-[#8C827A] text-[10px] uppercase tracking-wider bg-[#FAF7F2]">
                        <th className="p-3">Order ID</th>
                        <th className="p-3">Customer & Destination</th>
                        <th className="p-3">Garment Details</th>
                        <th className="p-3">Amount</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Quick Print</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0EAE1]">
                      {orders.slice(0, 4).map((o) => (
                        <tr key={o.id} className="text-[#1A1A1A] hover:bg-[#FAF7F2] transition-colors">
                          <td className="p-3 text-[#8B1E24] font-semibold">{o.id}</td>
                          <td className="p-3">
                            <div className="font-medium text-[#1A1A1A]">{o.customerName || 'Online Client'}</div>
                            <div className="text-[10px] text-[#696159]">{o.cityStatePin || 'Jaipur, Rajasthan'}</div>
                          </td>
                          <td className="p-3 font-sans text-[#1A1A1A]">
                            {o.productName} <span className="text-[#8C827A]">({o.size})</span>
                          </td>
                          <td className="p-3 text-[#1A1A1A] font-semibold">₹{o.totalAmount}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 text-[10px] uppercase font-medium ${
                                o.status === 'Delivered'
                                  ? 'bg-[#EAF3ED] text-[#1E5C35] border border-[#CDE3D5]'
                                  : o.status === 'In Transit'
                                  ? 'bg-[#EFF2F6] text-[#2C4869] border border-[#D3DEEA]'
                                  : 'bg-[#FDF6E9] text-[#8C5E14] border border-[#F5E2BE]'
                              }`}
                            >
                              {o.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => handlePrintSingleOrder(o)}
                              className="px-2.5 py-1 bg-[#FAF7F2] hover:bg-[#1A1A1A] hover:text-white border border-[#E8E2D9] text-[#1A1A1A] text-[11px] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
                              title="Print Shipping Label & Packing Slip"
                            >
                              <Printer className="w-3 h-3" />
                              <span>Print</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS & CATALOG (FULL PHOTO & DETAIL EDITOR) */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E2D9] pb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#8B1E24] font-semibold block mb-1">
                    ATELIER CATALOG
                  </span>
                  <h2 className="font-sans text-2xl md:text-3xl text-[#1A1A1A] font-semibold tracking-tight">
                    Products & Inventory Management
                  </h2>
                  <p className="text-xs text-[#5C554E] mt-1 font-light">
                    Manage styles, high-res photos, fabric descriptions, pricing, and sizing availability.
                  </p>
                </div>

                <button
                  onClick={() => setIsAddProductOpen(true)}
                  className="px-5 py-3 bg-[#1A1A1A] hover:bg-[#8B1E24] text-white text-xs uppercase tracking-[0.18em] font-medium flex items-center gap-2 self-start sm:self-auto transition-colors shadow-xs cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Garment</span>
                </button>
              </div>

              {/* Subordinate approval warning banner */}
              {!isSuperAdmin && (
                <div className="p-3.5 bg-[#FDF6E9] border border-[#F5E2BE] text-xs text-[#8C5E14] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#8C5E14] shrink-0" />
                  <span>
                    Note: As Catalog Manager, all garment additions, photo updates, and price changes will be queued for
                    Super Admin approval before reflecting live on the public website.
                  </span>
                </div>
              )}

              {/* Search & Category Filter */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C827A]" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search by garment title, SKU, or craft..."
                    className="w-full bg-white border border-[#E8E2D9] pl-10 pr-3 py-2.5 text-xs text-[#1A1A1A] outline-none focus:border-[#8B1E24] transition-colors"
                  />
                </div>

                <select
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value)}
                  className="bg-white border border-[#E8E2D9] px-3.5 py-2.5 text-xs text-[#1A1A1A] outline-none focus:border-[#8B1E24] cursor-pointer"
                >
                  <option value="All">All Categories</option>
                  <option value="kurtas-kurtis">Kurtas & Kurtis</option>
                  <option value="ethnic-sets">Ethnic Sets with Dupatta</option>
                  <option value="co-ord-sets">Festive Co-ord Sets</option>
                  <option value="dresses">Ethnic Fusion Dresses</option>
                </select>
              </div>

              {/* Products Table with Enhanced Photo & Edit Trigger */}
              <div className="bg-white border border-[#E8E2D9] overflow-x-auto shadow-xs">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E8E2D9] text-[#8C827A] text-[10px] uppercase tracking-wider bg-[#FAF7F2]">
                      <th className="p-3.5">Garment Photo</th>
                      <th className="p-3.5">Garment Name & SKU</th>
                      <th className="p-3.5">Category & Fabric</th>
                      <th className="p-3.5">Available Sizes</th>
                      <th className="p-3.5">Pricing</th>
                      <th className="p-3.5">Stock</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EAE1]">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-[#FAF7F2] transition-colors">
                        <td className="p-3.5">
                          <button
                            type="button"
                            onClick={() => setEditingProduct(p)}
                            className="w-14 h-18 relative bg-[#FAF7F2] overflow-hidden border border-[#E8E2D9] block hover:border-[#8B1E24] transition-colors group cursor-pointer"
                            title="Click to edit garment photo & details"
                          >
                            <Image
                              src={p.images[0] || '/brand_assets/catalog_01.jpg'}
                              alt={p.name}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                              sizes="56px"
                            />
                            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white text-[9px] uppercase font-medium">
                              Edit
                            </div>
                          </button>
                        </td>
                        <td className="p-3.5">
                          <button
                            type="button"
                            onClick={() => setEditingProduct(p)}
                            className="font-medium text-[#1A1A1A] max-w-xs text-left hover:text-[#8B1E24] transition-colors block cursor-pointer"
                          >
                            {p.name}
                          </button>
                          <div className="text-[11px] text-[#8B1E24] mt-0.5 font-medium">{p.sku}</div>
                        </td>
                        <td className="p-3.5">
                          <div className="text-[#1A1A1A] font-medium">{p.categoryLabel || p.category}</div>
                          <div className="text-[11px] text-[#696159] mt-0.5">{p.fabric}</div>
                        </td>
                        <td className="p-3.5">
                          <div className="flex flex-wrap gap-1 max-w-[140px]">
                            {p.sizes && p.sizes.map((s) => (
                              <span
                                key={s}
                                className="px-1.5 py-0.2 bg-[#FAF7F2] border border-[#E8E2D9] text-[10px] text-[#1A1A1A]"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="p-3.5">
                          <div className="font-semibold text-[#1A1A1A]">₹{p.price}</div>
                          {p.originalPrice > p.price && (
                            <div className="text-[11px] text-[#8C827A] line-through">
                              ₹{p.originalPrice}
                            </div>
                          )}
                        </td>
                        <td className="p-3.5">
                          <span
                            className={`px-2 py-0.5 text-[10px] uppercase font-medium ${
                              p.inStock
                                ? 'bg-[#EAF3ED] text-[#1E5C35] border border-[#CDE3D5]'
                                : 'bg-[#FDF0F1] text-[#8B1E24] border border-[#F2C4C8]'
                            }`}
                          >
                            {p.inStock ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="p-3.5 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => setEditingProduct(p)}
                              className="px-2.5 py-1.5 bg-[#FAF7F2] hover:bg-[#8B1E24] hover:text-white border border-[#E8E2D9] text-[#1A1A1A] text-xs transition-colors cursor-pointer flex items-center gap-1 font-medium"
                              title="Edit Garment Details & Photos"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => {
                                if (
                                  confirm(`Are you sure you want to delete "${p.name}"?`)
                                ) {
                                  const res = deleteProduct(p.id);
                                  showToast(res.message, res.queued ? 'info' : 'success');
                                }
                              }}
                              className="p-1.5 bg-[#FAF7F2] hover:bg-red-50 border border-[#E8E2D9] hover:border-red-300 text-[#8C827A] hover:text-[#8B1E24] transition-colors cursor-pointer"
                              title="Delete Garment"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: APPROVALS QUEUE (SUPER ADMIN EXCLUSIVE) */}
          {activeTab === 'approvals' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E2D9] pb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#8B1E24] font-semibold block mb-1">
                    SUPER ADMIN QUEUE
                  </span>
                  <h2 className="font-sans text-2xl md:text-3xl text-[#1A1A1A] font-semibold tracking-tight">
                    Change Request Approvals
                  </h2>
                  <p className="text-xs text-[#5C554E] mt-1 font-light">
                    Review and authorize modifications submitted by invited team managers before they publish live.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#5C554E]">
                    Pending Requests: <strong className="text-[#8B1E24] font-bold">{pendingRequestsCount}</strong>
                  </span>
                </div>
              </div>

              {changeRequests.filter((r) => r.status === 'pending').length === 0 ? (
                <div className="bg-white border border-[#E8E2D9] p-12 text-center shadow-xs">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-[#1A1A1A]">Approvals Queue is Clear</h3>
                  <p className="text-xs text-[#5C554E] mt-1 font-light">
                    All team proposed updates, price modifications, and new products have been reviewed.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {changeRequests
                    .filter((r) => r.status === 'pending')
                    .map((cr) => (
                      <div
                        key={cr.id}
                        className="bg-white border border-[#E8E2D9] p-6 space-y-4 shadow-xs"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#F0EAE1] gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="px-2 py-0.5 bg-[#8B1E24] text-white text-[10px] font-bold">
                              {cr.id}
                            </span>
                            <span className="text-xs font-semibold text-[#1A1A1A]">
                              {cr.targetTitle}
                            </span>
                            <span className="text-[10px] text-[#9A6B26] uppercase font-semibold">
                              [{cr.targetType.replace('_', ' ')}]
                            </span>
                          </div>

                          <div className="text-[11px] text-[#696159]">
                            Requested by <span className="text-[#1A1A1A] font-medium">{cr.submittedBy.name}</span> ({cr.submittedBy.role}) &middot; {cr.timestamp}
                          </div>
                        </div>

                        <p className="text-xs text-[#5C554E] leading-relaxed">{cr.summary}</p>

                        {/* Diff Box */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          {cr.previousData && (
                            <div className="bg-[#FAF7F2] border border-[#E8E2D9] p-3.5">
                              <div className="text-[10px] uppercase text-[#8C827A] mb-1 font-semibold">
                                Current Live Value
                              </div>
                              <pre className="text-[#5C554E] overflow-x-auto text-[11px] font-mono">
                                {JSON.stringify(cr.previousData, null, 2)}
                              </pre>
                            </div>
                          )}

                          <div className="bg-[#FFF9F0] border border-[#EADBC4] p-3.5">
                            <div className="text-[10px] uppercase text-[#8C5E14] mb-1 font-semibold">
                              Proposed Live Value
                            </div>
                            <pre className="text-[#8C5E14] overflow-x-auto text-[11px] font-mono">
                              {JSON.stringify(cr.proposedData, null, 2)}
                            </pre>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center justify-end gap-3 pt-2">
                          <button
                            onClick={() => setRejectModalCRId(cr.id)}
                            className="px-4 py-2 bg-white border border-[#DCD5C9] hover:border-[#1A1A1A] text-[#1A1A1A] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject with Reason</span>
                          </button>

                          <button
                            onClick={() => {
                              approveChangeRequest(cr.id);
                              showToast(`Approved ${cr.id} & published changes live!`, 'success');
                            }}
                            className="px-4 py-2 bg-[#265C38] hover:bg-[#1E4D2E] text-white text-xs font-medium flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve & Publish Live</span>
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}

              {/* Resolved History */}
              <div className="mt-8 pt-6 border-t border-[#E8E2D9]">
                <h3 className="text-xs uppercase tracking-wider text-[#696159] font-semibold mb-3">
                  Recently Processed Change Requests
                </h3>

                <div className="space-y-2">
                  {changeRequests
                    .filter((r) => r.status !== 'pending')
                    .map((cr) => (
                      <div
                        key={cr.id}
                        className="bg-white border border-[#E8E2D9] p-3 text-xs flex items-center justify-between shadow-2xs"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-2 py-0.5 text-[9px] uppercase font-medium ${
                              cr.status === 'approved'
                                ? 'bg-[#EAF3ED] text-[#1E5C35] border border-[#CDE3D5]'
                                : 'bg-[#FDF0F1] text-[#8B1E24] border border-[#F2C4C8]'
                            }`}
                          >
                            {cr.status}
                          </span>
                          <span className="text-[11px] text-[#8B1E24] font-medium">{cr.id}</span>
                          <span className="text-[#1A1A1A] font-medium">{cr.targetTitle}</span>
                        </div>
                        <span className="text-[11px] text-[#696159]">
                          {cr.submittedBy.name}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TEAM & INVITES (WITH EDIT ROLES & POLICIES CAPABILITY) */}
          {activeTab === 'team' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E2D9] pb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#8B1E24] font-semibold block mb-1">
                    ACCESS GOVERNANCE
                  </span>
                  <h2 className="font-sans text-2xl md:text-3xl text-[#1A1A1A] font-semibold tracking-tight">
                    Team Whitelist & Role Management
                  </h2>
                  <p className="text-xs text-[#5C554E] mt-1 font-light">
                    Control who can access the atelier admin panel. Assign, edit, and toggle approval requirements at any time.
                  </p>
                </div>

                <button
                  onClick={() => setIsInviteModalOpen(true)}
                  className="px-5 py-3 bg-[#1A1A1A] hover:bg-[#8B1E24] text-white text-xs uppercase tracking-[0.18em] font-medium flex items-center gap-2 self-start sm:self-auto transition-colors shadow-xs cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Invite Team Member</span>
                </button>
              </div>

              {/* Whitelist Members Table */}
              <div className="bg-white border border-[#E8E2D9] overflow-x-auto shadow-xs">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E8E2D9] text-[#8C827A] text-[10px] uppercase tracking-wider bg-[#FAF7F2]">
                      <th className="p-3.5">Administrator</th>
                      <th className="p-3.5">Assigned Role</th>
                      <th className="p-3.5">Approval Rule</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Last Active</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EAE1]">
                    {teamMembers.map((member) => (
                      <tr key={member.id} className="hover:bg-[#FAF7F2] transition-colors">
                        <td className="p-3.5 font-sans">
                          <div className="font-medium text-[#1A1A1A] flex items-center gap-2">
                            <span>{member.name}</span>
                            {member.role === 'super_admin' && (
                              <span className="text-[9px] px-1.5 py-0.2 bg-[#8B1E24] text-white uppercase font-medium">
                                Owner
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-[#696159] mt-0.5">
                            {member.email}
                          </div>
                        </td>
                        <td className="p-3.5">
                          <span className="px-2.5 py-1 bg-[#FAF7F2] border border-[#E5E0D8] text-[#1A1A1A] text-[10px] uppercase font-semibold">
                            {member.role.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="p-3.5">
                          {member.role === 'super_admin' ? (
                            <span className="text-[#8C827A] text-[11px]">Direct Publish (Owner)</span>
                          ) : (
                            <button
                              onClick={() => {
                                toggleMemberApproval(member.id);
                                showToast(`Updated approval policy for ${member.name}`, 'info');
                              }}
                              className={`px-2.5 py-1 text-[10px] uppercase font-medium flex items-center gap-1.5 border transition-colors cursor-pointer ${
                                member.requireApproval
                                  ? 'bg-[#FDF6E9] border-[#F5E2BE] text-[#8C5E14]'
                                  : 'bg-[#EAF3ED] border-[#CDE3D5] text-[#1E5C35]'
                              }`}
                              title="Click to toggle approval requirement"
                            >
                              <span>
                                {member.requireApproval
                                  ? 'Approval Required'
                                  : 'Direct Publish'}
                              </span>
                            </button>
                          )}
                        </td>
                        <td className="p-3.5">
                          <span
                            className={`px-2 py-0.5 text-[10px] uppercase font-medium ${
                              member.status === 'active'
                                ? 'bg-[#EAF3ED] text-[#1E5C35] border border-[#CDE3D5]'
                                : 'bg-[#FAF7F2] text-[#696159] border border-[#E5E0D8]'
                            }`}
                          >
                            {member.status}
                          </span>
                        </td>
                        <td className="p-3.5 text-[#5C554E] text-[11px]">
                          {member.lastActive || member.invitedAt}
                        </td>
                        <td className="p-3.5 text-right font-sans">
                          <div className="inline-flex items-center gap-2">
                            {/* EDIT MEMBER ROLE BUTTON */}
                            <button
                              onClick={() => setEditingMember(member)}
                              className="px-2 py-1 bg-[#FAF7F2] hover:bg-[#8B1E24] hover:text-white border border-[#E8E2D9] text-[#1A1A1A] text-[11px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1"
                              title="Edit Member Role & Permissions"
                            >
                              <UserCog className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>

                            {member.role !== 'super_admin' && (
                              <button
                                onClick={() => {
                                  if (
                                    confirm(`Revoke admin access for ${member.name} (${member.email})?`)
                                  ) {
                                    removeTeamMember(member.id);
                                    showToast(`Access revoked for ${member.email}`, 'info');
                                  }
                                }}
                                className="p-1 bg-white hover:bg-red-50 border border-[#E8E2D9] hover:border-red-300 text-[#8C827A] hover:text-[#8B1E24] transition-colors cursor-pointer"
                                title="Revoke Whitelist Access"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: ORDERS & LOOM DISPATCH (WITH BULK & SINGLE LABEL PRINTING) */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E2D9] pb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#8B1E24] font-semibold block mb-1">
                    SITAPURA LOOM FULFILLMENT
                  </span>
                  <h2 className="font-sans text-2xl md:text-3xl text-[#1A1A1A] font-semibold tracking-tight">
                    Orders & Dispatch Slips
                  </h2>
                  <p className="text-xs text-[#5C554E] mt-1 font-light">
                    Track consignments, assign AWB codes, and print packing slips and shipping labels individually or in bulk.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrintSelectedOrders}
                    disabled={selectedOrderIds.length === 0}
                    className={`px-4 py-2.5 text-xs uppercase tracking-wider font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                      selectedOrderIds.length > 0
                        ? 'bg-[#8B1E24] hover:bg-[#70181E] text-white shadow-xs'
                        : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                    }`}
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Selected Labels ({selectedOrderIds.length})</span>
                  </button>
                </div>
              </div>

              {/* Table with Selection Checkboxes */}
              <div className="bg-white border border-[#E8E2D9] overflow-x-auto shadow-xs">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E8E2D9] text-[#8C827A] text-[10px] uppercase tracking-wider bg-[#FAF7F2]">
                      <th className="p-3.5 w-10">
                        <button
                          type="button"
                          onClick={toggleSelectAllOrders}
                          className="text-[#1A1A1A] hover:text-[#8B1E24] cursor-pointer"
                          title="Select All Orders"
                        >
                          {selectedOrderIds.length === orders.length && orders.length > 0 ? (
                            <CheckSquare className="w-4 h-4 text-[#8B1E24]" />
                          ) : (
                            <Square className="w-4 h-4 text-[#8C827A]" />
                          )}
                        </button>
                      </th>
                      <th className="p-3.5">Consignment ID</th>
                      <th className="p-3.5">Customer & Destination</th>
                      <th className="p-3.5">Garment Details</th>
                      <th className="p-3.5">Amount</th>
                      <th className="p-3.5">Status Update</th>
                      <th className="p-3.5">Tracking AWB Code</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EAE1]">
                    {orders.map((o) => {
                      const isSelected = selectedOrderIds.includes(o.id);
                      return (
                        <tr
                          key={o.id}
                          className={`hover:bg-[#FAF7F2] transition-colors ${
                            isSelected ? 'bg-[#FAF7F2]/80' : ''
                          }`}
                        >
                          <td className="p-3.5">
                            <button
                              type="button"
                              onClick={() => toggleSelectOrder(o.id)}
                              className="text-[#1A1A1A] cursor-pointer"
                            >
                              {isSelected ? (
                                <CheckSquare className="w-4 h-4 text-[#8B1E24]" />
                              ) : (
                                <Square className="w-4 h-4 text-neutral-300 hover:text-neutral-500" />
                              )}
                            </button>
                          </td>
                          <td className="p-3.5 text-[#8B1E24] font-semibold">{o.id}</td>
                          <td className="p-3.5">
                            <div className="font-medium text-[#1A1A1A]">{o.customerName || 'Online Client'}</div>
                            <div className="text-[11px] text-[#696159] mt-0.5">{o.cityStatePin || 'Jaipur, Rajasthan'}</div>
                            <div className="text-[10px] text-[#8C827A]">{o.customerPhone || '+91 9462593057'}</div>
                          </td>
                          <td className="p-3.5 font-sans">
                            <div className="font-medium text-[#1A1A1A]">{o.productName}</div>
                            <div className="text-[11px] text-[#696159] mt-0.5">
                              Size: <span className="font-medium text-[#1A1A1A]">{o.size}</span> &middot; SKU: {o.sku || 'ABH-CAT-01'}
                            </div>
                          </td>
                          <td className="p-3.5 font-semibold text-[#1A1A1A]">₹{o.totalAmount}</td>
                          <td className="p-3.5">
                            <select
                              value={o.status}
                              onChange={(e) => {
                                updateOrderStatus(o.id, e.target.value as CustomerOrder['status']);
                                showToast(`Order ${o.id} status updated to ${e.target.value}`, 'success');
                              }}
                              className="bg-white border border-[#DCD5C9] px-2.5 py-1.5 text-xs text-[#1A1A1A] outline-none cursor-pointer"
                            >
                              <option value="Confirmed">Confirmed</option>
                              <option value="Sitapura Loom Dispatch">Sitapura Loom Dispatch</option>
                              <option value="In Transit">In Transit</option>
                              <option value="Delivered">Delivered</option>
                            </select>
                          </td>
                          <td className="p-3.5">
                            <input
                              type="text"
                              defaultValue={o.awb || ''}
                              onBlur={(e) => {
                                if (e.target.value !== o.awb) {
                                  updateOrderStatus(o.id, o.status, e.target.value);
                                  showToast(`AWB for ${o.id} updated!`, 'info');
                                }
                              }}
                              placeholder="Assign AWB..."
                              className="bg-[#FAF7F2] border border-[#E5E0D8] px-2.5 py-1 text-xs text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                            />
                          </td>
                          <td className="p-3.5 text-right">
                            <button
                              onClick={() => handlePrintSingleOrder(o)}
                              className="px-2.5 py-1.5 bg-[#FAF7F2] hover:bg-[#8B1E24] hover:text-white border border-[#E8E2D9] text-[#1A1A1A] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                              title="Print Shipping Label & Packing Slip"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>Print Slip</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: B2B EXPORT LEADS */}
          {activeTab === 'b2b' && (
            <div className="space-y-6">
              <div className="border-b border-[#E8E2D9] pb-5">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8B1E24] font-semibold block mb-1">
                  GLOBAL CLIENT DESK
                </span>
                <h2 className="font-sans text-2xl md:text-3xl text-[#1A1A1A] font-semibold tracking-tight">
                  B2B Wholesale & Export Inquiries
                </h2>
                <p className="text-xs text-[#5C554E] mt-1 font-light">
                  Incoming wholesale partnerships, distributor proposals, and private labeling requests submitted via Contact & Enquiry.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {b2bInquiries.map((lead) => (
                  <div
                    key={lead.id}
                    className="bg-white border border-[#E8E2D9] p-6 space-y-3 shadow-xs"
                  >
                    <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-3">
                      <div>
                        <span className="text-[10px] text-[#8B1E24] font-semibold">{lead.id}</span>
                        <h3 className="font-sans text-base text-[#1A1A1A] font-semibold mt-0.5">
                          {lead.companyName}
                        </h3>
                        <p className="text-[11px] text-[#696159]">{lead.countryCity}</p>
                      </div>

                      <select
                        value={lead.status}
                        onChange={(e) => {
                          updateB2BStatus(lead.id, e.target.value as B2BInquiryItem['status']);
                          showToast(`Lead ${lead.id} moved to ${e.target.value}`, 'info');
                        }}
                        className="bg-[#FAF7F2] border border-[#DCD5C9] px-2.5 py-1 text-xs text-[#1A1A1A] outline-none cursor-pointer"
                      >
                        <option value="new">New Lead</option>
                        <option value="contacted">Contacted</option>
                        <option value="samples_sent">Samples Sent</option>
                        <option value="negotiating">Negotiating</option>
                        <option value="closed">Closed Deal</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-[#FAF7F2] p-2.5 border border-[#E8E2D9]">
                        <span className="text-[10px] text-[#8C827A] uppercase block font-semibold">Type</span>
                        <span className="text-[#1A1A1A] font-medium">{lead.businessType}</span>
                      </div>
                      <div className="bg-[#FAF7F2] p-2.5 border border-[#E8E2D9]">
                        <span className="text-[10px] text-[#8C827A] uppercase block font-semibold">MOQ</span>
                        <span className="text-[#1A1A1A] font-medium">{lead.moq}</span>
                      </div>
                      <div className="bg-[#FAF7F2] p-2.5 border border-[#E8E2D9]">
                        <span className="text-[10px] text-[#8C827A] uppercase block font-semibold">Capacity</span>
                        <span className="text-[#1A1A1A] font-medium">{lead.monthlyCapacity || 'N/A'}</span>
                      </div>
                      <div className="bg-[#FAF7F2] p-2.5 border border-[#E8E2D9]">
                        <span className="text-[10px] text-[#8C827A] uppercase block font-semibold">Branding</span>
                        <span className="text-[#1A1A1A] font-medium">{lead.customBranding || 'Standard'}</span>
                      </div>
                    </div>

                    {lead.notes && (
                      <p className="text-xs text-[#5C554E] bg-[#FAF7F2] p-3 border border-[#E8E2D9] leading-relaxed italic">
                        &ldquo;{lead.notes}&rdquo;
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-[#F0EAE1] text-xs">
                      <div className="text-[#696159]">
                        {lead.email} &middot; {lead.phone}
                      </div>
                      <a
                        href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#8B1E24] hover:underline flex items-center gap-1 text-[11px] font-medium"
                      >
                        <span>WhatsApp Client</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: BANNERS, ANNOUNCEMENTS & COUPONS */}
          {activeTab === 'marketing' && (
            <div className="space-y-8">
              <div className="border-b border-[#E8E2D9] pb-5">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8B1E24] font-semibold block mb-1">
                  PROMOTIONS & STOREFRONT COPY
                </span>
                <h2 className="font-sans text-2xl md:text-3xl text-[#1A1A1A] font-semibold tracking-tight">
                  Marketing, Announcements & Coupons
                </h2>
                <p className="text-xs text-[#5C554E] mt-1 font-light">
                  Customize the top marquee banner bar and configure promotional discount vouchers.
                </p>
              </div>

              {/* Announcement Bar Editor */}
              <div className="bg-white border border-[#E8E2D9] p-6 space-y-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs uppercase tracking-[0.16em] text-[#1A1A1A] font-semibold flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-[#8B1E24]" />
                    <span>Top Marquee Announcement Messages</span>
                  </h3>
                  <button
                    onClick={() =>
                      setEditableAnnouncements([...editableAnnouncements, 'NEW PROMOTIONAL ANNOUNCEMENT'])
                    }
                    className="text-xs text-[#8B1E24] hover:underline flex items-center gap-1 font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Slide</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {editableAnnouncements.map((text, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-xs text-[#8C827A] w-5 font-semibold">{idx + 1}.</span>
                      <input
                        type="text"
                        value={text}
                        onChange={(e) => {
                          const updated = [...editableAnnouncements];
                          updated[idx] = e.target.value;
                          setEditableAnnouncements(updated);
                        }}
                        className="flex-1 bg-[#FAF7F2] border border-[#E8E2D9] focus:border-[#8B1E24] px-3.5 py-2 text-xs text-[#1A1A1A] outline-none"
                      />
                      <button
                        onClick={() => {
                          const updated = editableAnnouncements.filter((_, i) => i !== idx);
                          setEditableAnnouncements(updated);
                        }}
                        className="p-2 text-[#8C827A] hover:text-[#8B1E24] cursor-pointer"
                        title="Remove Slide"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleAnnouncementsSave}
                  className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#8B1E24] text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors shadow-xs cursor-pointer"
                >
                  Save Announcement Bar
                </button>
              </div>

              {/* Promotional Coupons */}
              <div className="bg-white border border-[#E8E2D9] p-6 space-y-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs uppercase tracking-[0.16em] text-[#1A1A1A] font-semibold flex items-center gap-2">
                    <Tag className="w-4 h-4 text-[#8B1E24]" />
                    <span>Promotional Discount Coupons</span>
                  </h3>
                  <button
                    onClick={() => setIsAddCouponOpen(true)}
                    className="px-4 py-2 bg-[#8B1E24] hover:bg-[#70181E] text-white text-xs uppercase tracking-wider font-medium flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create Coupon</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {coupons.map((coupon) => (
                    <div
                      key={coupon.code}
                      className="bg-[#FAF7F2] border border-[#E8E2D9] p-4 space-y-2 relative"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#1A1A1A] tracking-wider">
                          {coupon.code}
                        </span>
                        <button
                          onClick={() => {
                            toggleCoupon(coupon.code);
                            showToast(
                              `Coupon ${coupon.code} ${coupon.isActive ? 'deactivated' : 'activated'}`,
                              'info'
                            );
                          }}
                          className={`px-2 py-0.5 text-[9px] uppercase font-medium cursor-pointer ${
                            coupon.isActive
                              ? 'bg-[#EAF3ED] text-[#1E5C35] border border-[#CDE3D5]'
                              : 'bg-neutral-200 text-neutral-600'
                          }`}
                        >
                          {coupon.isActive ? 'Active' : 'Disabled'}
                        </button>
                      </div>

                      <div className="text-xs text-[#8B1E24] font-medium">
                        {coupon.discountType === 'percentage'
                          ? `${coupon.discountValue}% OFF`
                          : `₹${coupon.discountValue} FLAT OFF`}
                        <span className="text-[#696159] text-[11px] block mt-0.5">
                          Min. Order: ₹{coupon.minOrderValue}
                        </span>
                      </div>

                      <p className="text-[11px] text-[#5C554E] font-light">{coupon.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: ATELIER SETTINGS */}
          {activeTab === 'settings' && isSuperAdmin && (
            <div className="space-y-6 max-w-2xl">
              <div className="border-b border-[#E8E2D9] pb-5">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8B1E24] font-semibold block mb-1">
                  ENTERPRISE DATA
                </span>
                <h2 className="font-sans text-2xl md:text-3xl text-[#1A1A1A] font-semibold tracking-tight">
                  Atelier & Headquarters Configurations
                </h2>
                <p className="text-xs text-[#5C554E] mt-1 font-light">
                  Configure Jaipur Sitapura headquarters data, official contacts, and customer care lines.
                </p>
              </div>

              <div className="bg-white border border-[#E8E2D9] p-6 space-y-4 text-xs shadow-xs">
                <div>
                  <label className="block text-[#696159] mb-1 uppercase text-[10px] font-semibold">
                    Brand / Storefront Name
                  </label>
                  <input
                    type="text"
                    defaultValue={siteSettings.storeName}
                    onBlur={(e) => updateSiteSettings({ storeName: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                  />
                </div>

                <div>
                  <label className="block text-[#696159] mb-1 uppercase text-[10px] font-semibold">
                    Legal Entity Name
                  </label>
                  <input
                    type="text"
                    defaultValue={siteSettings.legalEntity}
                    onBlur={(e) => updateSiteSettings({ legalEntity: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                  />
                </div>

                <div>
                  <label className="block text-[#696159] mb-1 uppercase text-[10px] font-semibold">
                    Sitapura Atelier HQ Address
                  </label>
                  <input
                    type="text"
                    defaultValue={siteSettings.atelierAddress}
                    onBlur={(e) => updateSiteSettings({ atelierAddress: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#696159] mb-1 uppercase text-[10px] font-semibold">
                      Customer Care Phone
                    </label>
                    <input
                      type="text"
                      defaultValue={siteSettings.phone}
                      onBlur={(e) => updateSiteSettings({ phone: e.target.value })}
                      className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#696159] mb-1 uppercase text-[10px] font-semibold">
                      Official Contact Email
                    </label>
                    <input
                      type="email"
                      defaultValue={siteSettings.email}
                      onBlur={(e) => updateSiteSettings({ email: e.target.value })}
                      className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#696159] mb-1 uppercase text-[10px] font-semibold">
                    Free Shipping Threshold (₹)
                  </label>
                  <input
                    type="number"
                    defaultValue={siteSettings.freeShippingAbove}
                    onBlur={(e) =>
                      updateSiteSettings({ freeShippingAbove: Number(e.target.value) })
                    }
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => showToast('Atelier settings updated successfully!', 'success')}
                  className="px-5 py-3 bg-[#1A1A1A] hover:bg-[#8B1E24] text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors shadow-xs cursor-pointer"
                >
                  Save Atelier Configurations
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ========================================================
          MODALS SECTION: PRODUCT ADD/EDIT, MEMBER EDIT, PRINTING
          ======================================================== */}

      {/* MODAL 1: ADD NEW GARMENT (WITH PHOTO PICKER & SIZES) */}
      {isAddProductOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2D9] max-w-2xl w-full p-6 sm:p-8 space-y-4 max-h-[92vh] overflow-y-auto shadow-lg">
            <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-3.5">
              <div>
                <h3 className="font-sans text-xl text-[#1A1A1A] font-semibold tracking-tight">Add New Garment Style</h3>
                <p className="text-[11px] text-[#696159]">Upload photo, choose preset imagery, and specify sizing.</p>
              </div>
              <button
                onClick={() => setIsAddProductOpen(false)}
                className="text-[#8C827A] hover:text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProductSubmit} className="space-y-4 text-xs">
              {/* PHOTO UPLOAD & PREVIEW */}
              <div className="bg-[#FAF7F2] border border-[#E8E2D9] p-4.5 rounded-sm space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#8B1E24]/10 text-[#8B1E24] flex items-center justify-center">
                      <Upload className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-[0.06em] font-semibold text-[#1A1A1A] block">
                        Garment Photography
                      </span>
                      <span className="text-[11px] text-[#696159]">
                        Upload original photo from your device gallery, computer, or phone
                      </span>
                    </div>
                  </div>
                  {newProductForm.image.startsWith('data:') && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-medium rounded-full">
                      <Check className="w-3 h-3 text-emerald-600" />
                      Uploaded
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  {/* Active Photo Preview */}
                  <div className="sm:col-span-4 flex flex-col items-center">
                    <div className="w-28 h-38 sm:w-32 sm:h-44 relative bg-white border-2 border-[#8B1E24] rounded-sm overflow-hidden shadow-xs">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={newProductForm.image}
                        alt="Selected Garment Photo"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-1.5 left-1.5 bg-[#8B1E24] text-white text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-xs shadow-xs">
                        Active
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => addFileInputRef.current?.click()}
                      className="mt-2 text-[11px] text-[#8B1E24] hover:underline font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="w-3 h-3" />
                      <span>Change Photo</span>
                    </button>
                  </div>

                  {/* Real Upload Trigger / Drag & Drop Area */}
                  <div className="sm:col-span-8 space-y-3">
                    <input
                      type="file"
                      ref={addFileInputRef}
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, false)}
                      className="hidden"
                    />

                    <div
                      onClick={() => addFileInputRef.current?.click()}
                      onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleFileDirect(e.dataTransfer.files[0], false);
                        }
                      }}
                      className="border-2 border-dashed border-[#D9D2C9] hover:border-[#8B1E24] bg-white hover:bg-[#FDFBF7] p-4.5 rounded-sm text-center cursor-pointer transition-all group flex flex-col items-center justify-center shadow-2xs"
                    >
                      <div className="w-10 h-10 rounded-full bg-[#FAF7F2] group-hover:bg-[#8B1E24]/10 text-[#8B1E24] flex items-center justify-center mb-1.5 transition-colors">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div className="text-xs font-semibold text-[#1A1A1A] group-hover:text-[#8B1E24] transition-colors">
                        Upload Photo from Device / Gallery
                      </div>
                      <p className="text-[11px] text-[#736B63] mt-0.5">
                        Click to select image from your phone or PC (PNG, JPG, WEBP)
                      </p>
                    </div>

                    {/* Preset Swatches Archive */}
                    <div className="pt-0.5">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-medium text-[#5C554E]">
                          Or choose from Jaipur Atelier Studio Presets:
                        </span>
                      </div>
                      <div className="grid grid-cols-6 gap-1.5">
                        {CATALOG_PRESETS.slice(0, 6).map((presetUrl) => (
                          <button
                            key={presetUrl}
                            type="button"
                            onClick={() => setNewProductForm({ ...newProductForm, image: presetUrl })}
                            className={`aspect-[3/4] relative bg-white border rounded-xs cursor-pointer overflow-hidden transition-all ${
                              newProductForm.image === presetUrl
                                ? 'border-[#8B1E24] ring-2 ring-[#8B1E24]/40 shadow-xs'
                                : 'border-[#E8E2D9] hover:border-neutral-500 opacity-80 hover:opacity-100'
                            }`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={presetUrl}
                              alt="Preset"
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Garment Basic Info */}
              <div>
                <label className="block text-[#696159] mb-1 uppercase text-[10px] tracking-wider font-semibold">
                  Garment Name
                </label>
                <input
                  type="text"
                  required
                  value={newProductForm.name}
                  onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                  placeholder="e.g. Sanganeri Indigo Tiered Anarkali Dress"
                  className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#696159] mb-1 uppercase text-[10px] tracking-wider font-semibold">
                    SKU Code
                  </label>
                  <input
                    type="text"
                    value={newProductForm.sku}
                    onChange={(e) => setNewProductForm({ ...newProductForm, sku: e.target.value })}
                    placeholder="ABH-5042"
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                  />
                </div>
                <div>
                  <label className="block text-[#696159] mb-1 uppercase text-[10px] tracking-wider font-semibold">
                    Category
                  </label>
                  <select
                    value={newProductForm.category}
                    onChange={(e) =>
                      setNewProductForm({
                        ...newProductForm,
                        category: e.target.value as CategorySlug,
                      })
                    }
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24] cursor-pointer"
                  >
                    <option value="kurtas-kurtis">Kurtas & Kurtis</option>
                    <option value="ethnic-sets">Ethnic Sets with Dupatta</option>
                    <option value="co-ord-sets">Festive Co-ord Sets</option>
                    <option value="dresses">Ethnic Fusion Dresses</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#696159] mb-1 uppercase text-[10px] tracking-wider font-semibold">
                    Sale Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={newProductForm.price}
                    onChange={(e) =>
                      setNewProductForm({ ...newProductForm, price: Number(e.target.value) })
                    }
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                  />
                </div>
                <div>
                  <label className="block text-[#696159] mb-1 uppercase text-[10px] tracking-wider font-semibold">
                    Original Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={newProductForm.originalPrice}
                    onChange={(e) =>
                      setNewProductForm({
                        ...newProductForm,
                        originalPrice: Number(e.target.value),
                      })
                    }
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#696159] mb-1 uppercase text-[10px] tracking-wider font-semibold">
                    Fabric & Weave
                  </label>
                  <input
                    type="text"
                    value={newProductForm.fabric}
                    onChange={(e) => setNewProductForm({ ...newProductForm, fabric: e.target.value })}
                    placeholder="100% Pure Mulmul Cotton"
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                  />
                </div>
                <div>
                  <label className="block text-[#696159] mb-1 uppercase text-[10px] tracking-wider font-semibold">
                    Silhouette Fit
                  </label>
                  <input
                    type="text"
                    value={newProductForm.fit}
                    onChange={(e) => setNewProductForm({ ...newProductForm, fit: e.target.value })}
                    placeholder="Relaxed Bohemian Fit"
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                  />
                </div>
              </div>

              {/* SIZES MULTI-SELECT CHECKBOXES */}
              <div>
                <label className="block text-[#696159] mb-1.5 uppercase text-[10px] tracking-wider font-semibold">
                  Available Sizing Options
                </label>
                <div className="flex items-center gap-2">
                  {ALL_SIZES.map((sz) => {
                    const hasSize = newProductForm.sizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => {
                          const updated = hasSize
                            ? newProductForm.sizes.filter((s) => s !== sz)
                            : [...newProductForm.sizes, sz];
                          setNewProductForm({ ...newProductForm, sizes: updated });
                        }}
                        className={`px-3 py-1.5 border text-xs font-medium cursor-pointer transition-colors ${
                          hasSize
                            ? 'bg-[#8B1E24] text-white border-[#8B1E24]'
                            : 'bg-[#FAF7F2] text-[#5C554E] border-[#E8E2D9] hover:border-black'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[#696159] mb-1 uppercase text-[10px] tracking-wider font-semibold">
                  Product Narrative Description
                </label>
                <textarea
                  rows={2}
                  value={newProductForm.description}
                  onChange={(e) => setNewProductForm({ ...newProductForm, description: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                />
              </div>

              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newProductForm.inStock}
                    onChange={(e) =>
                      setNewProductForm({ ...newProductForm, inStock: e.target.checked })
                    }
                  />
                  <span className="text-[#1A1A1A] font-medium">Mark In Stock</span>
                </label>
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-[#F0EAE1]">
                <button
                  type="button"
                  onClick={() => setIsAddProductOpen(false)}
                  className="px-4 py-2.5 bg-white border border-[#DCD5C9] text-[#1A1A1A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#8B1E24] hover:bg-[#70181E] text-white font-medium cursor-pointer transition-colors shadow-xs"
                >
                  {isSuperAdmin ? 'Publish Live' : 'Submit for Super Admin Approval'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: EDIT EXISTING GARMENT (PHOTOS + DETAILS) */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2D9] max-w-2xl w-full p-6 sm:p-8 space-y-4 max-h-[92vh] overflow-y-auto shadow-lg">
            <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-3.5">
              <div>
                <h3 className="font-sans text-xl text-[#1A1A1A] font-semibold tracking-tight">Edit Garment & Photography</h3>
                <p className="text-[11px] text-[#696159] font-light">
                  Update photography, SKU, pricing, fabric, and stock status.
                </p>
              </div>
              <button
                onClick={() => setEditingProduct(null)}
                className="text-[#8C827A] hover:text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditProductSubmit} className="space-y-4 text-xs">
              {/* PHOTO UPLOAD & PREVIEW FOR EDIT */}
              <div className="bg-[#FAF7F2] border border-[#E8E2D9] p-4.5 rounded-sm space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#8B1E24]/10 text-[#8B1E24] flex items-center justify-center">
                      <Upload className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-[0.06em] font-semibold text-[#1A1A1A] block">
                        Garment Photography
                      </span>
                      <span className="text-[11px] text-[#696159]">
                        Upload new photo from your phone gallery or computer
                      </span>
                    </div>
                  </div>
                  {editingProduct.images[0]?.startsWith('data:') && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-medium rounded-full">
                      <Check className="w-3 h-3 text-emerald-600" />
                      Uploaded
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  {/* Active Photo Preview */}
                  <div className="sm:col-span-4 flex flex-col items-center">
                    <div className="w-28 h-38 sm:w-32 sm:h-44 relative bg-white border-2 border-[#8B1E24] rounded-sm overflow-hidden shadow-xs">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={editingProduct.images[0] || '/brand_assets/catalog_01.jpg'}
                        alt="Active Garment Photo"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-1.5 left-1.5 bg-[#8B1E24] text-white text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-xs shadow-xs">
                        Active
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => editFileInputRef.current?.click()}
                      className="mt-2 text-[11px] text-[#8B1E24] hover:underline font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="w-3 h-3" />
                      <span>Change Photo</span>
                    </button>
                  </div>

                  {/* Real Upload Trigger / Drag & Drop Area */}
                  <div className="sm:col-span-8 space-y-3">
                    <input
                      type="file"
                      ref={editFileInputRef}
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, true)}
                      className="hidden"
                    />

                    <div
                      onClick={() => editFileInputRef.current?.click()}
                      onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleFileDirect(e.dataTransfer.files[0], true);
                        }
                      }}
                      className="border-2 border-dashed border-[#D9D2C9] hover:border-[#8B1E24] bg-white hover:bg-[#FDFBF7] p-4.5 rounded-sm text-center cursor-pointer transition-all group flex flex-col items-center justify-center shadow-2xs"
                    >
                      <div className="w-10 h-10 rounded-full bg-[#FAF7F2] group-hover:bg-[#8B1E24]/10 text-[#8B1E24] flex items-center justify-center mb-1.5 transition-colors">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div className="text-xs font-semibold text-[#1A1A1A] group-hover:text-[#8B1E24] transition-colors">
                        Upload Photo from Device / Gallery
                      </div>
                      <p className="text-[11px] text-[#736B63] mt-0.5">
                        Click to select image from your phone or PC (PNG, JPG, WEBP)
                      </p>
                    </div>

                    {/* Preset Swatches Archive */}
                    <div className="pt-0.5">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-medium text-[#5C554E]">
                          Or choose from Jaipur Atelier Studio Presets:
                        </span>
                      </div>
                      <div className="grid grid-cols-6 gap-1.5">
                        {CATALOG_PRESETS.slice(0, 6).map((presetUrl) => (
                          <button
                            key={presetUrl}
                            type="button"
                            onClick={() =>
                              setEditingProduct({
                                ...editingProduct,
                                images: [presetUrl, ...(editingProduct.images.slice(1) || [])],
                              })
                            }
                            className={`aspect-[3/4] relative bg-white border rounded-xs cursor-pointer overflow-hidden transition-all ${
                              editingProduct.images[0] === presetUrl
                                ? 'border-[#8B1E24] ring-2 ring-[#8B1E24]/40 shadow-xs'
                                : 'border-[#E8E2D9] hover:border-neutral-500 opacity-80 hover:opacity-100'
                            }`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={presetUrl}
                              alt="Preset"
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Name & SKU */}
              <div>
                <label className="block text-[#696159] mb-1 font-medium">Garment Title</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#696159] mb-1 font-medium">SKU</label>
                  <input
                    type="text"
                    value={editingProduct.sku}
                    onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#696159] mb-1 font-medium">Category</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value as CategorySlug,
                      })
                    }
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none cursor-pointer"
                  >
                    <option value="kurtas-kurtis">Kurtas & Kurtis</option>
                    <option value="ethnic-sets">Ethnic Sets with Dupatta</option>
                    <option value="co-ord-sets">Festive Co-ord Sets</option>
                    <option value="dresses">Ethnic Fusion Dresses</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#696159] mb-1 font-medium">Sale Price (₹)</label>
                  <input
                    type="number"
                    value={editingProduct.price}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, price: Number(e.target.value) })
                    }
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#696159] mb-1 font-medium">Original Price (₹)</label>
                  <input
                    type="number"
                    value={editingProduct.originalPrice}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        originalPrice: Number(e.target.value),
                      })
                    }
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#696159] mb-1 font-medium">Fabric & Craft</label>
                  <input
                    type="text"
                    value={editingProduct.fabric}
                    onChange={(e) => setEditingProduct({ ...editingProduct, fabric: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#696159] mb-1 font-medium">Fit & Cut</label>
                  <input
                    type="text"
                    value={editingProduct.fit || 'Regular Fit'}
                    onChange={(e) => setEditingProduct({ ...editingProduct, fit: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                  />
                </div>
              </div>

              {/* SIZES MULTI-SELECT CHECKBOXES */}
              <div>
                <label className="block text-[#696159] mb-1.5 uppercase text-[10px] tracking-wider font-semibold">
                  Sizes Available for Order
                </label>
                <div className="flex items-center gap-2">
                  {ALL_SIZES.map((sz) => {
                    const hasSize = (editingProduct.sizes || []).includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => {
                          const updated = hasSize
                            ? (editingProduct.sizes || []).filter((s) => s !== sz)
                            : [...(editingProduct.sizes || []), sz];
                          setEditingProduct({ ...editingProduct, sizes: updated });
                        }}
                        className={`px-3 py-1.5 border text-xs font-medium cursor-pointer transition-colors ${
                          hasSize
                            ? 'bg-[#8B1E24] text-white border-[#8B1E24]'
                            : 'bg-[#FAF7F2] text-[#5C554E] border-[#E8E2D9] hover:border-black'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[#696159] mb-1 font-medium">Description</label>
                <textarea
                  rows={2}
                  value={editingProduct.description || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={editingProduct.inStock}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, inStock: e.target.checked })
                  }
                />
                <span className="text-[#1A1A1A] font-medium">Mark In Stock</span>
              </label>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-[#F0EAE1]">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2.5 bg-white border border-[#DCD5C9] text-[#1A1A1A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#8B1E24] hover:bg-[#70181E] text-white font-medium cursor-pointer transition-colors shadow-xs"
                >
                  {isSuperAdmin ? 'Save Changes Live' : 'Submit for Super Admin Approval'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: EDIT TEAM MEMBER (NAME, EMAIL, ROLE, APPROVAL POLICY) */}
      {editingMember && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2D9] max-w-md w-full p-6 sm:p-8 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-3">
              <div>
                <h3 className="font-sans text-xl text-[#1A1A1A] font-semibold tracking-tight">Edit Team Member</h3>
                <p className="text-[11px] text-[#696159]">Modify roles, permissions, and approval requirements.</p>
              </div>
              <button
                onClick={() => setEditingMember(null)}
                className="text-[#8C827A] hover:text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditMemberSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[#696159] mb-1 font-medium">Full Name</label>
                <input
                  type="text"
                  required
                  value={editingMember.name}
                  onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                />
              </div>

              <div>
                <label className="block text-[#696159] mb-1 font-medium">Email Address</label>
                <input
                  type="email"
                  required
                  value={editingMember.email}
                  onChange={(e) => setEditingMember({ ...editingMember, email: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                />
              </div>

              <div>
                <label className="block text-[#696159] mb-1 font-medium">Assigned Role</label>
                <select
                  value={editingMember.role}
                  onChange={(e) =>
                    setEditingMember({ ...editingMember, role: e.target.value as AdminRole })
                  }
                  className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none cursor-pointer"
                >
                  <option value="super_admin">Super Admin (All Privileges)</option>
                  <option value="catalog_manager">Catalog Manager (Products & Inventory)</option>
                  <option value="order_manager">Order Manager (Fulfillment & B2B Leads)</option>
                  <option value="marketing_manager">Marketing Manager (Coupons & Banners)</option>
                </select>
              </div>

              <div>
                <label className="block text-[#696159] mb-1 font-medium">Account Status</label>
                <select
                  value={editingMember.status}
                  onChange={(e) =>
                    setEditingMember({
                      ...editingMember,
                      status: e.target.value as TeamMember['status'],
                    })
                  }
                  className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none cursor-pointer"
                >
                  <option value="active">Active (Access Allowed)</option>
                  <option value="invited">Invited (Awaiting Initial Login)</option>
                  <option value="suspended">Suspended (Access Temporarily Blocked)</option>
                </select>
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer bg-[#FAF7F2] p-3.5 border border-[#E8E2D9]">
                  <input
                    type="checkbox"
                    checked={editingMember.requireApproval}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, requireApproval: e.target.checked })
                    }
                    className="mt-0.5"
                  />
                  <div>
                    <span className="font-semibold text-[#1A1A1A] block">
                      Require Super Admin Approval
                    </span>
                    <span className="text-[11px] text-[#696159] font-light">
                      When checked, changes made by this user will be sent to Sanjay Udaiwal before going live.
                    </span>
                  </div>
                </label>
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-[#F0EAE1]">
                <button
                  type="button"
                  onClick={() => setEditingMember(null)}
                  className="px-4 py-2.5 bg-white border border-[#DCD5C9] text-[#1A1A1A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#8B1E24] hover:bg-[#70181E] text-white font-medium cursor-pointer transition-colors shadow-xs"
                >
                  Save Member Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: INVITE TEAM MEMBER */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2D9] max-w-md w-full p-6 sm:p-8 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-3">
              <h3 className="font-sans text-xl text-[#1A1A1A] font-semibold tracking-tight">Invite Atelier Member</h3>
              <button
                onClick={() => {
                  setIsInviteModalOpen(false);
                  setGeneratedInviteLink('');
                }}
                className="text-[#8C827A] hover:text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {generatedInviteLink ? (
              <div className="space-y-4">
                <div className="p-3.5 bg-[#EAF3ED] border border-[#CDE3D5] text-[#1E5C35] text-xs leading-relaxed font-medium">
                  Team member successfully whitelisted! Share this secure direct login link with them:
                </div>

                <div className="flex items-center gap-2 bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-xs text-[#1A1A1A]">
                  <input
                    type="text"
                    readOnly
                    value={generatedInviteLink}
                    className="bg-transparent flex-1 outline-none text-[#1A1A1A]"
                  />
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedInviteLink);
                      showToast('Copied invitation link to clipboard!', 'success');
                    }}
                    className="p-1.5 hover:bg-neutral-200 text-[#8B1E24] cursor-pointer"
                    title="Copy Link"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    setIsInviteModalOpen(false);
                    setGeneratedInviteLink('');
                  }}
                  className="w-full py-2.5 bg-[#1A1A1A] text-white text-xs uppercase tracking-wider font-medium cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleInviteSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-[#696159] mb-1 font-medium">Full Name</label>
                  <input
                    type="text"
                    required
                    value={inviteForm.name}
                    onChange={(e) => setInviteForm({ ...inviteForm, name: e.target.value })}
                    placeholder="e.g. Radhika Sharma"
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                  />
                </div>

                <div>
                  <label className="block text-[#696159] mb-1 font-medium">Email Address</label>
                  <input
                    type="email"
                    required
                    value={inviteForm.email}
                    onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                    placeholder="radhika@abhivyakti.com"
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
                  />
                </div>

                <div>
                  <label className="block text-[#696159] mb-1 font-medium">Assigned Role</label>
                  <select
                    value={inviteForm.role}
                    onChange={(e) =>
                      setInviteForm({ ...inviteForm, role: e.target.value as AdminRole })
                    }
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none focus:border-[#8B1E24] cursor-pointer"
                  >
                    <option value="catalog_manager">Catalog Manager (Products & Inventory)</option>
                    <option value="order_manager">Order Manager (Fulfillment & B2B Leads)</option>
                    <option value="marketing_manager">Marketing Manager (Coupons & Banners)</option>
                  </select>
                </div>

                <div className="pt-2">
                  <label className="flex items-start gap-2.5 cursor-pointer bg-[#FAF7F2] p-3.5 border border-[#E8E2D9]">
                    <input
                      type="checkbox"
                      checked={inviteForm.requireApproval}
                      onChange={(e) =>
                        setInviteForm({ ...inviteForm, requireApproval: e.target.checked })
                      }
                      className="mt-0.5"
                    />
                    <div>
                      <span className="font-semibold text-[#1A1A1A] block">
                        Require Super Admin Approval
                      </span>
                      <span className="text-[11px] text-[#696159] font-light">
                        When enabled, all edits, additions, and deletions by this user must be approved
                        by Sanjay Udaiwal before going live.
                      </span>
                    </div>
                  </label>
                </div>

                <div className="flex justify-end gap-2.5 pt-4 border-t border-[#F0EAE1]">
                  <button
                    type="button"
                    onClick={() => setIsInviteModalOpen(false)}
                    className="px-4 py-2.5 bg-white border border-[#DCD5C9] text-[#1A1A1A] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#8B1E24] hover:bg-[#70181E] text-white font-medium cursor-pointer transition-colors shadow-xs"
                  >
                    Generate Whitelist Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL 5: CREATE COUPON */}
      {isAddCouponOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2D9] max-w-md w-full p-6 sm:p-8 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-3">
              <h3 className="font-sans text-xl text-[#1A1A1A] font-semibold tracking-tight">Create Promo Coupon</h3>
              <button
                onClick={() => setIsAddCouponOpen(false)}
                className="text-[#8C827A] hover:text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCouponSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[#696159] mb-1 font-medium">Coupon Code</label>
                <input
                  type="text"
                  required
                  value={couponForm.code}
                  onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value })}
                  placeholder="e.g. SITAPURA20"
                  className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none uppercase font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#696159] mb-1 font-medium">Discount Type</label>
                  <select
                    value={couponForm.discountType}
                    onChange={(e) =>
                      setCouponForm({
                        ...couponForm,
                        discountType: e.target.value as 'percentage' | 'flat',
                      })
                    }
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none cursor-pointer"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="flat">Flat Rupees (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#696159] mb-1 font-medium">Discount Value</label>
                  <input
                    type="number"
                    required
                    value={couponForm.discountValue}
                    onChange={(e) =>
                      setCouponForm({ ...couponForm, discountValue: Number(e.target.value) })
                    }
                    className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#696159] mb-1 font-medium">Minimum Order Value (₹)</label>
                <input
                  type="number"
                  value={couponForm.minOrderValue}
                  onChange={(e) =>
                    setCouponForm({ ...couponForm, minOrderValue: Number(e.target.value) })
                  }
                  className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                />
              </div>

              <div>
                <label className="block text-[#696159] mb-1 font-medium">Description</label>
                <input
                  type="text"
                  value={couponForm.description}
                  onChange={(e) => setCouponForm({ ...couponForm, description: e.target.value })}
                  placeholder="e.g. 20% off for festive wedding shopping"
                  className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-2.5 text-[#1A1A1A] outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-[#F0EAE1]">
                <button
                  type="button"
                  onClick={() => setIsAddCouponOpen(false)}
                  className="px-4 py-2.5 bg-white border border-[#DCD5C9] text-[#1A1A1A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#8B1E24] hover:bg-[#70181E] text-white font-medium cursor-pointer transition-colors shadow-xs"
                >
                  {isSuperAdmin ? 'Activate Coupon' : 'Submit for Super Admin Approval'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 6: PRINT SHIPPING LABELS & PACKING SLIPS */}
      {isPrintModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2D9] max-w-3xl w-full p-6 sm:p-8 space-y-6 max-h-[92vh] overflow-y-auto shadow-2xl">
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-4">
              <div>
                <h3 className="font-sans text-xl text-[#1A1A1A] font-semibold tracking-tight flex items-center gap-2">
                  <Printer className="w-5 h-5 text-[#8B1E24]" />
                  <span>Dispatch Shipping Labels & Manifest ({ordersToPrint.length})</span>
                </h3>
                <p className="text-xs text-[#5C554E] font-light">
                  Ready to print for Sitapura loom dispatch & courier consignment.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-[#8B1E24] hover:bg-[#70181E] text-white text-xs uppercase tracking-wider font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print All Labels (Ctrl+P)</span>
                </button>
                <button
                  onClick={() => setIsPrintModalOpen(false)}
                  className="p-1.5 text-[#8C827A] hover:text-[#1A1A1A] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable Labels Container */}
            <div className="space-y-6">
              {ordersToPrint.map((order) => (
                <div
                  key={order.id}
                  className="border-2 border-dashed border-[#1A1A1A] p-6 bg-white space-y-4 page-break-after"
                >
                  {/* Label Header */}
                  <div className="flex items-start justify-between border-b border-[#1A1A1A] pb-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 shrink-0">
                        <Image
                          src="/brand_assets/logo.png"
                          alt="Abhivyakti India Logo"
                          fill
                          sizes="40px"
                          className="object-contain"
                        />
                      </div>
                      <div>
                        <div className="font-sans text-sm font-bold tracking-[0.14em] uppercase text-[#1A1A1A]">
                          ABHIVYAKTI INDIA
                        </div>
                        <div className="text-[10px] text-[#555555]">
                          Sitapura Manufacturing Atelier &middot; Express Consignment
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#8B1E24]">
                        {order.paymentMethod || 'Prepaid UPI'}
                      </div>
                      <div className="text-[10px] font-sans font-medium text-[#555555]">
                        INV: {order.id}
                      </div>
                    </div>
                  </div>

                  {/* Consignee & Return Addresses */}
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    {/* Deliver To */}
                    <div className="p-3 bg-[#FAF7F2] border border-[#E8E2D9]">
                      <div className="text-[9px] uppercase tracking-wider text-[#8C827A] font-bold mb-1">
                        SHIP TO (CONSIGNEE):
                      </div>
                      <div className="font-bold text-sm text-[#1A1A1A]">
                        {order.customerName || 'Valued Atelier Patron'}
                      </div>
                      <div className="text-xs text-[#333333] mt-1 leading-relaxed">
                        {order.shippingAddress || 'Plot 42, Civil Lines'}
                      </div>
                      <div className="text-xs font-semibold text-[#1A1A1A] mt-0.5">
                        {order.cityStatePin || 'Jaipur, Rajasthan - 302006'}
                      </div>
                      <div className="text-xs text-[#555555] mt-1">
                        Phone: {order.customerPhone || '+91 9462593057'}
                      </div>
                    </div>

                    {/* Return To */}
                    <div className="p-3 bg-white border border-[#E8E2D9] text-[#444444]">
                      <div className="text-[9px] uppercase tracking-wider text-[#8C827A] font-bold mb-1">
                        RETURN TO (DISPATCH ATELIER):
                      </div>
                      <div className="font-bold text-xs text-[#1A1A1A]">
                        ABHIVYAKTI GARMENT EXPORTS PVT LTD
                      </div>
                      <div className="text-[11px] mt-1 leading-relaxed">
                        H-1/901, RIICO Industrial Area Sitapura, Jaipur 302022, Rajasthan, India
                      </div>
                      <div className="text-[11px] mt-1">
                        Helpline: +91-9462593057 &middot; GSTIN: 08AABCA1234F1Z5
                      </div>
                    </div>
                  </div>

                  {/* Garment Details & AWB Barcode Simulation */}
                  <div className="border border-[#1A1A1A] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-[10px] uppercase text-[#8C827A] font-semibold">
                        CONSIGNMENT ITEM BREAKDOWN
                      </div>
                      <div className="text-xs font-bold text-[#1A1A1A] mt-0.5">
                        {order.productName}
                      </div>
                      <div className="text-[11px] text-[#555555] mt-0.5">
                        Size: <strong className="text-[#1A1A1A]">{order.size}</strong> &middot; SKU: {order.sku || 'ABH-CAT-01'} &middot; Qty: {order.itemsCount || 1}
                      </div>
                      <div className="text-xs font-bold text-[#8B1E24] mt-1">
                        Declared Value: ₹{order.totalAmount}
                      </div>
                    </div>

                    {/* Realistic Barcode Graphic */}
                    <div className="text-center sm:text-right shrink-0">
                      <div className="font-mono text-2xl tracking-[0.25em] text-[#1A1A1A] select-none font-bold">
                        ||||| | |||| ||| |||| |
                      </div>
                      <div className="font-mono text-[11px] text-[#1A1A1A] font-bold mt-0.5">
                        AWB: {order.awb || 'DEL-JPR-9281749'}
                      </div>
                      <div className="text-[9px] text-[#265C38] uppercase font-bold tracking-widest mt-1">
                        ✓ SITAPURA ATELIER QC PASSED
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-[#F0EAE1]">
              <button
                type="button"
                onClick={() => setIsPrintModalOpen(false)}
                className="px-4 py-2 bg-white border border-[#DCD5C9] text-[#1A1A1A] text-xs cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2 bg-[#8B1E24] hover:bg-[#70181E] text-white text-xs uppercase tracking-wider font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Document</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 7: REJECT CHANGE REQUEST */}
      {rejectModalCRId && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2D9] max-w-md w-full p-6 sm:p-8 space-y-4 shadow-lg">
            <h3 className="font-sans text-xl text-[#1A1A1A] font-semibold tracking-tight">Reject Change Request</h3>
            <p className="text-xs text-[#5C554E] font-light">
              Please enter feedback for the team member explaining why this modification was not approved.
            </p>

            <textarea
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g. Pricing is below minimum allowable margin for pure mulmul cotton..."
              className="w-full bg-[#FAF7F2] border border-[#E8E2D9] p-3 text-xs text-[#1A1A1A] outline-none focus:border-[#8B1E24]"
            />

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                onClick={() => setRejectModalCRId(null)}
                className="px-4 py-2 bg-white border border-[#DCD5C9] text-[#1A1A1A] text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  rejectChangeRequest(rejectModalCRId, rejectReason);
                  showToast(`Change request ${rejectModalCRId} rejected with feedback.`, 'info');
                  setRejectModalCRId(null);
                  setRejectReason('');
                }}
                className="px-4 py-2 bg-[#8B1E24] hover:bg-[#70181E] text-white text-xs font-medium cursor-pointer transition-colors"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
