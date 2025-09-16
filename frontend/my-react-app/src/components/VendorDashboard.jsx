// import React, { useState, useEffect } from 'react';
// import { useSearchParams } from 'react-router-dom';
// import VendorCakeManager from './VendorCakeManager';
// import VendorOrderManager from './VendorOrderManager';
// import './VendorDashboard.css';

// const VendorDashboard = () => {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const [activeTab, setActiveTab] = useState('cakes');

//   // Sync tab state with URL parameter
//   useEffect(() => {
//     const tab = searchParams.get('tab');
//     if (tab && (tab === 'cakes' || tab === 'orders')) {
//       setActiveTab(tab);
//     } else {
//       // Set default tab if none specified or invalid
//       setActiveTab('cakes');
//       setSearchParams({ tab: 'cakes' });
//     }
//   }, [searchParams, setSearchParams]);

//   const handleTabChange = (tab) => {
//     setActiveTab(tab);
//     // Update URL without page reload
//     setSearchParams({ tab });
//   };

//   return (
//     <div className="vendor-dashboard">
//       <div className="dashboard-header">
//         <h1>Vendor Dashboard</h1>
//         <p>Manage your cakes and orders in one place</p>
//       </div>
      
//       <div className="dashboard-tabs">
//         <button 
//           className={activeTab === 'cakes' ? 'active' : ''}
//           onClick={() => handleTabChange('cakes')}
//         >
//           <i className="fas fa-birthday-cake"></i> Manage Cakes
//         </button>
//         <button 
//           className={activeTab === 'orders' ? 'active' : ''}
//           onClick={() => handleTabChange('orders')}
//         >
//           <i className="fas fa-shopping-bag"></i> Manage Orders
//         </button>
//       </div>
      
//       <div className="dashboard-content">
//         {activeTab === 'cakes' ? <VendorCakeManager /> : <VendorOrderManager />}
//       </div>
//     </div>
//   );
// };

// export default VendorDashboard;

import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import VendorCakeManager from './VendorCakeManager';
import VendorOrderManager from './VendorOrderManager';
import './VendorDashboard.css';
import { FaArrowLeft } from 'react-icons/fa'; // Import the arrow icon

const VendorDashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('cakes');
  const navigate = useNavigate(); // Initialize navigate function

  // Sync tab state with URL parameter
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && (tab === 'cakes' || tab === 'orders')) {
      setActiveTab(tab);
    } else {
      // Set default tab if none specified or invalid
      setActiveTab('cakes');
      setSearchParams({ tab: 'cakes' });
    }
  }, [searchParams, setSearchParams]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    // Update URL without page reload
    setSearchParams({ tab });
  };

  return (
    <div className="vendor-dashboard">
      <div className="dashboard-header">
        <button 
          onClick={() => navigate('/')}
          className="back-to-home-btn"
        >
          <FaArrowLeft /> Back to Home
        </button>
        <h1>Vendor Dashboard</h1>
        <p>Manage your cakes and orders in one place</p>
      </div>
      
      <div className="dashboard-tabs">
        <button 
          className={activeTab === 'cakes' ? 'active' : ''}
          onClick={() => handleTabChange('cakes')}
        >
          <i className="fas fa-birthday-cake"></i> Manage Cakes
        </button>
        <button 
          className={activeTab === 'orders' ? 'active' : ''}
          onClick={() => handleTabChange('orders')}
        >
          <i className="fas fa-shopping-bag"></i> Manage Orders
        </button>
      </div>
      
      <div className="dashboard-content">
        {activeTab === 'cakes' ? <VendorCakeManager /> : <VendorOrderManager />}
      </div>
    </div>
  );
};

export default VendorDashboard;