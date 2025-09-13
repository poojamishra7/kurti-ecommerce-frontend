import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { Product } from '../types/Product';

interface WishlistItem extends Product {
  selectedSize?: string;
}

interface WishlistState {
  items: WishlistItem[];
  wishlistItems: WishlistItem[];
}

type WishlistAction =
  | { type: 'ADD_WISHLIST'; payload: WishlistItem }
  | { type: 'REMOVE_WISHLIST'; payload: { id: string; selectedSize?: string } }
  | { type: 'SET_WISHLIST'; payload: WishlistItem[] };

interface WishlistContextType extends WishlistState {
  addToWishlist: (product: Product, selectedSize?: string) => void;
  removeFromWishlist: (id: string, selectedSize?: string) => void;
  isInWishlist: (id: string, selectedSize?: string) => boolean;
  getWishlistCount: () => number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const wishlistReducer = (state: WishlistState, action: WishlistAction): WishlistState => {
  switch (action.type) {
    case 'ADD_WISHLIST':
      if (
        state.items.some(
          item =>
            item.productId === action.payload.productId &&
            item.selectedSize === action.payload.selectedSize
        )
      ) {
        return state; // already in wishlist
      }
      return { ...state, items: [...state.items, action.payload] };

    case 'REMOVE_WISHLIST':
      return {
        ...state,
        items: state.items.filter(
          item =>
            !(item.productId === action.payload.id && item.selectedSize === action.payload.selectedSize)
        ),
      };

    case 'SET_WISHLIST':
      return { ...state, items: action.payload };

    default:
      return state;
  }
};

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, { items: [], wishlistItems: [] });

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('wishlist');
    if (saved) {
      dispatch({ type: 'SET_WISHLIST', payload: JSON.parse(saved) });
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(state.items));
  }, [state.items]);

  const addToWishlist = (product: Product, selectedSize?: string) => {
    dispatch({ type: 'ADD_WISHLIST', payload: { ...product, selectedSize } });
  };

  const removeFromWishlist = (id: string, selectedSize?: string) => {
    dispatch({ type: 'REMOVE_WISHLIST', payload: { id, selectedSize } });
  };

  const isInWishlist = (id: string, selectedSize?: string) => {
    return state.items.some(
      item => item.productId === id && item.selectedSize === selectedSize
    );
  };

  const getWishlistCount = () => state.items.length;

  return (
    <WishlistContext.Provider
      value={{
        ...state,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        getWishlistCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};