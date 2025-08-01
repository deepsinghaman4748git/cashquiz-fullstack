// src/components/AdminLayout.jsx
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-800 text-white p-4">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <nav className="flex flex-col space-y-3">
          <NavLink to="/admin/quiz" className={({ isActive }) => isActive ? 'font-bold' : ''}>Quiz</NavLink>
          <NavLink to="/admin/quiz-results" className={({ isActive }) => isActive ? 'font-bold' : ''}>Quiz Results</NavLink>
          <NavLink to="/admin/ludo-matches" className={({ isActive }) => isActive ? 'font-bold' : ''}>Ludo Matches</NavLink>
          <NavLink to="/admin/users" className={({ isActive }) => isActive ? 'font-bold' : ''}>Users</NavLink>
          <NavLink to="/admin/transactions" className={({ isActive }) => isActive ? 'font-bold' : ''}>Transactions</NavLink>
        </nav>
      </aside>
      <main className="flex-grow p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}
