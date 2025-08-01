// src/pages/admin/LudoMatches.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_BASE = '/api/admin';

export default function LudoMatches() {
  const [matches, setMatches] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch(`${API_BASE}/ludo-matches`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setMatches(data));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Ludo Matches</h2>
      <table className="min-w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-3 py-1">Match ID</th>
            <th className="border px-3 py-1">Players</th>
            <th className="border px-3 py-1">Status</th>
            <th className="border px-3 py-1">Winner</th>
            <th className="border px-3 py-1">Details</th>
          </tr>
        </thead>
        <tbody>
          {matches.map(m => (
            <tr key={m._id}>
              <td className="border px-3 py-1">{m._id}</td>
              <td className="border px-3 py-1">
                {m.players.map(p => p.username).join(' vs ')}
              </td>
              <td className="border px-3 py-1">{m.gameState?.status || 'ongoing'}</td>
              <td className="border px-3 py-1">{m.winner ? m.winner.username : 'N/A'}</td>
              <td className="border px-3 py-1">
                <Link
                  to={`/admin/ludo-matches/${m._id}`}
                  className="text-blue-600 underline"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
          {matches.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center p-4 text-gray-600">
                No matches found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
