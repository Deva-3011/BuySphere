/**
 * Product Detail Page
 * Shows full product information and similar products
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import api from '../services/api';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    fetchProductDetails();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      
      // Fetch the specific product by ID
      const productResponse = await api.get(`/products/${id}`);
      const currentProduct = productResponse.data.data;
      
      if (currentProduct) {
        setProduct(currentProduct);
        
        // Fetch similar products from the same category
        const similarResponse = await api.get(`/products?category=${currentProduct.category}&limit=9`);
        const allProducts = similarResponse.data.data.products;
        
        // Filter out the current product and limit to 8
        const similar = allProducts
          .filter(p => p.id !== currentProduct.id)
          .slice(0, 8);
        setSimilarProducts(similar);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      if (error.response?.status === 404) {
        console.error('Product not found with ID:', id);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }

    setAddingToCart(true);
    try {
      await addToCart(product.id, quantity);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      alert('Failed to add to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <div className="product-detail-loading">
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="separator">/</span>
          <span className="category">{product.category}</span>
          <span className="separator">/</span>
          <span className="current">{product.name}</span>
        </div>

        {/* Product Details */}
        <div className="product-detail-content">
          <div className="product-image-section">
            <img src={product.image_url} alt={product.name} className="product-detail-image" />
          </div>

          <div className="product-info-section">
            <div className="product-category-badge">{product.category}</div>
            <h1 className="product-name">{product.name}</h1>
            
            <div className="product-price-section">
              <span className="product-price">${product.price}</span>
              <span className={`stock-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>

            <p className="product-description">{product.description}</p>

            {product.stock > 0 && (
              <div className="product-actions">
                <div className="quantity-selector">
                  <label>Quantity:</label>
                  <div className="quantity-controls">
                    <button 
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      className="quantity-btn"
                    >
                      −
                    </button>
                    <span className="quantity-value">{quantity}</span>
                    <button 
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stock}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button 
                  onClick={handleAddToCart}
                  disabled={addingToCart || !isAuthenticated}
                  className="btn btn-primary add-to-cart-btn"
                >
                  {addingToCart ? 'Adding...' : isAuthenticated ? '🛒 Add to Cart' : 'Login to Purchase'}
                </button>

                {showSuccess && (
                  <div className="success-message">
                    ✓ Added to cart successfully!
                  </div>
                )}
              </div>
            )}

            {!isAuthenticated && (
              <div className="login-notice">
                <p>Please <Link to="/login">login</Link> to add items to cart</p>
              </div>
            )}

            <div className="product-features">
              <h3>Product Features:</h3>
              <ul>
                <li>✓ High Quality</li>
                <li>✓ Fast Shipping</li>
                <li>✓ 30-Day Return Policy</li>
                <li>✓ Secure Payment</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Similar Products Section */}
        {similarProducts.length > 0 && (
          <div className="similar-products-section">
            <h2 className="section-title">Similar Products You May Like</h2>
            <p className="section-subtitle">More products from {product.category}</p>
            <div className="similar-products-grid">
              {similarProducts.map((similarProduct) => (
                <ProductCard key={similarProduct.id} product={similarProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
