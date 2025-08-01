import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Admin() {
  const [questions, setQuestions] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ question: '', options: ['', '', '', ''], answer: '' });
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchQuestions();
    fetchUsers();
  }, []);

  const fetchQuestions = async () => {
    try {
      const res = await axios.get('/api/admin/questions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setQuestions(res.data);
    } catch (err) {
      console.error(err);
      setMessage('Failed to load questions.');
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (err) {
      console.error('Failed to fetch users');
    }
  };

  const handleInputChange = (e, index) => {
    const newOptions = [...form.options];
    newOptions[index] = e.target.value;
    setForm(prev => ({ ...prev, options: newOptions }));
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    if (!form.question || !form.answer || form.options.some(opt => !opt)) {
      setMessage('Please fill all fields.');
      return;
    }
    try {
      await axios.post('/api/admin/questions', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('Question added successfully!');
      setForm({ question: '', options: ['', '', '', ''], answer: '' });
      fetchQuestions();
    } catch (err) {
      setMessage('Error adding question.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/admin/questions/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('Question deleted.');
      fetchQuestions();
    } catch (err) {
      setMessage('Failed to delete question.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Admin Panel - Manage Quiz & Users</h2>

      {message && <p className="mb-4 text-red-600">{message}</p>}

      {/* --- Add Question Form --- */}
      <form onSubmit={handleAddQuestion} className="mb-6">
        <input
          type="text"
          placeholder="Question"
          value={form.question}
          onChange={e => setForm({ ...form, question: e.target.value })}
          className="w-full mb-2 p-2 border rounded"
        />
        {form.options.map((opt, idx) => (
          <input
            key={idx}
            type="text"
            placeholder={`Option ${idx + 1}`}
            value={opt}
            onChange={e => handleInputChange(e, idx)}
            className="w-full mb-2 p-2 border rounded"
          />
        ))}
        <input
          type="text"
          placeholder="Correct Answer"
          value={form.answer}
          onChange={e => setForm({ ...form, answer: e.target.value })}
          className="w-full mb-2 p-2 border rounded"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Add Question
        </button>
      </form>

      {/* --- Existing Questions --- */}
      <h3 className="text-lg font-semibold mb-2">Existing Questions</h3>
      <ul className="space-y-2 max-h-96 overflow-auto">
        {questions.map(q => (
          <li key={q._id} className="border p-3 rounded flex justify-between items-center">
            <div>
              <p className="font-semibold">{q.question}</p>
              <p className="text-sm">Answer: {q.answer}</p>
            </div>
            <button
              onClick={() => handleDelete(q._id)}
              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* --- Users Wallet Section --- */}
      <h3 className="text-lg font-semibold mt-8 mb-2">All Users & Wallet</h3>
      <table className="w-full border text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Username</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Wallet ₹</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id}>
              <td className="p-2 border">{user.username}</td>
              <td className="p-2 border">{user.email}</td>
              <td className="p-2 border">₹{user.walletBalance}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
router.get('/users', verifyToken, async (req, res) => {
  try {
    const users = await User.find({}, 'username email walletBalance');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});
