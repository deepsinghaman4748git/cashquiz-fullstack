// src/pages/admin/QuizManagement.jsx
import React, { useState, useEffect } from 'react';

const API_BASE = '/api/admin';

function QuizForm({ onSave, editData, onCancel }) {
  const [questionEn, setQuestionEn] = useState(editData?.question_en || '');
  const [questionHi, setQuestionHi] = useState(editData?.question_hi || '');
  const [optionsEn, setOptionsEn] = useState(editData?.options_en || ['', '', '', '']);
  const [optionsHi, setOptionsHi] = useState(editData?.options_hi || ['', '', '', '']);
  const [answer, setAnswer] = useState(editData?.answer || '');

  const updateOption = (lang, idx, val) => {
    if (lang === 'en') {
      const newOpts = [...optionsEn];
      newOpts[idx] = val;
      setOptionsEn(newOpts);
    } else {
      const newOpts = [...optionsHi];
      newOpts[idx] = val;
      setOptionsHi(newOpts);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!questionEn || !questionHi || optionsEn.some(o => !o) || optionsHi.some(o => !o) || !answer) {
      alert('Please fill all fields');
      return;
    }
    onSave({
      question_en: questionEn,
      question_hi: questionHi,
      options_en: optionsEn,
      options_hi: optionsHi,
      answer,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-4">
      <h3 className="text-xl font-semibold mb-3">{editData ? 'Edit Question' : 'Add New Question'}</h3>
      <div className="mb-2">
        <label className="block font-medium">Question (English)</label>
        <textarea
          value={questionEn}
          onChange={e => setQuestionEn(e.target.value)}
          className="w-full border rounded p-1"
          rows={2}
          required
        />
      </div>
      <div className="mb-2">
        <label className="block font-medium">Question (Hindi)</label>
        <textarea
          value={questionHi}
          onChange={e => setQuestionHi(e.target.value)}
          className="w-full border rounded p-1"
          rows={2}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-2">
        <div>
          <label className="block font-medium">Options (English)</label>
          {optionsEn.map((opt, i) => (
            <input
              key={i}
              type="text"
              value={opt}
              onChange={e => updateOption('en', i, e.target.value)}
              className="w-full border rounded p-1 mb-1"
              required
            />
          ))}
        </div>
        <div>
          <label className="block font-medium">Options (Hindi)</label>
          {optionsHi.map((opt, i) => (
            <input
              key={i}
              type="text"
              value={opt}
              onChange={e => updateOption('hi', i, e.target.value)}
              className="w-full border rounded p-1 mb-1"
              required
            />
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="block font-medium">Correct Answer</label>
        <select
          value={answer}
          onChange={e => setAnswer(e.target.value)}
          className="w-full border rounded p-1"
          required
        >
          <option value="">Select correct answer</option>
          {optionsEn.map((opt, i) => (
            <option key={i} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-2">
        <button type="submit" className="bg-green-600 text-white px-4 py-1 rounded">
          {editData ? 'Update' : 'Add'}
        </button>
        {editData && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-400 text-white px-4 py-1 rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default function QuizManagement() {
  const [questions, setQuestions] = useState([]);
  const [editing, setEditing] = useState(null);
  const token = localStorage.getItem('token');

  const fetchQuestions = async () => {
    const res = await fetch(`${API_BASE}/questions`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setQuestions(data);
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure to delete?')) return;
    await fetch(`${API_BASE}/questions/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchQuestions();
  };

  const handleSave = async (questionData) => {
    if (editing) {
      // update
      await fetch(`${API_BASE}/questions/${editing._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(questionData),
      });
    } else {
      // create
      await fetch(`${API_BASE}/questions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(questionData),
      });
    }
    setEditing(null);
    fetchQuestions();
  };

  return (
    <div>
      <QuizForm
        editData={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />
      <table className="min-w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-2 px-3 border">Question (EN)</th>
            <th className="py-2 px-3 border">Question (HI)</th>
            <th className="py-2 px-3 border">Answer</th>
            <th className="py-2 px-3 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {questions.map(q => (
            <tr key={q._id}>
              <td className="border px-3 py-1">{q.question_en}</td>
              <td className="border px-3 py-1">{q.question_hi}</td>
              <td className="border px-3 py-1">{q.answer}</td>
              <td className="border px-3 py-1 space-x-2">
                <button
                  onClick={() => setEditing(q)}
                  className="bg-yellow-400 px-2 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(q._id)}
                  className="bg-red-500 px-2 rounded text-white"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {questions.length === 0 && (
            <tr>
              <td colSpan={4} className="text-center p-4 text-gray-600">
                No questions found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
