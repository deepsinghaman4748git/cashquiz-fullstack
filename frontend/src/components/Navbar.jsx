import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null); // update React state
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">CashQuiz</h1>
      <div className="flex gap-6 text-gray-800 items-center">
        <Link to="/" className="hover:text-blue-500">🏠 Home</Link>
        <Link to="/quiz" className="hover:text-blue-500">🎮 Play Quiz</Link>
        <Link to="/play-ludo" className="hover:text-blue-500">🎲 Ludo</Link>
        <Link to="/wallet" className="hover:text-blue-500">💰 Wallet</Link>

        {user ? (
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            🚪 Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="hover:text-blue-500">Login</Link>
            <Link to="/signup" className="hover:text-blue-500">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
