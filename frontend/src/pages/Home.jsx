import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home({ lang, setLang, user }) {
  const navigate = useNavigate();

  const handleStartQuiz = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert(lang === 'en' ? 'Please login first' : 'कृपया पहले लॉगिन करें');
      return;
    }
    navigate('/quiz');
  };

  const handleStartLudo = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert(lang === 'en' ? 'Please login first' : 'कृपया पहले लॉगिन करें');
      return;
    }

    const confirmPlay = window.confirm(
      lang === 'en'
        ? '₹10 will be deducted to start Ludo. Continue?'
        : 'लूडो शुरू करने के लिए ₹10 काटे जाएंगे। आगे बढ़ें?'
    );

    if (!confirmPlay) return;

    try {
      const res = await fetch('http://localhost:5000/api/ludo/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        navigate(`/ludo-match/${data.matchId}`);
      } else {
        alert(data.message || 'Failed to start Ludo');
      }
    } catch (error) {
      alert(lang === 'en' ? 'Server error' : 'सर्वर में समस्या आई है');
    }
  };

  return (
    <div className="text-center mt-10">
      {/* Title */}
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        {lang === 'en' ? 'Welcome to CashQuiz!' : 'कैशक्विज़ में आपका स्वागत है!'}
      </h1>

      {/* Subtitle */}
      <p className="mb-4">
        {lang === 'en'
          ? 'Play quizzes, win real money, and have fun.'
          : 'क्विज़ खेलें, असली पैसे जीतें, और मज़े करें।'}
      </p>

      {/* Quiz Button */}
      <button
        onClick={handleStartQuiz}
        className="mt-2 px-4 py-2 bg-green-500 text-white rounded mr-2"
      >
        {lang === 'en' ? 'Start Quiz' : 'क्विज़ शुरू करें'}
      </button>

      {/* Ludo Button */}
      <button
        onClick={handleStartLudo}
        className="mt-2 px-4 py-2 bg-yellow-500 text-white rounded"
      >
        {lang === 'en' ? 'Play Ludo' : 'लूडो खेलें'}
      </button>

      {/* Language Toggle */}
      <div className="mt-4">
        <button
          onClick={() => setLang('en')}
          className={`mr-2 px-3 py-1 rounded ${
            lang === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-200'
          }`}
        >
          English
        </button>
        <button
          onClick={() => setLang('hi')}
          className={`px-3 py-1 rounded ${
            lang === 'hi' ? 'bg-blue-600 text-white' : 'bg-gray-200'
          }`}
        >
          हिंदी
        </button>
      </div>

      {/* Wallet Display */}
      {user && (
        <p className="mt-4 text-green-600 font-medium">
          {lang === 'en' ? 'Wallet:' : 'बटुआ:'} ₹{user.wallet}
        </p>
      )}
    </div>
  );
}
