// // frontend/src/components/AdminDashboard.jsx
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useAuth } from '../context/AuthContext';
// import './AdminDashboard.css';

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState('pending-vendors');
//   const [pendingVendors, setPendingVendors] = useState([]);
//   const [allUsers, setAllUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const { user } = useAuth();

//   useEffect(() => {
//     if (activeTab === 'pending-vendors') {
//       fetchPendingVendors();
//     } else if (activeTab === 'all-users') {
//       fetchAllUsers();
//     }
//   }, [activeTab]);

//   const fetchPendingVendors = async () => {
//     try {
//       const response = await axios.get('/admin/vendors/pending');
//       setPendingVendors(response.data);
//     } catch (error) {
//       console.error('Error fetching pending vendors:', error);
//     }
//   };

//   const fetchAllUsers = async () => {
//     try {
//       const response = await axios.get('/admin/users');
//       setAllUsers(response.data);
//     } catch (error) {
//       console.error('Error fetching users:', error);
//     }
//   };

//   const handleApproveVendor = async (vendorId) => {
//     try {
//       await axios.put(`/admin/vendors/approve/${vendorId}`);
//       setPendingVendors(pendingVendors.filter(v => v._id !== vendorId));
//       alert('Vendor approved successfully!');
//     } catch (error) {
//       console.error('Error approving vendor:', error);
//     }
//   };

//   const handleRejectVendor = async (vendorId) => {
//     try {
//       await axios.put(`/admin/vendors/reject/${vendorId}`);
//       setPendingVendors(pendingVendors.filter(v => v._id !== vendorId));
//       alert('Vendor rejected.');
//     } catch (error) {
//       console.error('Error rejecting vendor:', error);
//     }
//   };

//   const tabs = [
//     { id: 'pending-vendors', label: 'Vendor Approvals', icon: '⏳' },
//     { id: 'all-users', label: 'All Users', icon: '👥' },
//     { id: 'all-cakes', label: 'All Cakes', icon: '🎂' },
//     { id: 'all-orders', label: 'All Orders', icon: '📦' },
//     { id: 'analytics', label: 'Analytics', icon: '📊' }
//   ];

//   return (
//     <div className="admin-dashboard">
//       <div className="admin-header">
//         <h1>Admin Dashboard</h1>
//         <p>Welcome, {user?.name}! Manage the entire platform here.</p>
//       </div>

//       <div className="admin-tabs">
//         {tabs.map(tab => (
//           <button
//             key={tab.id}
//             className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
//             onClick={() => setActiveTab(tab.id)}
//           >
//             <span className="tab-icon">{tab.icon}</span>
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       <div className="admin-content">
//         {activeTab === 'pending-vendors' && (
//           <div className="pending-vendors">
//             <h2>Pending Vendor Approvals ({pendingVendors.length})</h2>
//             {pendingVendors.length === 0 ? (
//               <p className="no-data">No pending vendor applications</p>
//             ) : (
//               <div className="vendors-grid">
//                 {pendingVendors.map(vendor => (
//                   <div key={vendor._id} className="vendor-card">
//                     <h3>{vendor.businessName}</h3>
//                     <p><strong>Owner:</strong> {vendor.name}</p>
//                     <p><strong>Email:</strong> {vendor.email}</p>
//                     <p><strong>Phone:</strong> {vendor.businessPhone}</p>
//                     <p><strong>Address:</strong> {vendor.businessAddress}</p>
//                     <div className="vendor-actions">
//                       <button 
//                         onClick={() => handleApproveVendor(vendor._id)}
//                         className="approve-btn"
//                       >
//                         Approve
//                       </button>
//                       <button 
//                         onClick={() => handleRejectVendor(vendor._id)}
//                         className="reject-btn"
//                       >
//                         Reject
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         )}

