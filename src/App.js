import React, { useState, useEffect} from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AboutPage from './pages/AboutPage';
import CalendarPage from './pages/CalendarPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ProfilePage from './pages/ProfilePage';
import PaymentPage from './pages/PaymentPage';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import { getProfile } from './api'
import WebSocketClient from './WebSocketClient';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Inicialize a conexão WebSocket
    const wsClient = new WebSocketClient('ws://localhost:3000');

    // Feche a conexão WebSocket quando o componente for desmontado (opcional)
    return () => {
      wsClient.client.close();
    };
  }, []); // O array vazio [] garante que este useEffect só seja executado uma vez ao montar o componente

  useEffect(() => {
    const fetchProfile = async () => {
      if (token) {
        try {
          const profile = await getProfile(token);
          console.log ('Profile data received:', profile);
          setUser(profile);
        } catch (error) {
          console.error('Erro ao buscar perfil:', error);
          localStorage.removeItem('token');
          setToken('');
          navigate('/login');
        }
      }
    };

    fetchProfile();
  }, [token, navigate]);

  console.log('App - Token:', token);
  console.log('App - User:', user);

  return (
    <div className="App">
    <Navbar token={token} user={user} /> {/* Passe o token e o usuário para a Navbar */}
    <main>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage setToken={setToken} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
      </Routes>
    </main>
  </div>
  );
}

export default App;
