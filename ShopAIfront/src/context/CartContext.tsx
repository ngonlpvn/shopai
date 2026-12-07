// src/context/CartContext.tsx
import React, { createContext, useState, useContext } from 'react';

type Product = { id: string; name: string; price: string; icon: string };
type CartItem = Product & { quantity: number; selected: boolean };
type Order = { id: string; date: string; items: CartItem[]; total: number; method: string };
type UserInfo = { name: string; email: string; phone: string; address: string; isLoggedIn: boolean };

type CartState = {
  cartItems: CartItem[];
  orders: Order[];
  userInfo: UserInfo;
  isAIVisible: boolean;
  setUserInfo: React.Dispatch<React.SetStateAction<UserInfo>>;
  setIsAIVisible: React.Dispatch<React.SetStateAction<boolean>>;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  toggleSelect: (id: string) => void;
  processCheckout: (paymentMethod: string) => void;
};

const CartContext = createContext<CartState | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isAIVisible, setIsAIVisible] = useState(false); // Quản lý ẩn hiện Robot AI

  // Thông tin người dùng tách biệt giữa Profile và Address
  const [userInfo, setUserInfo] = useState<UserInfo>({
    name: 'Khách hàng ShopTech',
    email: '',
    phone: '',
    address: '',
    isLoggedIn: false, 
  });

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1, selected: true }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQty) }; 
      }
      return item;
    }));
  };

  const toggleSelect = (id: string) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const processCheckout = (paymentMethod: string) => {
    const itemsToPay = cartItems.filter(item => item.selected);
    if (itemsToPay.length === 0) return;

    const newOrder = {
      id: Math.floor(Math.random() * 1000000).toString(),
      date: new Date().toLocaleString(),
      items: itemsToPay,
      total: itemsToPay.reduce((sum, i) => {
        const priceNum = parseInt(i.price.replace(/\./g, '').replace('đ', ''));
        return sum + (priceNum * i.quantity);
      }, 0),
      method: paymentMethod
    };

    setOrders([newOrder, ...orders]);
    setCartItems(cartItems.filter(item => !item.selected));
  };

  return (
    <CartContext.Provider value={{ 
      cartItems, orders, userInfo, isAIVisible,
      setUserInfo, setIsAIVisible, addToCart, 
      removeFromCart, updateQuantity, toggleSelect, processCheckout 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart phải được sử dụng trong CartProvider');
  return context;
};
