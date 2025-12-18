import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importar useNavigate
import '../styles/ForgotPasswordPage.css'; // Importar o CSS


const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const navigate = useNavigate(); // Hook para navegação

  const handleSubmit = (event) => {
    event.preventDefault();
    // Lógica para redefinir a senha pode ser adicionada aqui
    if (newPassword === confirmNewPassword) {
      console.log({
        email,
        newPassword,
      });
      navigate('/login'); // Redireciona para a página de login após redefinir a senha
    } else {
      alert('As senhas não coincidem.');
    }
  };

  return (
    <div className="forgot-password-page">
      <h1>Redefinir Senha</h1>
      <form className="forgot-password-form" onSubmit={handleSubmit}>
        <label>
          Email:
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
        </label>
        <label>
          Nova Senha:
          <input 
            type="password" 
            value={newPassword} 
            onChange={(e) => setNewPassword(e.target.value)} 
            required 
          />
        </label>
        <label>
          Confirmar Nova Senha:
          <input 
            type="password" 
            value={confirmNewPassword} 
            onChange={(e) => setConfirmNewPassword(e.target.value)} 
            required 
          />
        </label>
        <button type="submit">Redefinir Senha</button>
      </form>
    </div>
  );
};

export default ForgotPasswordPage;