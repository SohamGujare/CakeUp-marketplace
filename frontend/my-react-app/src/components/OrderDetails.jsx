import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './OrderDetails.css';

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);

  const fetchOrderDetails = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/orders/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setOrder(data);
      } else if (response.status === 404) {
        setError('Order not found');
      } else {
        setError('Failed to load order details');
      }
    } catch (error) {
      console.error('Error fetching order details:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return '#4caf50';
      case 'cancelled': return '#f44336';
      case 'processing': return '#2196f3';
      case 'out_for_delivery': return '#ff9800';
      case 'pending': return '#ff9800';
      case 'confirmed': return '#2196f3';
      case 'preparing': return '#9c27b0';
      default: return '#9e9e9e';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="order-details-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="order-details-container">
        <div className="error-state">
          <div className="error-icon">⚠️</div>
          <h2>Unable to Load Order</h2>
          <p>{error}</p>
          <button onClick={() => navigate('/orders')} className="back-button">
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="order-details-container">
        <div className="error-state">
          <div className="error-icon">📦</div>
          <h2>Order Not Found</h2>
          <p>The requested order could not be found.</p>
          <button onClick={() => navigate('/orders')} className="back-button">
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-details-container">
      <div className="order-details-header">
        <button onClick={() => navigate('/orders')} className="back-button">
          &larr; Back to Orders
        </button>
        <h1>Order Details</h1>
        <p>Order #{order._id.slice(-8).toUpperCase()}</p>
      </div>

      <div className="order-details-content">
        <div className="order-summary">
          <div className="order-status-card">
            <h2>Order Status</h2>
            <div className="status-display">
              <span 
                className="status-badge"
                style={{ backgroundColor: getStatusColor(order.status) }}
              >
                {order.status.replace(/_/g, ' ')}
              </span>
            </div>
            <div className="order-dates">
              <p>Placed on: {formatDate(order.createdAt)}</p>
              {order.deliveredAt && (
                <p>Delivered on: {formatDate(order.deliveredAt)}</p>
              )}
            </div>
          </div>

          <div className="order-total-card">
            <h2>Order Summary</h2>
            <div className="total-line">
              <span>Items Total:</span>
              <span>₹{order.itemsPrice}</span>
            </div>
            <div className="total-line">
              <span>Shipping:</span>
              <span>₹{order.shippingPrice}</span>
            </div>
            <div className="total-line grand-total">
              <span>Total Amount:</span>
              <span>₹{order.totalPrice}</span>
            </div>
            <div className="payment-method">
              <span>Payment Method:</span>
              <span>{order.paymentMethod}</span>
            </div>
          </div>
        </div>

        <div className="order-details-grid">
          <div className="shipping-info-card">
            <h2>Shipping Information</h2>
            <div className="shipping-details">
              <p><strong>{order.shippingInfo.fullName}</strong></p>
              <p>{order.shippingInfo.address}</p>
              <p>{order.shippingInfo.city}, {order.shippingInfo.state} {order.shippingInfo.zipCode}</p>
              <p>Phone: {order.shippingInfo.phone}</p>
            </div>
          </div>

          <div className="order-items-card">
            <h2>Order Items ({order.orderItems.length})</h2>
            <div className="order-items-list">
              {order.orderItems.map(item => (
                <div key={item._id} className="order-item-detail">
                  <img 
                    src={item.image 
                      ? `${API_BASE_URL}/uploads/${item.image}`
                      : 'https://via.placeholder.com/80x80?text=No+Image'
                    } 
                    alt={item.name}
                    className="item-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/80x80?text=Image+Error';
                    }}
                  />
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ₹{item.price} each</p>
                  </div>
                  <div className="item-total">
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="action-buttons">
          <button 
            className="track-order-btn"
            onClick={() => navigate(`/order-tracking/${order._id}`)}
          >
            Track This Order
          </button>
          <button 
            className="contact-support-btn"
            onClick={() => navigate('/contact')}
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;