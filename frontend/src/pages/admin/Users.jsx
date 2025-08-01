import React, { useEffect, useState } from 'react';

const API_BASE = '/api/admin';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [adjustUser, setAdjustUser] = useState(null);
  const [amount, setAmount] = useState('');
  const token = localStorage.getItem('token');

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_BASE}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAdjustWallet = async () => {
    if (!amount || isNaN(amount)) {
      alert('Enter a valid number');
      return;
    }
    try {
      await fetch(`${API_BASE}/users/${adjustUser._id}/wallet`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ amount: Number(amount) }),
      });
      setAdjustUser(null);
      setAmount('');
      fetchUsers();
    } catch (err) {
      console.error('Error adjusting wallet:', err);
      alert('Failed to adjust wallet');
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Users</h2>
      <table className="min-w-full bg-white rounded shadow border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-3 py-1">Username</th>
            <th className="border px-3 py-1">Email</th>
            <th className="border px-3 py-1">Wallet</th>
            <th className="border px-3 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 && (
            <tr>
              <td colSpan={4} className="text-center p-4 text-gray-600">
                No users found.
              </td>
            </tr>
          )}
          {users.map(u => (
            <tr key={u._id}>
              <td className="border px-3 py-1">{u.username}</td>
              <td className="border px-3 py-1">{u.email}</td>
              <td className="border px-3 py-1">₹{u.wallet.toFixed(2)}</td>
              <td className="border px-3 py-1">
                <button
                  onClick={() => setAdjustUser(u)}
                  className="bg-blue-600 text-white px-2 rounded"
                >
                  Adjust Wallet
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Adjust Wallet Modal */}
      {adjustUser && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-80">
            <h3 className="text-lg font-semibold mb-4">
              Adjust Wallet for {adjustUser.username}
            </h3>
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="Enter amount (+ or -)"
              className="w-full border border-gray-300 rounded px-3 py-2 mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setAdjustUser(null);
                  setAmount('');
                }}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleAdjustWallet}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
