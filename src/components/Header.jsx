
import React from 'react';
import LogoutButton from './Logout';
import Profile from './Profile';

const Header = () => {
  // Use either local image or URL
  const logoUrl = '/cricket-logo.jpg'; // Local path in public folder
  

  return (
    <header className="dashboard-header">
      <div className="header-content">
        <div className="logo-container">
          <img 
            src={logoUrl} 
            alt="Cricket Logo" 
            className="logo"
            onError={(e) => {
              // Fallback if image fails to load
              e.target.style.display = 'none';
            }}
          />
        </div>
        <div className="header-text">
          <h1>Cricket Dashboard</h1>
          <p>Real-time cricket statistics and performance metrics</p>
        </div>
       <Profile/>
        <LogoutButton/>
  
      </div>
    </header>
  );
};

export default Header;