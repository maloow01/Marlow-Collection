
"use client";
import type { Sneaker } from '@/types';
import { useState, useEffect, useCallback } from 'react';

const WISHLIST_STORAGE_KEY = 'marlowCollectionWishlist';

export function useWishlist() {
  const [wishlist, setWishlist] = useState<Sneaker[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const storedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (storedWishlist) {
          setWishlist(JSON.parse(storedWishlist));
        }
      } catch (error) {
        console.error("Error parsing wishlist from localStorage:", error);
        // Optionally clear corrupted data
        // localStorage.removeItem(WISHLIST_STORAGE_KEY); 
      }
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded && typeof window !== 'undefined') {
      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
      } catch (error) {
        console.error("Error saving wishlist to localStorage:", error);
      }
    }
  }, [wishlist, isLoaded]);

  const addToWishlist = useCallback((sneaker: Sneaker) => {
    setWishlist((prev) => {
      if (!prev.find(item => item.id === sneaker.id)) {
        return [...prev, sneaker];
      }
      return prev;
    });
  }, []);

  const removeFromWishlist = useCallback((sneakerId: string) => {
    setWishlist((prev) => prev.filter(item => item.id !== sneakerId));
  }, []);

  const isInWishlist = useCallback((sneakerId: string): boolean => {
    if (!isLoaded) return false; // Don't check until loaded
    return wishlist.some(item => item.id === sneakerId);
  }, [wishlist, isLoaded]);

  const getWishlistItems = useCallback((): Sneaker[] => {
    return wishlist;
  }, [wishlist]);

  return { addToWishlist, removeFromWishlist, isInWishlist, getWishlistItems, wishlist, isLoaded };
}
