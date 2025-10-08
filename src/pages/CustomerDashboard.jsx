import React, { useState, useEffect } from 'react';
import { paymentAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FiDollarSign, FiClock, FiCheckCircle } from 'react-icons/fi';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [balance, setBalance] = useState(0);
  const [receivedTransactions, setReceivedTransactions] = useState([]);

  const [formData, setFormData] = useState({
    amount: '',
    currency: 'USD',
    provider: 'SWIFT',
    payeeAccountNumber: '',
    payeeName: '',
    swiftCode: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchTransactions();
  fetchBalance();
  fetchReceivedTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await paymentAPI.getMyTransactions();
      setTransactions(response.data.transactions);
    } catch (err) {
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const validateForm = () => {
    if (!formData.amount || !formData.payeeAccountNumber || !formData.payeeName || !formData.swiftCode) {
      setError('All fields are required');
      return false;
    }

    if (parseFloat(formData.amount) <= 0) {
      setError('Amount must be greater than zero');
      return false;
    }

    if (!/^[0-9]{10,12}$/.test(formData.payeeAccountNumber)) {
      setError('Payee account number must be 10-12 digits');
      return false;
    }

    if (!/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(formData.swiftCode.toUpperCase())) {
      setError('Invalid SWIFT code format');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    try {
      const response = await paymentAPI.create({
        ...formData,
        swiftCode: formData.swiftCode.toUpperCase()
      });

      if (response.data.success) {
        setSuccess('Payment initiated successfully!');
        setFormData({
          amount: '',
          currency: 'USD',
          provider: 'SWIFT',
          payeeAccountNumber: '',
          payeeName: '',
          swiftCode: ''
        });
        setShowPaymentForm(false);
        fetchTransactions();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create payment');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge-pending',
      verified: 'badge-verified',
      submitted_to_swift: 'badge-submitted'
    };
    return badges[status] || 'badge-pending';
  };

  const stats = {
    total: transactions.length,
    pending: transactions.filter(t => t.status === 'pending').length,
    completed: transactions.filter(t => t.status === 'submitted_to_swift').length
  };

  const fetchBalance = async () => {
  try {
    const response = await paymentAPI.getBalance();
    setBalance(response.data.balance);
  } catch (err) {
    console.error('Error fetching balance:', err);
  }
};

const fetchReceivedTransactions = async () => {
  try {
    const response = await paymentAPI.getReceivedTransactions();
    setReceivedTransactions(response.data.transactions);
  } catch (err) {
    console.error('Error fetching received transactions:', err);
  }
};

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Welcome, {user?.fullName}</h1>
          <p className="dashboard-subtitle">Manage your international payments</p>
        </div>

        {/* Balance Card */}
        <div className="card" style={{ 
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          color: 'white',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '1rem', marginBottom: '0.5rem', opacity: 0.9 }}>Account Balance</h2>
          <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>
            ${balance.toFixed(2)}
          </div>
          <small style={{ opacity: 0.8 }}>Available for transactions</small>
        </div>

     
        <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
          <div className="stats-card">
            <FiDollarSign style={{ fontSize: '2rem', marginBottom: '0.5rem' }} />
            <div className="stats-number">{stats.total}</div>
            <div className="stats-label">Total Transactions</div>
          </div>
          <div className="stats-card" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
            <FiClock style={{ fontSize: '2rem', marginBottom: '0.5rem' }} />
            <div className="stats-number">{stats.pending}</div>
            <div className="stats-label">Pending Verification</div>
          </div>
        </div>

        {success && (
          <div className="alert alert-success">{success}</div>
        )}

        {/* Payment Form */}
        {!showPaymentForm ? (
          <button 
            onClick={() => setShowPaymentForm(true)} 
            className="btn btn-primary"
            style={{ marginBottom: '2rem' }}
          >
            + New Payment
          </button>
        ) : (
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 className="card-header" style={{ marginBottom: 0 }}>New International Payment</h2>
              <button 
                onClick={() => {
                  setShowPaymentForm(false);
                  setError('');
                }} 
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>

            {error && (
              <div className="alert alert-error">{error}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Amount</label>
                  <input
                    type="number"
                    step="0.01"
                    name="amount"
                    className="form-input"
                    placeholder="1000.00"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Currency</label>
                  <select
                    name="currency"
                    className="form-select"
                    value={formData.currency}
                    onChange={handleChange}
                    required
                  >
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="ZAR">ZAR - South African Rand</option>
                    <option value="JPY">JPY - Japanese Yen</option>
                    <option value="AUD">AUD - Australian Dollar</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Provider</label>
                <select
                  name="provider"
                  className="form-select"
                  value={formData.provider}
                  onChange={handleChange}
                  required
                >
                  <option value="SWIFT">SWIFT</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Payee Name</label>
                <input
                  type="text"
                  name="payeeName"
                  className="form-input"
                  placeholder="Jane Smith"
                  value={formData.payeeName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Payee Account Number</label>
                <input
                  type="text"
                  name="payeeAccountNumber"
                  className="form-input"
                  placeholder="9876543210"
                  maxLength="12"
                  value={formData.payeeAccountNumber}
                  onChange={handleChange}
                  required
                />
                <small style={{ color: '#64748b', fontSize: '0.875rem' }}>10-12 digits</small>
              </div>

              <div className="form-group">
                <label className="form-label">SWIFT Code</label>
                <input
                  type="text"
                  name="swiftCode"
                  className="form-input"
                  placeholder="ABCDZAJJ"
                  maxLength="11"
                  value={formData.swiftCode}
                  onChange={handleChange}
                  required
                />
                <small style={{ color: '#64748b', fontSize: '0.875rem' }}>8 or 11 characters</small>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary"
                style={{ width: '100%' }}
                disabled={submitting}
              >
                {submitting ? 'Processing...' : '💳 Pay Now'}
              </button>
            </form>
          </div>
        )}

        {/* Transactions Table */}
        <div className="card">
          <h2 className="card-header">My Transactions</h2>
          
          {loading ? (
            <div className="loading">Loading transactions...</div>
          ) : transactions.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>
              No transactions yet. Create your first payment!
            </p>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Payee</th>
                    <th>Amount</th>
                    <th>Currency</th>
                    <th>SWIFT Code</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>{new Date(transaction.createdAt).toLocaleDateString()}</td>
                      <td>{transaction.payeeName}</td>
                      <td style={{ fontWeight: 600 }}>{transaction.amount.toFixed(2)}</td>
                      <td>{transaction.currency}</td>
                      <td style={{ fontFamily: 'monospace' }}>{transaction.swiftCode}</td>
                      <td>
                        <span className={`badge ${getStatusBadge(transaction.status)}`}>
                          {transaction.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

{/* Received Transactions */}
{receivedTransactions.length > 0 && (
  <div className="card" style={{ marginTop: '2rem' }}>
    <h2 className="card-header">Received Payments ({receivedTransactions.length})</h2>
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>From</th>
            <th>Amount</th>
            <th>Currency</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {receivedTransactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>{new Date(transaction.createdAt).toLocaleDateString()}</td>
              <td>
                <div>
                  <div style={{ fontWeight: 600 }}>{transaction.customerName}</div>
                  <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                    {transaction.customerAccountNumber}
                  </div>
                </div>
              </td>
              <td style={{ fontWeight: 600, color: '#10b981' }}>
                +${transaction.amount.toFixed(2)}
              </td>
              <td>{transaction.currency}</td>
              <td>
                <span className="badge badge-verified">Received</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}



    </div>
  );
};

export default CustomerDashboard;