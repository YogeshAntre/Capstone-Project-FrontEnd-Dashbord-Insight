
import { useAuth } from "../context/AuthContext";
const LogoutButton = () => {
  const { logout, isAuthenticated } = useAuth();
    // console.log('LogoutButton username:', username);
  const handleLogout = () => {
    logout();
    // Optional: redirect after logout
    // navigate('/login');
  };

  if (!isAuthenticated) {
    return null; // Don't show logout button if not authenticated
  }

  return (
    <>
    
    <button onClick={handleLogout} className="logout-btn btn btn-danger">
      Logout
      
    </button>

    </>
  );
};

export default LogoutButton;