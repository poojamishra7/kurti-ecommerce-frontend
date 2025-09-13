import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
let url = 'http://localhost:4000';
type CartItem = {
  images : string[];
  name : string;
  salePrice : number;
  originalPrice : number;
  productId: string;
  selectedSize: string;
  selectedColor?: string;
  quantity: number;
  priceAtAdd: number;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  updateCart: (productId: string, selectedSize: string, quantity: number, selectedColor?: string) => void;
  removeFromCart: (productId: string, selectedSize: string, selectedColor?: string) => void;
  clearCart: () => void;
  setLoggedIn: (loggedIn: boolean) => void;
  syncGuestCart : () => void;
  getItemCount: () => number; 
  getTotal: () => number;  
  isInCart: (productId: string, selectedSize: string, selectedColor?: string) => boolean;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 🔹 Load cart when login state changes
  useEffect(() => {
    if (isLoggedIn) {
      // 🔹 merge guest cart with backend
      const guestCart = localStorage.getItem("cart");
      if (guestCart) {
        axios
          .post("/api/cart/merge", { items: JSON.parse(guestCart) })
          .then((res) => {
            setItems(res.data.cart.items || []);
            localStorage.removeItem("cart");
          })
          .catch(() => setItems([]));
      } else {
        axios
          .get("/api/cart")
          .then((res) => setItems(res.data.items || []))
          .catch(() => setItems([]));
      }
    } else {
      const localCart = localStorage.getItem("cart");
      if (localCart) setItems(JSON.parse(localCart));
    }
  }, [isLoggedIn]);

  // 🔹 Persist guest cart
  useEffect(() => {
    if (!isLoggedIn) {
      localStorage.setItem("cart", JSON.stringify(items));
    }
  }, [items, isLoggedIn]);

  const addToCart = (item: CartItem) => {
    if (isLoggedIn) {
      axios.post(url+"/api/cart/add", item).then((res) => setItems(res.data.items));
    } else {
      setItems((prev) => {
        const existing = prev.find(
          (i) =>
            i.productId === item.productId &&
            i.selectedSize === item.selectedSize &&
            (i.selectedColor || "") === (item.selectedColor || "")
        );
        if (existing) {
          return prev.map((i) =>
            i.productId === item.productId &&
              i.selectedSize === item.selectedSize &&
              (i.selectedColor || "") === (item.selectedColor || "")
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          );
        }
        return [...prev, item];
      });
    }
  };

  const updateCart = (productId: string, selectedSize: string, quantity: number, selectedColor?: string) => {
    if (isLoggedIn) {
      axios
        .post(url+"/api/cart/update", { productId, selectedSize, selectedColor, quantity })
        .then((res) => setItems(res.data.items));
    } else {
      setItems((prev) =>
        prev.map((i) =>
          i.productId === productId &&
            i.selectedSize === selectedSize &&
            (i.selectedColor || "") === (selectedColor || "")
            ? { ...i, quantity }
            : i
        )
      );
    }
  };

  const removeFromCart = (productId: string, selectedSize: string, selectedColor?: string) => {
    if (isLoggedIn) {
      axios
        .post(url+"/api/cart/remove", { productId, selectedSize, selectedColor })
        .then((res) => setItems(res.data.items));
    } else {
      setItems((prev) =>
        prev.filter(
          (i) =>
            !(
              i.productId === productId &&
              i.selectedSize === selectedSize &&
              (i.selectedColor || "") === (selectedColor || "")
            )
        )
      );
    }
  };

  const clearCart = () => {
    if (isLoggedIn) {
      axios.post(url+"/api/cart/clear").then(() => setItems([]));
    } else {
      setItems([]);
      localStorage.removeItem("cart");
    }
  };

  const syncGuestCart = async () => {
    const guestCart = localStorage.getItem("cart");
    if (guestCart && isLoggedIn) {
      try {
        const { data } = await axios.post(url+"/api/cart/merge", {
          items: JSON.parse(guestCart)
        });
        setItems(data.items);
        localStorage.removeItem("cart");
      } catch (err) {
        console.error("Failed to sync guest cart:", err);
      }
    }
  };

  const getItemCount = () => {
    return items.reduce((count, item) => count + item.quantity, 0);
  };

  const getTotal = () => {
    return items.reduce((total, item) => total + item.priceAtAdd * item.quantity, 0);
  };
  

  const isInCart = (productId: string, selectedSize: string, selectedColor?: string): boolean => {

    return items.some(
      (item) =>
        item.productId === productId &&
        item.selectedSize === selectedSize &&
        (item.selectedColor || "") === (selectedColor || "")
    );

  };
  return (
    <CartContext.Provider value={{ items, addToCart, updateCart, syncGuestCart,getItemCount,getTotal, removeFromCart, clearCart, setLoggedIn: setIsLoggedIn,isInCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};