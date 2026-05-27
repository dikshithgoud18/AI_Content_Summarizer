import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LoginPage from './pages/Login.jsx';
import RegisterPage from './pages/Register.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import Navbar from './components/Navbar.jsx';
import { getCurrentUser } from './services/api.js';

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('ostale_token');
    if (token) {
      getCurrentUser().then((response) => setUser(response.user)).catch(() => setUser(null));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('ostale_token');
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="px-6 py-8 md:px-10 lg:px-16">
        <Routes>
          <Route path="/" element={user ? <DashboardPage user={user} /> : <Navigate to="/login" /> } />
          <Route path="/dashboard" element={user ? <DashboardPage user={user} /> : <Navigate to="/login" />} />
          <Route path="/login" element={<LoginPage onAuth={setUser} />} />
          <Route path="/register" element={<RegisterPage onAuth={setUser} />} />
          <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
