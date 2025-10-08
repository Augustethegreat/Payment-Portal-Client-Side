import React from 'react';
import { Link } from 'react-router-dom';
import { FiShield, FiLock, FiZap } from 'react-icons/fi';

const Home = () => {
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
        color: 'white',
        padding: '6rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1.5rem' }}>
            🏦 SecurePay International
          </h1>
          <p style={{ fontSize: '1.25rem', marginBottom: '3rem', opacity: 0.9 }}>
            Secure International Payment Portal for Global Transactions
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary" style={{ 
              background: 'white', 
              color: '#2563eb',
              padding: '1rem 2rem',
              fontSize: '1.125rem'
            }}>
              Get Started
            </Link>
            <Link to="/login" className="btn btn-outline" style={{
              border: '2px solid white',
              color: 'white',
              padding: '1rem 2rem',
              fontSize: '1.125rem'
            }}>
              Customer Login
            </Link>
            <Link to="/employee-login" className="btn btn-outline" style={{
              border: '2px solid white',
              color: 'white',
              padding: '1rem 2rem',
              fontSize: '1.125rem'
            }}>
              Employee Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 0', background: 'white' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem', fontWeight: 700 }}>
            Why Choose SecurePay?
          </h2>
          <div className="grid grid-2">
            <div className="card" style={{ textAlign: 'center' }}>
              <FiShield style={{ fontSize: '3rem', color: '#2563eb', margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 600 }}>
                Bank-Grade Security
              </h3>
              <p style={{ color: '#64748b' }}>
                Protected with SSL encryption, password hashing, and advanced security measures against all common attacks.
              </p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <FiLock style={{ fontSize: '3rem', color: '#2563eb', margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 600 }}>
                SWIFT Integration
              </h3>
              <p style={{ color: '#64748b' }}>
                Direct integration with SWIFT network for reliable international payments to over 200 countries.
              </p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <FiZap style={{ fontSize: '3rem', color: '#2563eb', margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 600 }}>
                Fast Processing
              </h3>
              <p style={{ color: '#64748b' }}>
                Transactions verified by our dedicated team and submitted to SWIFT within 24 hours.
              </p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', margin: '0 auto 1rem' }}>🔐</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 600 }}>
                Protected Accounts
              </h3>
              <p style={{ color: '#64748b' }}>
                Multi-layer authentication, session protection, and real-time fraud detection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        background: '#0f172a', 
        color: 'white', 
        padding: '2rem 0', 
        textAlign: 'center' 
      }}>
        <div className="container">
          <p>&copy; 2025 SecurePay International. All rights reserved.</p>
          <p style={{ marginTop: '0.5rem', opacity: 0.7, fontSize: '0.875rem' }}>
            Student Project - APDS7311 Assignment
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;