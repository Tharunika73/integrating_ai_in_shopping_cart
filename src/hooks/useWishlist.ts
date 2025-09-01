import { useState, useEffect } from 'react';
import { Product } from '../types';

export const useWishlist = () => {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('wishlist_items');
    if (stored) {
      setItems(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('wishlist_items', JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product) => {
    setItems(current => {
      const exists = current.find(item => item.id === product.id);
      if (!exists) {
        return [...current, product];
      }
      return current;
    });
  };

  const removeItem = (productId: string) => {
    setItems(current => current.filter(item => item.id !== productId));
  };

  const toggleItem = (product: Product) => {
    const exists = items.find(item => item.id === product.id);
    if (exists) {
      removeItem(product.id);
    } else {
      addItem(product);
    }
  };

  const isInWishlist = (productId: string): boolean => {
    return items.some(item => item.id === productId);
  };

  const clearWishlist = () => {
    setItems([]);
  };

  return {
    items,
    addItem,
    removeItem,
    toggleItem,
    isInWishlist,
    clearWishlist,
    totalItems: items.length
  };
};