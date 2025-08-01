import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Wallet() {
  const [balance, setBalance] = useState(0);
  const [withdrawals, setWithdrawals] = useState([]);
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) return;

    axios.get('http://localhost:5000/api/wallet', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setBalance(res.data.balance);
      setWithdrawals(res.data.withdrawals);
    })
    .catch(err => setMessage('Failed to load wallet info'));
  }, [token]);

  const handleWithdraw = async () => {
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setMessage('Enter valid withdrawal amount');
      return;
    }
    try {
      const res = await axios.post('http://localhost:5000/api/wallet/withdraw', 
        { amount: Number(amount) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.message);
      // Update balance and withdrawal list after successful request
      setBalance(prev => prev - Number(amount));
      setWithdrawals(prev => [res.data.withdrawal, ...prev]);
      setAmount('');
    } catch (err) {
      setMessage(err.response?.data?.error || 'Withdrawal failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
      <h2 className="text-xl font-bold mb-4">Wallet</h2>
      <p className="mb-2">Balance: ₹{balance.toFixed(2)}</p>

      <div className="mb-4">
        <input
          type="number"
          placeholder="Withdraw Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          className="border px-3 py-2 rounded w-full"
        />
        <button onClick={handleWithdraw} className="mt-2 bg-blue-600 text-white py-2 px-4 rounded w-full">
          Withdraw
        </button>
      </div>

      {message && <p className="mb-4 text-red-600">{message}</p>}

      <h3 className="font-semibold mb-2">Withdrawal History</h3>
      {withdrawals.length === 0 ? (
        <p>No withdrawals yet.</p>
      ) : (
        <ul className="space-y-2 max-h-48 overflow-y-auto">
          {withdrawals.map(w => (
            <li key={w._id} className="border p-2 rounded">
              <div>Amount: ₹{w.amount.toFixed(2)}</div>
              <div>Status: {w.status}</div>
              <div>Date: {new Date(w.date).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
