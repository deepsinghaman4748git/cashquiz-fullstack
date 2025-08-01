import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Ludo from './pages/Ludo';
import LudoGameWrapper from './pages/LudoGameWrapper';
import Quiz from './pages/Quiz';
import Wallet from './pages/Wallet';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import AdminRoutes from './routes/AdminRoutes.jsx';

export default function App() {
  const [lang, setLang] = useState('en');
  const [user, setUser] = useState({ wallet: 100 });

  return (
    <Router>
      <Navbar lang={lang} setLang={setLang} />

      {/* Language toggle */}
      <div className="p-4 flex justify-end gap-2">
        <button
          className={`px-3 py-1 border rounded ${lang === 'en' ? 'bg-blue-600 text-white' : ''}`}
          onClick={() => setLang('en')}
        >
          English
        </button>
        <button
          className={`px-3 py-1 border rounded ${lang === 'hi' ? 'bg-blue-600 text-white' : ''}`}
          onClick={() => setLang('hi')}
        >
          हिंदी
        </button>
      </div>

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home lang={lang} setLang={setLang} user={user} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected user routes */}
        <Route
          path="/quiz"
          element={
            <ProtectedRoute>
              <Quiz lang={lang} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/wallet"
          element={
            <ProtectedRoute>
              <Wallet lang={lang} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/play-ludo"
          element={
            <ProtectedRoute>
              <Ludo />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ludo-match/:matchId"
          element={
            <ProtectedRoute>
              <LudoGameWrapper />
            </ProtectedRoute>
          }
        />

        {/* Admin routes - yahan admin routes ko load kar rahe hain */}
        <Route path="/admin/*" element={<AdminRoutes />} />
      </Routes>
    </Router>
  );
}
