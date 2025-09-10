// frontend/src/components/OrderConfirmation.jsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  
  // Check if order data exists
  if (!state) {
    return (
      <div className="order-confirmation-container">
        <div className="error-state">
          <h2>Order Not Found</h2>
          <p>We couldn't find your order details. Please check your order history.</p>
          <button onClick={() => navigate('/orders')} className="view-orders-btn">
            View My Orders
          </button>
        </div>
      </div>
    );
  }

  const { orderId, total, items, shippingInfo } = state;

  return (
    <div className="order-confirmation-container">
      <div className="confirmation-card">
        <div className="confirmation-header">
          <div className="success-icon">🎉</div>
          <h1>Order Confirmed!</h1>
          <p>Thank you for your purchase. Your order has been placed successfully.</p>
        </div>
        
        <div className="order-details">
          <div className="detail-section">
            <h2>Order Information</h2>
            <div className="detail-row">
              <span>Order ID:</span>
              <span className="order-id">{orderId}</span>
            </div>
            <div className="detail-row">
              <span>Total Amount:</span>
              <span className="order-total">₹{total}</span>
            </div>
            <div className="detail-row">
              <span>Order Date:</span>
              <span>{new Date().toLocaleDateString()}</span>
            </div>
          </div>
          
          <div className="detail-section">
            <h2>Shipping Information</h2>
            <div className="shipping-details">
              <p><strong>{shippingInfo.fullName}</strong></p>
              <p>{shippingInfo.address}</p>
              <p>{shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}</p>
              <p>Phone: {shippingInfo.phone}</p>
            </div>
          </div>
          
          <div className="detail-section">
            <h2>Order Items</h2>
            <div className="order-items-list">
              {items.map(item => (
                <div key={item._id} className="order-item">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="item-image"
                  />
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ₹{(item.discountedPrice || item.price) * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="confirmation-actions">
          <button onClick={() => navigate('/')} className="continue-shopping-btn">
            Continue Shopping
          </button>
          <button onClick={() => navigate('/orders')} className="view-orders-btn">
            View All Orders
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;