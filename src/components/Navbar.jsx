import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiUser } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            🏦 SecurePay International
          </Link>
          <div className="navbar-menu">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FiUser />
              <span style={{ fontWeight: 600 }}>{user?.fullName}</span>
              <span style={{ 
                padding: '0.25rem 0.75rem', 
                background: user?.role === 'employee' ? '#dbeafe' : '#d1fae5',
                color: user?.role === 'employee' ? '#1e40af' : '#065f46',
                borderRadius: '12px',
                fontSize: '0.875rem',
                fontWeight: 600,
                marginLeft: '0.5rem'
              }}>
                {user?.role}
              </span>
            </div>
            <button onClick={handleLogout} className="btn btn-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FiLogOut />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;