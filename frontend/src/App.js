import React, { useState } from 'react';
import UserDetailsView from './pages/UserDetailsView';
import VendorDealingDetailsView from './pages/VendorDealingDetailsView';
import './styles/dashboard.css';

function App() {
  const [activeTab, setActiveTab] = useState('user-details');

  return (
    <div className="dashboard-container">
      <header className="header">
        <h1>
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4.5a.5.5 0 0 0 .5-.5v-4h2v4a.5.5 0 0 0 .5.5H14a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L8.354 1.146zM12 14V9.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V14H3V7.207l5-5 5 5V14h-4z"/>
          </svg>
          Personalized Treks - Admin Panel
        </h1>
      </header>
      <main>
        <div className="tabs">
          <button 
            className={`tab-button ${activeTab === 'user-details' ? 'active' : ''}`} 
            onClick={() => setActiveTab('user-details')}
          >
            User Details
          </button>
          <button 
            className={`tab-button ${activeTab === 'vendor-dealing-details' ? 'active' : ''}`} 
            onClick={() => setActiveTab('vendor-dealing-details')}
          >
            Vendor Dealing Details
          </button>
        </div>
        <div className="tab-content" style={{ paddingTop: '24px' }}>
          {activeTab === 'user-details' && <UserDetailsView />}
          {activeTab === 'vendor-dealing-details' && <VendorDealingDetailsView />}
        </div>
      </main>
    </div>
  );
}

export default App;
