import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './VendorOrderManager.css';

const VendorOrderManager = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchVendorOrders();
  }, []);

  const fetchVendorOrders = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/orders/vendor-orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError('Failed to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    setUpdatingOrderId(orderId);
    try {
      await axios.put(`/orders/${orderId}/status`, { status: newStatus });
      
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, status: newStatus } : order
      ));
    } catch (error) {
      console.error('Error updating order status:', error);
      setError('Failed to update order status. Please try again.');
    } finally {
      setUpdatingOrderId(null);
    }
  };
  
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const refreshOrders = () => {
    fetchVendorOrders();
  };

  // Function to handle image loading errors
  const handleImageError = (e) => {
    // Create a canvas element to generate a placeholder
    const canvas = document.createElement('canvas');
    canvas.width = 80;
    canvas.height = 80;
    const ctx = canvas.getContext('2d');
    
    // Draw background
    ctx.fillStyle = '#f0f2f5';
    ctx.fillRect(0, 0, 80, 80);
    
    // Draw cake icon
    ctx.fillStyle = '#a0aec0';
    ctx.beginPath();
    ctx.moveTo(20, 50);
    ctx.lineTo(60, 50);
    ctx.lineTo(55, 30);
    ctx.lineTo(25, 30);
    ctx.closePath();
    ctx.fill();
    
    // Draw decoration
    ctx.fillStyle = '#e9d8fd';
    for (let i = 25; i <= 55; i += 10) {
      ctx.beginPath();
      ctx.arc(i, 25, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Set the canvas content as the image source
    e.target.src = canvas.toDataURL();
    e.target.style.backgroundColor = '#f0f2f5';
  };

  if (loading) {
    return (
      <div className="vendor-order-manager">
        <div className="manager-header">
          <h2>Manage Your Orders</h2>
          <p>Welcome, {user?.name}! View and manage your customer orders here.</p>
        </div>
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="vendor-order-manager">
        <div className="manager-header">
          <h2>Manage Your Orders</h2>
          <p>Welcome, {user?.name}! View and manage your customer orders here.</p>
        </div>
        <div className="error-message">
          <p>{error}</p>
          <button onClick={refreshOrders} className="retry-button">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="vendor-order-manager">
      <div className="manager-header">
        <div className="header-content">
          <h2>Manage Your Orders</h2>
          <p>Welcome, {user?.name}! View and manage your customer orders here.</p>
        </div>
        <div className="header-actions">
          <button onClick={refreshOrders} className="refresh-button">
            <i className="fas fa-sync-alt"></i> Refresh Orders
          </button>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <div className="no-orders-icon">
            <i className="fas fa-box-open"></i>
          </div>
          <h3>No orders yet</h3>
          <p>You haven't received any orders yet. They will appear here when customers purchase your cakes.</p>
        </div>
      ) : (
        <div className="orders-container">
          <div className="orders-summary">
            <div className="summary-card">
              <div className="summary-icon total">
                <i className="fas fa-clipboard-list"></i>
              </div>
              <div className="summary-content">
                <h3>{orders.length}</h3>
                <p>Total Orders</p>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon pending">
                <i className="fas fa-clock"></i>
              </div>
              <div className="summary-content">
                <h3>{orders.filter(o => o.status === 'pending').length}</h3>
                <p>Pending</p>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon preparing">
                <i className="fas fa-utensils"></i>
              </div>
              <div className="summary-content">
                <h3>{orders.filter(o => o.status === 'preparing').length}</h3>
                <p>Preparing</p>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon delivered">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="summary-content">
                <h3>{orders.filter(o => o.status === 'delivered').length}</h3>
                <p>Delivered</p>
              </div>
            </div>
          </div>

          <div className="orders-list">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h4>Order #{order._id.substring(order._id.length - 6)}</h4>
                    <span className="order-date">{formatDate(order.createdAt)}</span>
                  </div>
                  <div className="order-status">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                      disabled={updatingOrderId === order._id}
                      className={`status-select ${order.status}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="preparing">Preparing</option>
                      <option value="out_for_delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    {updatingOrderId === order._id && (
                      <span className="updating">
                        <i className="fas fa-spinner fa-spin"></i> Updating...
                      </span>
                    )}
                  </div>
                </div>

                <div className="order-details">
                  <div className="customer-info">
                    <h5>
                      <i className="fas fa-user"></i>
                      Customer Information
                    </h5>
                    <div className="info-grid">
                      <div className="info-item">
                        <span className="info-label">Name:</span>
                        <span className="info-value">{order.user?.name}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Email:</span>
                        <span className="info-value">{order.user?.email}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Phone:</span>
                        <span className="info-value">{order.shippingInfo?.phone || 'N/A'}</span>
                      </div>
                      <div className="info-item full-width">
                        <span className="info-label">Address:</span>
                        <span className="info-value">
                          {order.shippingInfo?.address}, {order.shippingInfo?.city}, {order.shippingInfo?.state} {order.shippingInfo?.zipCode}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="order-items">
                    <h5>
                      <i className="fas fa-birthday-cake"></i>
                      Order Items
                    </h5>
                    {order.orderItems.map((item, index) => (
                      <div key={index} className="order-item">
                        <div className="item-image">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            onError={handleImageError}
                          />
                        </div>
                        <div className="item-details">
                          <p className="item-name">{item.name}</p>
                          <div className="item-meta">
                            <span className="item-quantity">Qty: {item.quantity}</span>
                            <span className="item-price">₹{item.price} each</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="order-footer">
                  <div className="payment-info">
                    <div className="payment-status">
                      <span className={`payment-badge ${order.isPaid ? 'paid' : 'pending'}`}>
                        {order.isPaid ? 'Paid' : 'Pending'}
                      </span>
                    </div>
                    <p className="payment-method">{order.paymentMethod}</p>
                    {order.isPaid && order.paidAt && (
                      <p className="payment-date">Paid on {formatDate(order.paidAt)}</p>
                    )}
                  </div>
                  <div className="order-total">
                    <h4>Total: ₹{order.totalPrice}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorOrderManager;