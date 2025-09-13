// ProductsContext.tsx
import React, { createContext, useEffect, useState, useContext } from "react";
import { fetchProducts } from "../data/products";
import { Product } from "../types/Product";

const ProductsContext = createContext<Product[]>([]);

export const ProductsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <ProductsContext.Provider value={products}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => useContext(ProductsContext);
