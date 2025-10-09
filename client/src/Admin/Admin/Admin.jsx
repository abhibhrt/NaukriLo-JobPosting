import React, { useState, useEffect } from 'react';
import AdminAuth from './AdminAuth';
import AdminDashboard from './AdminDashboard';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');

  // Restore auth state from localStorage
  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('user-info'));
    const fetchAdmin = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/self`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${userInfo.token}`
          }
        });
        if (response.ok) {
          setIsAuthenticated(true);
          setUsername(userInfo.admin.username);
        }

      } catch (err) {
        console.log(err);
      }
    }

    fetchAdmin()
  }, []);

  const handleLoginSuccess = (data) => {
    setIsAuthenticated(true);
    localStorage.setItem('user-info', JSON.stringify(data));
    setUsername(data.username);
  };

  const handleLogout = () => {
    localStorage.removeItem('user-info');
    setIsAuthenticated(false);
    setUsername('');
  };

  return (
    <div className="admin-panel">
      {!isAuthenticated ? (
        <AdminAuth onLoginSuccess={handleLoginSuccess} />
      ) : (
        <AdminDashboard username={username} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default Admin;
