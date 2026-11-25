'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ProductSize, CartItem, CategorySlug, Currency, CustomerUser } from '@/types';
import { PRODUCTS } from '@/data/mockData';

interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'wholesale' | 'error';
}

interface ShopContextType {
  // Cart & Checkout
  cart: CartItem[];
  addToCart: (product: Product, size: ProductSize, color?: string, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, newQty: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isCheckoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
  cartCount: number;
  cartSubtotal: number;
  freeShippingThreshold: number;
  amountToFreeShipping: number;
  freeShippingProgress: number;

  // Discount
  couponCode: string;
  couponDiscount: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  isWishlistOpen: boolean;
  openWishlist: () => void;
  closeWishlist: () => void;

  // Wholesale Modal
  isWholesaleOpen: boolean;
  wholesaleProduct: Product | null;
  openWholesale: (product?: Product | null) => void;
  closeWholesale: () => void;

  // Product Quickview / Detail Modal
  activeProduct: Product | null;
  openProductModal: (product: Product) => void;
  closeProductModal: () => void;

  // Size Chart Modal
  isSizeChartOpen: boolean;
  openSizeChart: () => void;
  closeSizeChart: () => void;

  // Search Modal
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  // Category Filtering
  selectedCategory: CategorySlug;
  setSelectedCategory: (cat: CategorySlug) => void;

  // Currency & Pricing
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (inrAmount: number) => string;

  // Customer Account & Authentication
  user: CustomerUser | null;
  login: (email: string, name?: string) => void;
  signup: (name: string, email: string, phone?: string) => void;
  logout: () => void;
  isAuthModalOpen: boolean;
  openAuthModal: (mode?: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  authModalMode: 'login' | 'signup';
  setAuthModalMode: (mode: 'login' | 'signup') => void;

  // Toasts
  toasts: ToastItem[];
  showToast: (message: string, type?: 'success' | 'info' | 'wholesale' | 'error') => void;
  removeToast: (id: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const CURRENCY_RATES: Record<Currency, { rate: number; symbol: string }> = {
  INR: { rate: 1, symbol: '₹' },
  USD: { rate: 0.012, symbol: '$' },
  GBP: { rate: 0.0095, symbol: '£' },
  EUR: { rate: 0.011, symbol: '€' },
  AED: { rate: 0.044, symbol: 'AED ' },
};

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Cart & Checkout state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Modals
  const [isWholesaleOpen, setIsWholesaleOpen] = useState(false);
  const [wholesaleProduct, setWholesaleProduct] = useState<Product | null>(null);

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Filtering & Currency
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>('all');
  const [currency, setCurrency] = useState<Currency>('INR');

  // Customer Authentication state
  const [user, setUser] = useState<CustomerUser | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');

  const openAuthModal = (mode: 'login' | 'signup' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('abhivyakti_customer_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (e) {}
  }, []);

  const login = (email: string, name?: string) => {
    const defaultName =
      name ||
      email
        .split('@')[0]
        .replace(/[._]/g, ' ')
        .replace(/\b\w/g, (l) => l.toUpperCase());
    const newUser: CustomerUser = {
      id: 'CUST-' + Math.floor(100000 + Math.random() * 900000),
      name: defaultName,
      email: email,
      phone: '+91 98290 12345',
      memberSince: '2026',
    };
    setUser(newUser);
    setIsAuthModalOpen(false);
    try {
      localStorage.setItem('abhivyakti_customer_user', JSON.stringify(newUser));
    } catch (e) {}
    showToast(`Welcome back to Abhivyakti India, ${newUser.name}!`, 'success');
  };

  const signup = (name: string, email: string, phone?: string) => {
    const newUser: CustomerUser = {
      id: 'CUST-' + Math.floor(100000 + Math.random() * 900000),
      name: name,
      email: email,
      phone: phone || '+91 94625 93057',
      memberSince: '2026',
    };
    setUser(newUser);
    setIsAuthModalOpen(false);
    try {
      localStorage.setItem('abhivyakti_customer_user', JSON.stringify(newUser));
    } catch (e) {}
    showToast(`Atelier account created for ${newUser.name}!`, 'success');
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('abhivyakti_customer_user');
    } catch (e) {}
    showToast('Signed out successfully', 'info');
  };

  // Toasts
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Load initial demo cart & wishlist on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('abhivyakti_cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      } else {
        // Start with 1 demo item to showcase cart features immediately
        const initialItem: CartItem = {
          id: `${PRODUCTS[0].id}-M-${PRODUCTS[0].colors[0].name}`,
          product: PRODUCTS[0],
          size: 'M',
          color: PRODUCTS[0].colors[0].name,
          quantity: 1,
        };
        setCart([initialItem]);
      }

      const savedWishlist = localStorage.getItem('abhivyakti_wishlist');
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      } else {
        setWishlist([PRODUCTS[1].id]);
      }
    } catch {
      // fallback
    }
  }, []);

  // Save changes
  useEffect(() => {
    try {
      localStorage.setItem('abhivyakti_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('abhivyakti_wishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  // Toast helper
  const showToast = (
    message: string,
    type: 'success' | 'info' | 'wholesale' | 'error' = 'success'
  ) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart actions
  const addToCart = (
    product: Product,
    size: ProductSize,
    color?: string,
    quantity: number = 1
  ) => {
    const selectedColor = color || (product.colors[0]?.name ?? 'Default');
    const itemId = `${product.id}-${size}-${selectedColor}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          product,
          size,
          color: selectedColor,
          quantity,
        },
      ];
    });

    showToast(`Added "${product.name.slice(0, 30)}..." (${size}) to your bag!`, 'success');
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    showToast('Item removed from shopping bag', 'info');
  };

  const updateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode('');
    setCouponDiscount(0);
  };

  // Calculations
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
  const freeShippingThreshold = 799;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((cartSubtotal / freeShippingThreshold) * 100)
  );

  // Coupon handling
  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'PADHARO') {
      if (cartSubtotal < 500) {
        return {
          success: false,
          message: 'Coupon PADHARO requires minimum cart value of ₹500',
        };
      }
      setCouponCode('PADHARO');
      setCouponDiscount(200);
      showToast('Coupon "PADHARO" applied! Saved ₹200 on your order', 'success');
      return { success: true, message: 'Saved ₹200 successfully!' };
    } else if (clean === 'JAIPUR10') {
      const discount = Math.round(cartSubtotal * 0.1);
      setCouponCode('JAIPUR10');
      setCouponDiscount(discount);
      showToast(`Coupon "JAIPUR10" applied! Saved 10% (₹${discount})`, 'success');
      return { success: true, message: `Saved 10% (₹${discount})!` };
    }
    return { success: false, message: 'Invalid or expired coupon code. Try "PADHARO" or "JAIPUR10".' };
  };

  const removeCoupon = () => {
    setCouponCode('');
    setCouponDiscount(0);
    showToast('Coupon removed', 'info');
  };

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed item from your Wishlist', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to your Wishlist', 'success');
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  // Wholesale
  const openWholesale = (product?: Product | null) => {
    setWholesaleProduct(product || null);
    setIsWholesaleOpen(true);
  };
  const closeWholesale = () => setIsWholesaleOpen(false);

  // Product modal
  const openProductModal = (product: Product) => setActiveProduct(product);
  const closeProductModal = () => setActiveProduct(null);

  // Size chart
  const openSizeChart = () => setIsSizeChartOpen(true);
  const closeSizeChart = () => setIsSizeChartOpen(false);

  // Search
  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  // Price formatting
  const formatPrice = (inrAmount: number) => {
    const config = CURRENCY_RATES[currency];
    const converted = inrAmount * config.rate;
    if (currency === 'INR') {
      return `${config.symbol}${inrAmount.toLocaleString('en-IN')}`;
    }
    return `${config.symbol}${converted.toFixed(2)}`;
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        isCheckoutOpen,
        openCheckout: () => setIsCheckoutOpen(true),
        closeCheckout: () => setIsCheckoutOpen(false),
        cartCount,
        cartSubtotal,
        freeShippingThreshold,
        amountToFreeShipping,
        freeShippingProgress,

        couponCode,
        couponDiscount,
        applyCoupon,
        removeCoupon,

        wishlist,
        toggleWishlist,
        isWishlisted,
        isWishlistOpen,
        openWishlist: () => setIsWishlistOpen(true),
        closeWishlist: () => setIsWishlistOpen(false),

        isWholesaleOpen,
        wholesaleProduct,
        openWholesale,
        closeWholesale,

        activeProduct,
        openProductModal,
        closeProductModal,

        isSizeChartOpen,
        openSizeChart,
        closeSizeChart,

        isSearchOpen,
        openSearch,
        closeSearch,

        selectedCategory,
        setSelectedCategory,

        currency,
        setCurrency,
        formatPrice,

        user,
        login,
        signup,
        logout,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        authModalMode,
        setAuthModalMode,

        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
