// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import './OrderHistory.css';

// const OrderHistory = () => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const { user, token } = useAuth();
//   const navigate = useNavigate();
  
//   const API_BASE_URL = 'http://localhost:5000';

//   useEffect(() => {
//     if (!user) {
//       navigate('/login');
//       return;
//     }
    
//     fetchOrders();
//   }, [user, navigate, token]);

//   const fetchOrders = async () => {
//     try {
//       setLoading(true);
//       setError('');
//       const response = await fetch(`${API_BASE_URL}/api/orders/my-orders`, {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
      
//       if (response.ok) {
//         const data = await response.json();
//         setOrders(data);
//       } else if (response.status === 401) {
//         setError('Please log in again to view your orders');
//       } else {
//         setError('Failed to load your orders. Please try again.');
//       }
//     } catch (error) {
//       console.error('Error fetching orders:', error);
//       setError('Network error. Please check your connection and try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleTrackOrder = (orderId, e) => {
//     e.stopPropagation();
//     navigate(`/order-tracking/${orderId}`);
//   };

//   const handleViewDetails = (orderId, e) => {
//     e.stopPropagation();
//     navigate(`/order-details/${orderId}`);
//   };

//   const handleOrderClick = (orderId) => {
//     navigate(`/order-details/${orderId}`);
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'delivered':
//         return '#4caf50';
//       case 'cancelled':
//         return '#f44336';
//       case 'processing':
//         return '#2196f3';
//       case 'out_for_delivery':
//         return '#ff9800';
//       case 'pending':
//         return '#ff9800';
//       case 'confirmed':
//         return '#2196f3';
//       case 'preparing':
//         return '#9c27b0';
//       default:
//         return '#9e9e9e';
//     }
//   };

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'delivered':
//         return '✓';
//       case 'cancelled':
//         return '✕';
//       case 'processing':
//         return '⏳';
//       case 'out_for_delivery':
//         return '🚚';
//       case 'pending':
//         return '⏱️';
//       case 'confirmed':
//         return '✓';
//       case 'preparing':
//         return '👨‍🍳';
//       default:
//         return '📦';
//     }
//   };

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('en-IN', {
//       day: 'numeric',
//       month: 'short',
//       year: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   const OrderStatusBar = ({ status }) => {
//     const statusSteps = [
//       { id: 'pending', label: 'Pending' },
//       { id: 'confirmed', label: 'Confirmed' },
//       { id: 'preparing', label: 'Preparing' },
//       { id: 'out_for_delivery', label: 'Out for Delivery' },
//       { id: 'delivered', label: 'Delivered' }
//     ];
    
//     const currentStatusIndex = statusSteps.findIndex(step => step.id === status);
    
//     return (
//       <div className="status-progress-bar">
//         {statusSteps.map((step, index) => (
//           <div 
//             key={step.id} 
//             className={`status-step ${index <= currentStatusIndex ? 'completed' : ''} ${index === currentStatusIndex ? 'current' : ''}`}
//           >
//             <div className="step-icon">
//               {index <= currentStatusIndex ? '✓' : index}
//             </div>
//             <div className="step-label">{step.label}</div>
//           </div>
//         ))}
//       </div>
//     );
//   };

//   if (loading) {
//     return (
//       <div className="order-history-container">
//         <div className="loading">
//           <div className="loading-spinner"></div>
//           <p>Loading your orders...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="order-history-container">
//         <div className="error-state">
//           <div className="error-icon">⚠️</div>
//           <h2>Unable to Load Orders</h2>
//           <p>{error}</p>
//           <button onClick={fetchOrders} className="retry-button">
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="order-history-container">
//       <div className="order-history-header">
//         <h1>Your Orders</h1>
//         <p>Track and manage your orders</p>
//         <button onClick={fetchOrders} className="refresh-button">
//           Refresh
//         </button>
//       </div>
      
//       {orders.length === 0 ? (
//         <div className="no-orders">
//           <div className="no-orders-icon">📦</div>
//           <h2>No orders yet</h2>
//           <p>You haven't placed any orders yet. Start shopping to see your orders here.</p>
//           <button onClick={() => navigate('/')} className="continue-shopping-btn">
//             Continue Shopping
//           </button>
//         </div>
//       ) : (
//         <div className="orders-list">
//           {orders.map(order => (
//             <div 
//               key={order._id} 
//               className="order-card"
//               onClick={() => handleOrderClick(order._id)}
//             >
//               <div className="order-header">
//                 <div className="order-info">
//                   <h3>Order #{order._id.slice(-8).toUpperCase()}</h3>
//                   <p>Placed on {formatDate(order.createdAt)}</p>
//                   {order.deliveredAt && (
//                     <p>Delivered on {formatDate(order.deliveredAt)}</p>
//                   )}
//                 </div>
//                 <div className="order-status">
//                   <span 
//                     className="status-badge"
//                     style={{ backgroundColor: getStatusColor(order.status) }}
//                   >
//                     <span className="status-icon">{getStatusIcon(order.status)}</span>
//                     {order.status.replace(/_/g, ' ')}
//                   </span>
//                 </div>
//               </div>
              
//               <OrderStatusBar status={order.status} />
              
//               <div className="order-items">
//                 <h4>Items ({order.orderItems.length})</h4>
//                 {order.orderItems.map(item => (
//                   <div key={item._id} className="order-item">
//                     <img 
//                       src={item.image 
//                         ? `${API_BASE_URL}/uploads/${item.image}`
//                         : 'https://via.placeholder.com/60x60?text=No+Image'
//                       } 
//                       alt={item.name}
//                       className="item-image"
//                       onError={(e) => {
//                         e.target.src = 'https://via.placeholder.com/60x60?text=Image+Error';
//                       }}
//                     />
//                     <div className="item-details">
//                       <h4>{item.name}</h4>
//                       <p>Quantity: {item.quantity}</p>
//                       <p>Price: ₹{item.price * item.quantity}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
              
//               <div className="order-footer">
//                 <div className="order-total">
//                   <strong>Total: ₹{order.totalPrice}</strong>
//                   {order.shippingPrice > 0 ? (
//                     <span className="shipping-note">(Includes ₹{order.shippingPrice} shipping)</span>
//                   ) : (
//                     <span className="free-shipping">Free shipping</span>
//                   )}
//                 </div>
                
//                 <div className="order-actions" onClick={(e) => e.stopPropagation()}>
//                   <button 
//                     className="track-order-btn"
//                     onClick={(e) => handleTrackOrder(order._id, e)}
//                   >
//                     Track Order
//                   </button>
//                   <button 
//                     className="view-details-btn"
//                     onClick={(e) => handleViewDetails(order._id, e)}
//                   >
//                     View Details
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default OrderHistory;

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './OrderHistory.css';
import { FaArrowLeft } from 'react-icons/fa'; // Import the arrow icon

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, token } = useAuth();
  const navigate = useNavigate();
  
  const API_BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    fetchOrders();
  }, [user, navigate, token]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`${API_BASE_URL}/api/orders/my-orders`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      } else if (response.status === 401) {
        setError('Please log in again to view your orders');
      } else {
        setError('Failed to load your orders. Please try again.');
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleTrackOrder = (orderId, e) => {
    e.stopPropagation();
    navigate(`/order-tracking/${orderId}`);
  };

  const handleViewDetails = (orderId, e) => {
    e.stopPropagation();
    navigate(`/order-details/${orderId}`);
  };

  const handleOrderClick = (orderId) => {
    navigate(`/order-details/${orderId}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return '#4caf50';
      case 'cancelled':
        return '#f44336';
      case 'processing':
        return '#2196f3';
      case 'out_for_delivery':
        return '#ff9800';
      case 'pending':
        return '#ff9800';
      case 'confirmed':
        return '#2196f3';
      case 'preparing':
        return '#9c27b0';
      default:
        return '#9e9e9e';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return '✓';
      case 'cancelled':
        return '✕';
      case 'processing':
        return '⏳';
      case 'out_for_delivery':
        return '🚚';
      case 'pending':
        return '⏱️';
      case 'confirmed':
        return '✓';
      case 'preparing':
        return '👨‍🍳';
      default:
        return '📦';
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

  const OrderStatusBar = ({ status }) => {
    const statusSteps = [
      { id: 'pending', label: 'Pending' },
      { id: 'confirmed', label: 'Confirmed' },
      { id: 'preparing', label: 'Preparing' },
      { id: 'out_for_delivery', label: 'Out for Delivery' },
      { id: 'delivered', label: 'Delivered' }
    ];
    
    const currentStatusIndex = statusSteps.findIndex(step => step.id === status);
    
    return (
      <div className="status-progress-bar">
        {statusSteps.map((step, index) => (
          <div 
            key={step.id} 
            className={`status-step ${index <= currentStatusIndex ? 'completed' : ''} ${index === currentStatusIndex ? 'current' : ''}`}
          >
            <div className="step-icon">
              {index <= currentStatusIndex ? '✓' : index}
            </div>
            <div className="step-label">{step.label}</div>
          </div>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="order-history-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="order-history-container">
        <div className="error-state">
          <div className="error-icon">⚠️</div>
          <h2>Unable to Load Orders</h2>
          <p>{error}</p>
          <button onClick={fetchOrders} className="retry-button">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-history-container">
      <div className="order-history-header">
        <button 
          onClick={() => navigate('/')}
          className="back-to-home-btn"
        >
          <FaArrowLeft /> Back to Home
        </button>
        <h1>Your Orders</h1>
        <p>Track and manage your orders</p>
        <button onClick={fetchOrders} className="refresh-button">
          Refresh
        </button>
      </div>
      
      {orders.length === 0 ? (
        <div className="no-orders">
          <div className="no-orders-icon">📦</div>
          <h2>No orders yet</h2>
          <p>You haven't placed any orders yet. Start shopping to see your orders here.</p>
          <button onClick={() => navigate('/')} className="continue-shopping-btn">
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div 
              key={order._id} 
              className="order-card"
              onClick={() => handleOrderClick(order._id)}
            >
              <div className="order-header">
                <div className="order-info">
                  <h3>Order #{order._id.slice(-8).toUpperCase()}</h3>
                  <p>Placed on {formatDate(order.createdAt)}</p>
                  {order.deliveredAt && (
                    <p>Delivered on {formatDate(order.deliveredAt)}</p>
                  )}
                </div>
                <div className="order-status">
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    <span className="status-icon">{getStatusIcon(order.status)}</span>
                    {order.status.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>
              
              <OrderStatusBar status={order.status} />
              
              <div className="order-items">
                <h4>Items ({order.orderItems.length})</h4>
                {order.orderItems.map(item => (
                  <div key={item._id} className="order-item">
                    <img 
                      src={item.image 
                        ? `${API_BASE_URL}/uploads/${item.image}`
                        : 'https://via.placeholder.com/60x60?text=No+Image'
                      } 
                      alt={item.name}
                      className="item-image"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/60x60?text=Image+Error';
                      }}
                    />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: ₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="order-footer">
                <div className="order-total">
                  <strong>Total: ₹{order.totalPrice}</strong>
                  {order.shippingPrice > 0 ? (
                    <span className="shipping-note">(Includes ₹{order.shippingPrice} shipping)</span>
                  ) : (
                    <span className="free-shipping">Free shipping</span>
                  )}
                </div>
                
                <div className="order-actions" onClick={(e) => e.stopPropagation()}>
                  <button 
                    className="track-order-btn"
                    onClick={(e) => handleTrackOrder(order._id, e)}
                  >
                    Track Order
                  </button>
                  <button 
                    className="view-details-btn"
                    onClick={(e) => handleViewDetails(order._id, e)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;