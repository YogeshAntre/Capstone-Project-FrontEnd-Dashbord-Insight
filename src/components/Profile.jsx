
import React, { useState, useEffect } from 'react';
import '../styles/Profile.css';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { accessToken } = useAuth();
  const [profile, setProfile] = useState({
    username: '',
    email: '',
    is_staff: false
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showProfile, setShowProfile] = useState(false);

  // Fetch user profile
  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://127.0.0.1:8000/auth/profile/', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('Ganpati',data)
        setProfile(data);
      } else {
        console.error('Failed to fetch profile');
        setMessage('Failed to load profile');
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      setMessage('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  // Update user profile
  const updateProfile = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      const response = await fetch('http://127.0.0.1:8000/auth/profile/', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: profile.email
        })
      });

      if (response.ok) {
        const data = await response.json();
        setMessage(data.message || 'Profile updated successfully!');
        await fetchProfile();
        setIsEditing(false);
        setTimeout(() => setMessage(''), 3000);
      } else {
        const errorData = await response.json();
        setMessage(errorData.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  // Toggle profile visibility
  const toggleProfile = async () => {
    if (!showProfile) {
      // If showing profile for the first time, fetch data
      await fetchProfile();
    }
    setShowProfile(!showProfile);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  // Close profile when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showProfile && !e.target.closest('.profile-container')) {
        setShowProfile(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showProfile]);

  return (
    <div className="profile-wrapper">
      {/* Profile Toggle Button */}
      <button 
        className="profile-toggle-btn"
        onClick={toggleProfile}
      >
        {showProfile ? 'Hide Profile' : 'Show Profile'}
      </button>

      {/* Profile Content - Only shown when showProfile is true */}
      {showProfile && (
        <div className="profile-container">
          <button 
            className="profile-close-btn"
            onClick={() => setShowProfile(false)}
          >
            
          </button>

          <div className="profile-header">
            <div className="profile-avatar">
              <div className="avatar-circle">
                <span>{profile.username ? profile.username.charAt(0).toUpperCase() : 'U'}</span>
              </div>
            </div>
            <h1 className="profile-name">{profile.username || 'User'}</h1>
            <p className="profile-email">{profile.email}</p>
            {profile.is_staff && <p className="profile-staff">Staff Member</p>}
          </div>

          {message && (
            <div className={`profile-message ${message.includes('Failed') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}

          {isEditing ? (
            <form onSubmit={updateProfile} className="profile-form">
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  name="username"
                  value={profile.username}
                  onChange={handleInputChange}
                  disabled
                  className="disabled-field"
                />
                <small className="field-note">Username cannot be changed</small>
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Staff Status</label>
                <input
                  type="text"
                  value={profile.is_staff ? 'Yes' : 'No'}
                  disabled
                  className="disabled-field"
                />
                <small className="field-note">Staff status is managed by administrators</small>
              </div>

              <div className="form-actions">
                <button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button type="button" onClick={() => setIsEditing(false)} disabled={loading}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-details">
              <div className="detail-item">
                <label>Username:</label>
                <span>{profile.username}</span>
              </div>
              <div className="detail-item">
                <label>Email:</label>
                <span>{profile.email}</span>
              </div>
              <div className="detail-item">
                <label>Staff Status:</label>
                <span>{profile.is_staff ? 'Yes' : 'No'}</span>
              </div>
              
              <button 
                onClick={() => setIsEditing(true)}
                className="edit-button"
                disabled={loading}
              >
                Edit Profile
              </button>
            </div>
          )
          }
        </div>
      )}
    </div>
  );
};

export default Profile;