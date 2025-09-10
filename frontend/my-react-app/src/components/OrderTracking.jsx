import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './OrderTracking.css';

const OrderTracking = () => {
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

  const getStatusSteps = () => {
    return [
      { id: 'pending', label: 'Order Placed', description: 'Your order has been received' },
      { id: 'confirmed', label: 'Order Confirmed', description: 'Seller has confirmed your order' },
      { id: 'preparing', label: 'Preparing Order', description: 'Your items are being prepared' },
      { id: 'out_for_delivery', label: 'Out for Delivery', description: 'Your order is on the way' },
      { id: 'delivered', label: 'Delivered', description: 'Your order has been delivered' }
    ];
  };

  const getCurrentStatusIndex = () => {
    const steps = getStatusSteps();
    return steps.findIndex(step => step.id === order.status);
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
      <div className="order-tracking-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading tracking information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="order-tracking-container">
        <div className="error-state">
          <div className="error-icon">⚠️</div>
          <h2>Unable to Load Tracking</h2>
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
      <div className="order-tracking-container">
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

  const statusSteps = getStatusSteps();
  const currentStatusIndex = getCurrentStatusIndex();

  return (
    <div className="order-tracking-container">
      <div className="order-tracking-header">
        <button onClick={() => navigate(`/order-details/${order._id}`)} className="back-button">
          &larr; Order Details
        </button>
        <h1>Track Your Order</h1>
        <p>Order #{order._id.slice(-8).toUpperCase()}</p>
      </div>

      <div className="tracking-content">
        <div className="tracking-status">
          <h2>Current Status: <span style={{ color: '#e91e63' }}>{order.status.replace(/_/g, ' ')}</span></h2>
          <p>Estimated delivery: Within 2-3 business days</p>
        </div>

        <div className="tracking-timeline">
          <h3>Order Progress</h3>
          <div className="timeline">
            {statusSteps.map((step, index) => (
              <div 
                key={step.id} 
                className={`timeline-step ${index <= currentStatusIndex ? 'completed' : ''} ${index === currentStatusIndex ? 'current' : ''}`}
              >
                <div className="timeline-marker">
                  {index <= currentStatusIndex ? (
                    <div className="timeline-icon">✓</div>
                  ) : (
                    <div className="timeline-icon">{index + 1}</div>
                  )}
                </div>
                <div className="timeline-content">
                  <h4>{step.label}</h4>
                  <p>{step.description}</p>
                  {index === 0 && (
                    <span className="timeline-date">{formatDate(order.createdAt)}</span>
                  )}
                  {index === statusSteps.length - 1 && order.deliveredAt && (
                    <span className="timeline-date">{formatDate(order.deliveredAt)}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tracking-details">
          <div className="shipping-info">
            <h3>Shipping To</h3>
            <p>{order.shippingInfo.fullName}</p>
            <p>{order.shippingInfo.address}</p>
            <p>{order.shippingInfo.city}, {order.shippingInfo.state} {order.shippingInfo.zipCode}</p>
            <p>Phone: {order.shippingInfo.phone}</p>
          </div>

          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-item">
              <span>Items ({order.orderItems.length}):</span>
              <span>₹{order.itemsPrice}</span>
            </div>
            <div className="summary-item">
              <span>Shipping:</span>
              <span>₹{order.shippingPrice}</span>
            </div>
            <div className="summary-item total">
              <span>Total:</span>
              <span>₹{order.totalPrice}</span>
            </div>
          </div>
        </div>

        <div className="tracking-help">
          <h3>Need Help?</h3>
          <p>If you have any questions about your order, please contact our customer support.</p>
          <button className="support-button">Contact Support</button>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;