// import React from 'react';

// const Header = () => {
//   const logoUrl = '/cricket-logo.jpg';
//   return (
//     <header className="dashboard-header">
//     <div className="header-content">
//       <div className="logo-container">
//         <img 
//           src={logoUrl} 
//           alt="Cricket Logo" 
//           className="logo"
//           onError={(e) => {
//             // Fallback if image fails to load
//             e.target.style.display = 'none';
//           }}
//         />
//       </div>
//       <div className="header-text">
//         <h1>Cricket Dashboard</h1>
//         <p>Real-time cricket statistics and performance metrics</p>
//       </div>
//     </div>
//   </header>
//   );
// };

// export default Header;
import React from 'react';
import LogoutButton from './Logout';
import Profile from './Profile';

const Header = () => {
  // Use either local image or URL
  const logoUrl = '/cricket-logo.jpg'; // Local path in public folder
  // OR use the URL from your image:
  // const logoUrl = 'https://th.bing.com/th/id/OIP.9kD5w6QZQ7ZQ2ZQ2ZQ2ZQ2ZQ?w=150&h=150&c=7&r=0&o=5&pid=1.7';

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