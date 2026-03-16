/**
 * Wishlist Context
 * Manages wishlist state and operations
 */

import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import api from '../services/api';

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch wishlist when user logs in
  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist();
    } else {
      setWishlist([]);
    }
  }, [isAuthenticated]);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const response = await api.get('/wishlist');
      setWishlist(response.data.data);
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToWishlist = async (productId) => {
    try {
      await api.post('/wishlist', { productId });
      await fetchWishlist(); // Refresh wishlist
      return { success: true };
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to add to wishlist'
      };
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      await api.delete(`/wishlist/${productId}`);
      setWishlist(wishlist.filter(item => item.id !== productId));
      return { success: true };
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to remove from wishlist'
      };
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  const moveToCart = async (productId) => {
    try {
      await api.post('/wishlist/move-to-cart', { productId });
      setWishlist(wishlist.filter(item => item.id !== productId));
      return { success: true };
    } catch (error) {
      console.error('Error moving to cart:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to move to cart'
      };
    }
  };

  const value = {
    wishlist,
    loading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    moveToCart,
    fetchWishlist
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};
