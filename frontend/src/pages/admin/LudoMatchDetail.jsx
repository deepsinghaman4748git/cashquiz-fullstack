// src/pages/admin/LudoMatchDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const API_BASE = '/api/admin';

export default function LudoMatchDetail() {
  const { id } = useParams();
  const [match, setMatch] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch(`${API_BASE}/ludo-matches/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setMatch(data));
  }, [id]);

  if (!match) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Ludo Match Detail</h2>
      <p><strong>Match ID:</strong> {match._id}</p>
      <p><strong>Players:</strong> {match.players.map(p => p.username).join(' vs ')}</p>
      <p><strong>Status:</strong> {match.gameState?.status || 'ongoing'}</p>
      <p><strong>Winner:</strong> {match.winner ? match.winner.username : 'N/A'}</p>
      <pre className="bg-gray-100 p-4 rounded mt-3 overflow-auto">
        {JSON.stringify(match.gameState, null, 2)}
      </pre>
    </div>
  );
}
