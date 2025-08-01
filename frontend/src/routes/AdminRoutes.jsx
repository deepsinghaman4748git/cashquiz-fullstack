// src/routes/AdminRoutes.jsx
import React from 'react';
import { Outlet, Routes, Route } from 'react-router-dom';

import AdminLayout from '../components/AdminLayout.jsx';
import QuizManagement from '../pages/admin/QuizManagement.jsx';
import QuizResults from '../pages/admin/QuizResults.jsx';
import LudoMatches from '../pages/admin/LudoMatches.jsx';
import LudoMatchDetail from '../pages/admin/LudoMatchDetail.jsx';
import Users from '../pages/admin/Users.jsx';
import Transactions from '../pages/admin/Transactions.jsx';

export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<QuizManagement />} />
        <Route path="quiz" element={<QuizManagement />} />
        <Route path="quiz-results" element={<QuizResults />} />
        <Route path="ludo-matches" element={<LudoMatches />} />
        <Route path="ludo-matches/:id" element={<LudoMatchDetail />} />
        <Route path="users" element={<Users />} />
        <Route path="transactions" element={<Transactions />} />
      </Route>
    </Routes>
  );
}
