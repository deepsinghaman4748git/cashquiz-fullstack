import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);
  const [message, setMessage] = useState('');

  // JWT token from localStorage
  const token = localStorage.getItem('token');

  // Fetch questions on mount if token exists
  useEffect(() => {
    if (!token) return; // user not logged in

    axios.get('http://localhost:5000/api/quiz', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setQuestions(res.data))
    .catch(err => {
      console.error('Failed to load questions:', err);
      setMessage('Failed to load quiz. Please login again.');
    });
  }, [token]);

  // Timer countdown effect
  useEffect(() => {
    if (finished || questions.length === 5) return;

    if (timeLeft === 0) {
      handleNext(null); // auto move next if no answer
      return;
    }

    const timerId = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timerId);
  }, [timeLeft, finished, questions]);

  // When user clicks option
  function handleOptionClick(option) {
    if (selected) return; // prevent multiple clicks

    setSelected(option);

    const isCorrect = option === questions[current].answer;
    if (isCorrect) setScore(prev => prev + 1);

    setMessage(isCorrect ? '✅ Correct!' : `❌ Wrong! Correct: ${questions[current].answer}`);

    // move to next after 2 seconds
    setTimeout(() => handleNext(option), 2000);
  }

  // Next question or finish quiz
  function handleNext() {
    setSelected(null);
    setMessage('');
    setTimeLeft(15);

    if (current + 1 < questions.length) {
      setCurrent(prev => prev + 1);
    } else {
      setFinished(true);
      submitScore();
    }
  }

  // Submit final score to backend
  function submitScore() {
    if (!token) return;

    axios.post('http://localhost:5000/api/quiz/submit', 
      { score, total: questions.length },
      { headers: { Authorization: `Bearer ${token}` } }
    )
    .then(() => setMessage('Score submitted successfully!'))
    .catch(err => {
      console.error('Error submitting score:', err);
      setMessage('Failed to submit score.');
    });
  }

  if (!token) return <div className="text-center mt-10">Please login to play the quiz.</div>;
  if (questions.length === 0) return <div className="text-center mt-10">Loading Quiz...</div>;

  if (finished) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow text-center">
        <h2 className="text-2xl font-bold mb-4">Quiz Completed</h2>
        <p className="text-lg">Your Score: {score} / {questions.length}</p>
        {message && <p className="mt-2">{message}</p>}
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <div className="mb-2 font-semibold text-gray-600">
        Question {current + 1} / {questions.length}
      </div>
      <h2 className="text-xl font-bold mb-4">{q.question}</h2>
      <div className="mb-3 text-gray-700">Time Left: {timeLeft}s</div>
      <div className="flex flex-col gap-3">
        {q.options.map(option => (
          <button
            key={option}
            onClick={() => handleOptionClick(option)}
            disabled={!!selected}
            className={`py-2 px-4 rounded border transition ${
              selected === option
                ? option === q.answer
                  ? 'bg-green-400 text-white'
                  : 'bg-red-400 text-white'
                : 'bg-white hover:bg-gray-100'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      {message && <div className="mt-4 font-medium">{message}</div>}
    </div>
  );
}
