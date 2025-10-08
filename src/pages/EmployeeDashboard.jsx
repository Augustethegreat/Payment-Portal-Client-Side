import React, { useState, useEffect } from 'react';
import { employeeAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FiCheckCircle, FiAlertCircle, FiSend } from 'react-icons/fi';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTransactions, setSelectedTransactions] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await employeeAPI.getTransactions();
      setTransactions(response.data.transactions);
    } catch (err) {
      setError('Failed to fetch transactions');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (transactionId) => {
    setError('');
    setSuccess('');
    setProcessing(true);

    try {
      const response = await employeeAPI.verifyTransaction(transactionId);
      
      if (response.data.success) {
        setSuccess('Transaction verified successfully!');
        setTransactions(transactions.filter(t => t.id !== transactionId));
        setSelectedTransactions(selectedTransactions.filter(id => id !== transactionId));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to verify transaction');
    } finally {
      setProcessing(false);
    }
  };

  const handleSelectTransaction = (transactionId) => {
    if (selectedTransactions.includes(transactionId)) {
      setSelectedTransactions(selectedTransactions.filter(id => id !== transactionId));
    } else {
      setSelectedTransactions([...selectedTransactions, transactionId]);
    }
  };

  const handleSubmitToSwift = async () => {
    if (selectedTransactions.length === 0) {
      setError('Please select transactions to submit');
      return;
    }

    const allVerified = selectedTransactions.every(id => {
      const transaction = transactions.find(t => t.id === id);
      return transaction?.verified;
    });

    if (!allVerified) {
      setError('All transactions must be verified before submitting to SWIFT');
      return;
    }

    setError('');
    setSuccess('');
    setProcessing(true);

    try {
      const response = await employeeAPI.submitToSwift(selectedTransactions);
      
      if (response.data.success) {
        setSuccess(`${selectedTransactions.length} transaction(s) submitted to SWIFT successfully!`);
        setSelectedTransactions([]);
        fetchTransactions();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit to SWIFT');
    } finally {
      setProcessing(false);
    }
  };

  const pendingTransactions = transactions.filter(t => !t.verified);
  const verifiedTransactions = transactions.filter(t => t.verified);

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
  <h1 className="dashboard-title">Employee Portal</h1>
  <p className="dashboard-subtitle">Verify and submit international payment transactions</p>
</div>

        <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
          <div className="stats-card" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
            <FiAlertCircle style={{ fontSize: '2rem', marginBottom: '0.5rem' }} />
            <div className="stats-number">{pendingTransactions.length}</div>
            <div className="stats-label">Pending Verification</div>
          </div>
          <div className="stats-card" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
            <FiCheckCircle style={{ fontSize: '2rem', marginBottom: '0.5rem' }} />
            <div className="stats-number">{verifiedTransactions.length}</div>
            <div className="stats-label">Verified (Ready for SWIFT)</div>
          </div>
        </div>

        {error && (
          <div className="alert alert-error">{error}</div>
        )}

        {success && (
          <div className="alert alert-success">{success}</div>
        )}

        {verifiedTransactions.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <button 
              onClick={handleSubmitToSwift}
              className="btn btn-success"
              disabled={selectedTransactions.length === 0 || processing}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <FiSend />
              {processing ? 'Submitting...' : `Submit ${selectedTransactions.length} to SWIFT`}
            </button>
            <small style={{ color: '#64748b', marginTop: '0.5rem', display: 'block' }}>
              Select verified transactions and click to submit to SWIFT network
            </small>
          </div>
        )}

        <div className="card">
          <h2 className="card-header">Pending Verification ({pendingTransactions.length})</h2>
          
          {loading ? (
            <div className="loading">Loading transactions...</div>
          ) : pendingTransactions.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>
              No pending transactions to verify.
            </p>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Customer</th>
                    <th>Payee</th>
                    <th>Amount</th>
                    <th>Currency</th>
                    <th>Payee Account</th>
                    <th>SWIFT Code</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingTransactions.map((transaction) => (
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
                      <td>{transaction.payeeName}</td>
                      <td style={{ fontWeight: 600 }}>
                        {transaction.amount.toFixed(2)}
                      </td>
                      <td>{transaction.currency}</td>
                      <td style={{ fontFamily: 'monospace' }}>
                        {transaction.payeeAccountNumber}
                      </td>
                      <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>
                        {transaction.swiftCode}
                      </td>
                      <td>
                        <button
                          onClick={() => handleVerify(transaction.id)}
                          className="btn btn-success"
                          disabled={processing}
                          style={{ 
                            padding: '0.5rem 1rem',
                            fontSize: '0.875rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}
                        >
                          <FiCheckCircle />
                          Verify
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {verifiedTransactions.length > 0 && (
          <div className="card" style={{ marginTop: '2rem' }}>
            <h2 className="card-header">Verified Transactions ({verifiedTransactions.length})</h2>
            <p style={{ color: '#64748b', marginBottom: '1rem' }}>
              Select transactions to submit to SWIFT network
            </p>
            
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>
                      <input
                        type="checkbox"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedTransactions(verifiedTransactions.map(t => t.id));
                          } else {
                            setSelectedTransactions([]);
                          }
                        }}
                        checked={selectedTransactions.length === verifiedTransactions.length && verifiedTransactions.length > 0}
                      />
                    </th>
                    <th>Date</th>
                    <th>Customer</th>
                    <th>Payee</th>
                    <th>Amount</th>
                    <th>Currency</th>
                    <th>SWIFT Code</th>
                    <th>Verified By</th>
                  </tr>
                </thead>
                <tbody>
                  {verifiedTransactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedTransactions.includes(transaction.id)}
                          onChange={() => handleSelectTransaction(transaction.id)}
                        />
                      </td>
                      <td>{new Date(transaction.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div>
                          <div style={{ fontWeight: 600 }}>{transaction.customerName}</div>
                          <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                            {transaction.customerAccountNumber}
                          </div>
                        </div>
                      </td>
                      <td>{transaction.payeeName}</td>
                      <td style={{ fontWeight: 600 }}>
                        {transaction.amount.toFixed(2)}
                      </td>
                      <td>{transaction.currency}</td>
                      <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>
                        {transaction.swiftCode}
                      </td>
                      <td>
                        <span className="badge badge-verified">
                          ✓ Verified
                        </span>
                        <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>
                          {new Date(transaction.verifiedAt).toLocaleString()}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeDashboard;