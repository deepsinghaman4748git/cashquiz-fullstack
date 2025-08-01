// src/pages/admin/QuizResults.jsx
import React, { useEffect, useState } from 'react';

const API_BASE = '/api/admin';

export default function QuizResults() {
  const [results, setResults] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch(`${API_BASE}/quiz-results`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setResults(data));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Quiz Results</h2>
      <table className="min-w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-3 py-1">User</th>
            <th className="border px-3 py-1">Score</th>
            <th className="border px-3 py-1">Date</th>
          </tr>
        </thead>
        <tbody>
          {results.map(r => (
            <tr key={r._id}>
              <td className="border px-3 py-1">{r.user?.username || 'Unknown'}</td>
              <td className="border px-3 py-1">{r.score}</td>
              <td className="border px-3 py-1">{new Date(r.createdAt).toLocaleString()}</td>
            </tr>
          ))}
          {results.length === 0 && (
            <tr>
              <td colSpan={3} className="text-center p-4 text-gray-600">
                No results found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
