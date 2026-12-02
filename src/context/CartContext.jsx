import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { toINR } from '../utils/formatPrice';
import { getItem, setItem } from '../utils/storage';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = getItem('cart');
    return Array.isArray(saved) ? saved : [];
  });
  const [orders, setOrders] = useState(() => {
    const saved = getItem('orders');
    return Array.isArray(saved) ? saved : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    setItem('cart', cart);
  }, [cart]);

  useEffect(() => {
    setItem('orders', orders);
  }, [orders]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
      toastTimerRef.current = null;
    }, 2000);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      if (!product || product.stock === 0) return;
      const maxStock = Math.max(1, Number(product.stock) || 99);
      const addQty = Math.max(1, Math.min(Number(quantity) || 1, maxStock));
      const inrPrice = toINR(product.price);

      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, qty: Math.min(item.qty + addQty, item.stock || maxStock) }
              : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            title: product.title,
            price: inrPrice,
            thumbnail: product.thumbnail,
            stock: maxStock,
            qty: addQty,
          },
        ];
      });

      showToast('Added to cart');
    },
    [showToast]
  );

  const updateQty = useCallback((id, nextQty) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const maxStock = Math.max(1, Number(item.stock) || 99);
        const clamped = Math.max(1, Math.min(Number(nextQty) || 1, maxStock));
        return { ...item, qty: clamped };
      })
    );
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const placeOrder = useCallback(() => {
    if (cart.length === 0) return null;

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = subtotal > 999 ? 0 : 49;
    const total = subtotal + deliveryFee;

    const newOrder = {
      orderId: `ORD-${Date.now()}`,
      items: cart.map((item) => ({ ...item })),
      total,
      date: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    return newOrder;
  }, [cart]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        cartCount,
        subtotal,
        isCartOpen,
        toastMessage,
        addToCart,
        updateQty,
        removeFromCart,
        placeOrder,
        openCart,
        closeCart,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
