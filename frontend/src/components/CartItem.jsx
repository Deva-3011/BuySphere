/**
 * CartItem Component
 * Individual cart item with quantity controls and remove button
 */

import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateCartItem, removeFromCart } = useCart();
  const [loading, setLoading] = useState(false);

  const handleUpdateQuantity = async (newQuantity) => {
    if (newQuantity < 1) return;
    
    setLoading(true);
    await updateCartItem(item.id, newQuantity);
    setLoading(false);
  };

  const handleRemove = async () => {
    setLoading(true);
    await removeFromCart(item.id);
  };

  return (
    <div className="cart-item">
      <img src={item.image_url} alt={item.name} className="cart-item-image" />
      
      <div className="cart-item-details">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-price">${item.price}</p>
      </div>

      <div className="cart-item-actions">
        <div className="quantity-controls">
          <button
            className="quantity-btn"
            onClick={() => handleUpdateQuantity(item.quantity - 1)}
            disabled={loading || item.quantity <= 1}
          >
            −
          </button>
          <span className="quantity-value">{item.quantity}</span>
          <button
            className="quantity-btn"
            onClick={() => handleUpdateQuantity(item.quantity + 1)}
            disabled={loading || item.quantity >= item.stock}
          >
            +
          </button>
        </div>

        <div className="cart-item-subtotal">
          ${item.subtotal}
        </div>

        <button
          className="btn-remove"
          onClick={handleRemove}
          disabled={loading}
          title="Remove from cart"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CartItem;
