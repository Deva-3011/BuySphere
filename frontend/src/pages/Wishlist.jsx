/**
 * Wishlist Page
 * Shows user's saved products
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlist, loading, removeFromWishlist, moveToCart } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const [processingId, setProcessingId] = useState(null);

  const handleRemove = async (productId) => {
    if (window.confirm('Remove this item from your wishlist?')) {
      setProcessingId(productId);
      const result = await removeFromWishlist(productId);
      if (!result.success) {
        alert(result.message);
      }
      setProcessingId(null);
    }
  };

  const handleMoveToCart = async (product) => {
    setProcessingId(product.id);
    
    // Add to cart
    try {
      await addToCart(product.id, 1);
      // Remove from wishlist
      await removeFromWishlist(product.id);
    } catch (error) {
      alert('Failed to move to cart');
    }
    
    setProcessingId(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="wishlist-empty">
            <div className="empty-icon">♡</div>
            <h2>Please Login</h2>
            <p>You need to be logged in to view your wishlist</p>
            <Link to="/login" className="btn btn-primary">Login</Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="wishlist-loading">
            <div className="spinner"></div>
            <p>Loading your wishlist...</p>
          </div>
        </div>
      </div>
    );
  }

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="wishlist-empty">
            <div className="empty-icon">♡</div>
            <h2>Your Wishlist is Empty</h2>
            <p>Save items you love so you don't lose them</p>
            <Link to="/" className="btn btn-primary">Start Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <h1>My Wishlist</h1>
          <p className="wishlist-count">{wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}</p>
        </div>

        <div className="wishlist-grid">
          {wishlist.map((item) => (
            <div key={item.id} className="wishlist-item">
              <Link to={`/product/${item.id}`} className="wishlist-image">
                <img src={item.image_url} alt={item.name} />
              </Link>
              
              <div className="wishlist-info">
                <span className="wishlist-category">{item.category}</span>
                <Link to={`/product/${item.id}`}>
                  <h3 className="wishlist-name">{item.name}</h3>
                </Link>
                <p className="wishlist-description">{item.description}</p>
                
                <div className="wishlist-footer">
                  <div className="wishlist-price-section">
                    <span className="wishlist-price">${item.price}</span>
                    {item.stock > 0 ? (
                      <span className="wishlist-stock in-stock">In Stock</span>
                    ) : (
                      <span className="wishlist-stock out-of-stock">Out of Stock</span>
                    )}
                  </div>
                  
                  <div className="wishlist-actions">
                    {item.stock > 0 && (
                      <button
                        onClick={() => handleMoveToCart(item)}
                        disabled={processingId === item.id}
                        className="btn btn-primary btn-sm"
                      >
                        {processingId === item.id ? (
                          <span className="spinner-small"></span>
                        ) : (
                          'Add to Cart'
                        )}
                      </button>
                    )}
                    <button
                      onClick={() => handleRemove(item.id)}
                      disabled={processingId === item.id}
                      className="btn btn-secondary btn-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
