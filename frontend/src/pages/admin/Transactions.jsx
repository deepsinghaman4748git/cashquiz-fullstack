// src/pages/admin/Transactions.jsx
import React, { useEffect, useState } from 'react';

const API_BASE = '/api/admin';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [updatingTx, setUpdatingTx] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const token = localStorage.getItem('token');

  const fetchTx = async () => {
    const res = await fetch(`${API_BASE}/transactions`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setTransactions(data);
  };

  useEffect(() => {
    fetchTx();
  }, []);

  const handleUpdateStatus = async () => {
    if (!['approved', 'rejected'].includes(newStatus)) {
      alert('Select valid status');
      return;
    }
    await fetch(`${API_BASE}/transactions/${updatingTx._id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: newStatus }),
    });
    setUpdatingTx(null);
    setNewStatus('');
    fetchTx();
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Transactions</h2>
      <table className="min-w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-3 py-1">User</th>
            <th className="border px-3 py-1">Type</th>
            <th className="border px-3 py-1">Amount</th>
            <th className="border px-3 py-1">Status</th>
            <th className="border px-3 py-1">Date</th>
            <th className="border px-3 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx._id}>
              <td className="border px-3 py-1">{tx.user?.username || 'Unknown'}</td>
              <td className="border px-3 py-1">{tx.type}</td>
              <td className="border px-3 py-1">₹{tx.amount.toFixed(2)}</td>
              <td className="border px-3 py-1 capitalize">{tx.status}</td>
              <td className="border px-3 py-1">{new Date(tx.createdAt).toLocaleString()}</td>
              <td className="border px-3 py-1">
                {tx.status === 'pending' && (
                  <button
                    onClick={() => setUpdatingTx(tx)}
                    className="bg-yellow-500 px-2 rounded"
                  >
                    Update Status
                  </button>
                )}
              </td>
            </tr>
          ))}
          {transactions.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center p-4 text-gray-600">
                No transactions found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Update Status Modal */}
      {updatingTx && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow w-80">
            <h3 className="text-lg font-semibold mb-3">
              Update Status for Transaction #{updatingTx._id}
            </h3>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full border rounded p-2 mb-4"
            >
              <option value="">Select status</option>
              <option value="approved">Approve</option>
              <option value="rejected">Reject</option>
            </select>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setUpdatingTx(null);
                  setNewStatus('');
                }}
                className="px-4 py-1 rounded border"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateStatus}
                className="bg-green-600 text-white px-4 py-1 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