//         {activeTab === 'all-users' && (
//           <div className="all-users">
//             <h2>All Users ({allUsers.length})</h2>
//             <table className="users-table">
//               <thead>
//                 <tr>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Role</th>
//                   <th>Status</th>
//                   <th>Joined</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {allUsers.map(user => (
//                   <tr key={user._id}>
//                     <td>{user.name}</td>
//                     <td>{user.email}</td>
//                     <td>
//                       <span className={`role-badge ${user.role}`}>
//                         {user.role}
//                       </span>
//                     </td>
//                     <td>
//                       {user.role === 'vendor' && (
//                         <span className={`status-badge ${user.vendorStatus}`}>
//                           {user.vendorStatus}
//                         </span>
//                       )}
//                     </td>
//                     <td>{new Date(user.createdAt).toLocaleDateString()}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {/* Add other tabs for cakes, orders, analytics */}
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;



// frontend/src/components/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('pending-vendors');
  const [pendingVendors, setPendingVendors] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user, logout } = useAuth(); // Destructure logout function from useAuth

  useEffect(() => {
    if (activeTab === 'pending-vendors') {
      fetchPendingVendors();
    } else if (activeTab === 'all-users') {
      fetchAllUsers();
    }
  }, [activeTab]);

  const fetchPendingVendors = async () => {
    try {
      const response = await axios.get('/admin/vendors/pending');
      setPendingVendors(response.data);
    } catch (error) {
      console.error('Error fetching pending vendors:', error);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const response = await axios.get('/admin/users');
      setAllUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleApproveVendor = async (vendorId) => {
    try {
      await axios.put(`/admin/vendors/approve/${vendorId}`);
      setPendingVendors(pendingVendors.filter(v => v._id !== vendorId));
      alert('Vendor approved successfully!');
    } catch (error) {
      console.error('Error approving vendor:', error);
    }
  };

  const handleRejectVendor = async (vendorId) => {
    try {
      await axios.put(`/admin/vendors/reject/${vendorId}`);
      setPendingVendors(pendingVendors.filter(v => v._id !== vendorId));
      alert('Vendor rejected.');
    } catch (error) {
      console.error('Error rejecting vendor:', error);
    }
  };

  const tabs = [
    { id: 'pending-vendors', label: 'Vendor Approvals', icon: '⏳' },
    { id: 'all-users', label: 'All Users', icon: '👥' },
    { id: 'all-cakes', label: 'All Cakes', icon: '🎂' },
    { id: 'all-orders', label: 'All Orders', icon: '📦' },
    { id: 'analytics', label: 'Analytics', icon: '📊' }
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div className="header-content">
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user?.name}! Manage the entire platform here.</p>
        </div>
        <button 
          onClick={logout}
          className="logout-btn"
        >
          Logout
        </button>
      </div>

      <div className="admin-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div className="admin-content">
        {activeTab === 'pending-vendors' && (
          <div className="pending-vendors">
            <h2>Pending Vendor Approvals ({pendingVendors.length})</h2>
            {pendingVendors.length === 0 ? (
              <p className="no-data">No pending vendor applications</p>
            ) : (
              <div className="vendors-grid">
                {pendingVendors.map(vendor => (
                  <div key={vendor._id} className="vendor-card">
                    <h3>{vendor.businessName}</h3>
                    <p><strong>Owner:</strong> {vendor.name}</p>
                    <p><strong>Email:</strong> {vendor.email}</p>
                    <p><strong>Phone:</strong> {vendor.businessPhone}</p>
                    <p><strong>Address:</strong> {vendor.businessAddress}</p>
                    <div className="vendor-actions">
                      <button 
                        onClick={() => handleApproveVendor(vendor._id)}
                        className="approve-btn"
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => handleRejectVendor(vendor._id)}
                        className="reject-btn"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'all-users' && (
          <div className="all-users">
            <h2>All Users ({allUsers.length})</h2>
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {allUsers.map(user => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${user.role}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      {user.role === 'vendor' && (
                        <span className={`status-badge ${user.vendorStatus}`}>
                          {user.vendorStatus}
                        </span>
                      )}
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Add other tabs for cakes, orders, analytics */}
      </div>
    </div>
  );
};

export default AdminDashboard;