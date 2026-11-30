import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '../types';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  activeShopId: string | null;
  activeShopName: string | null;
  addToCart: (product: Product, quantity?: number) => boolean;
  updateQuantity: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
}

const STORAGE_CART = 'nearnest_cart_items';
const STORAGE_SHOP_ID = 'nearnest_cart_shop_id';
const STORAGE_SHOP_NAME = 'nearnest_cart_shop_name';

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeShopId, setActiveShopId] = useState<string | null>(() => {
    return localStorage.getItem(STORAGE_SHOP_ID) || null;
  });

  const [activeShopName, setActiveShopName] = useState<string | null>(() => {
    return localStorage.getItem(STORAGE_SHOP_NAME) || null;
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
      if (activeShopId) localStorage.setItem(STORAGE_SHOP_ID, activeShopId);
      else localStorage.removeItem(STORAGE_SHOP_ID);

      if (activeShopName) localStorage.setItem(STORAGE_SHOP_NAME, activeShopName);
      else localStorage.removeItem(STORAGE_SHOP_NAME);
    } catch (e) {
      console.warn('Error saving cart to storage:', e);
    }
  }, [cart, activeShopId, activeShopName]);

  const addToCart = (product: Product, quantity: number = 1): boolean => {
    // If cart has items from another shop, confirm with user
    if (activeShopId && activeShopId !== product.shopId && cart.length > 0) {
      const confirmReset = window.confirm(
        `Your cart contains items from "${activeShopName || 'another shop'}". NearNest orders are delivered per shop. Would you like to clear your cart and start ordering from this shop?`
      );
      if (!confirmReset) return false;

      // Reset cart for new shop
      setCart([{ product, quantity }]);
      setActiveShopId(product.shopId);
      setActiveShopName(product.shopName || 'Local Shop');
      setIsDrawerOpen(true);
      return true;
    }

    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.productId === product.productId);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity }];
      }
    });

    setActiveShopId(product.shopId);
    setActiveShopName(product.shopName || 'Local Shop');
    setIsDrawerOpen(true);
    return true;
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => {
      const updated = prev
        .map(item => {
          if (item.product.productId === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);

      if (updated.length === 0) {
        setActiveShopId(null);
        setActiveShopName(null);
      }
      return updated;
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const updated = prev.filter(item => item.product.productId !== productId);
      if (updated.length === 0) {
        setActiveShopId(null);
        setActiveShopName(null);
      }
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    setActiveShopId(null);
    setActiveShopName(null);
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  // Free delivery for orders above ₹250, otherwise standard neighborhood delivery fee of ₹30
  const deliveryFee = subtotal > 0 && subtotal < 250 ? 30 : 0;
  const totalAmount = subtotal + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        cart,
        activeShopId,
        activeShopName,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        deliveryFee,
        totalAmount,
        isDrawerOpen,
        setIsDrawerOpen
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
