/**
 * ProductCard Component
 * Displays product with image, details, and add to cart button
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setLoading(true);
    const result = await addToCart(product.id);
    setLoading(false);

    if (result.success) {
      // Show success feedback
      console.log('Added to cart');
    } else {
      alert(result.message);
    }
  };

  const handleWishlistToggle = async (e) => {
    e.stopPropagation();
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setWishlistLoading(true);
    
    let result;
    if (inWishlist) {
      result = await removeFromWishlist(product.id);
    } else {
      result = await addToWishlist(product.id);
    }
    
    if (!result.success) {
      alert(result.message || 'Operation failed. Please try logging in again.');
    }
    
    setWishlistLoading(false);
  };

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
      <div className="product-image">
        <img src={product.image_url} alt={product.name} />
        <button
          className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
          onClick={handleWishlistToggle}
          disabled={wishlistLoading}
          title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {wishlistLoading ? '...' : inWishlist ? '♥' : '♡'}
        </button>
        {product.stock < 10 && product.stock > 0 && (
          <span className="stock-badge low">Only {product.stock} left</span>
        )}
        {product.stock === 0 && (
          <span className="stock-badge out">Out of Stock</span>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <button
            className="btn btn-primary btn-add-cart"
            onClick={handleAddToCart}
            disabled={loading || product.stock === 0}
          >
            {loading ? (
              <span className="spinner-small"></span>
            ) : product.stock === 0 ? (
              'Out of Stock'
            ) : (
              'Add to Cart'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
