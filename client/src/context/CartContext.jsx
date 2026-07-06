import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

const CART_KEY = 'ecommerce_cart';

const loadCart = () => {
  try {
    const stored = localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(loadCart);

  // Persist to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = useCallback((product, quantity = 1) => {
    setItems(prev => {
      const existing = prev.find(item => item._id === product._id);
      if (existing) {
        const newQty = Math.min(existing.quantity + quantity, product.stock || 99);
        toast.success(`Updated quantity to ${newQty}`);
        return prev.map(item =>
          item._id === product._id ? { ...item, quantity: newQty } : item
        );
      }
      toast.success(`${product.name} added to cart!`);
      return [...prev, {
        _id: product._id,
        name: product.name,
        price: product.price,
        image: product.images?.[0] || '',
        stock: product.stock,
        quantity,
      }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setItems(prev => {
      const item = prev.find(i => i._id === productId);
      if (item) toast.success(`${item.name} removed from cart`);
      return prev.filter(i => i._id !== productId);
    });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) return;
    setItems(prev =>
      prev.map(item =>
        item._id === productId
          ? { ...item, quantity: Math.min(quantity, item.stock || 99) }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingPrice = subtotal > 999 ? 0 : 99;
  const total = subtotal + shippingPrice;

  const value = {
    items,
    itemCount,
    subtotal,
    shippingPrice,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
