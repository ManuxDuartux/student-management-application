// frontend/src/pages/PaymentPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, makePayment } from '../api'; // Importar funções de API
import '../styles/PaymentPage.css'; // Importar o CSS


const PaymentPage = () => {
  const [userData, setUserData] = useState(null);
  const [amount, setAmount] = useState(0);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token'); // Obter o token do armazenamento local

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const profileData = await getProfile(token); // Passar o token para getProfile
        setUserData(profileData);
        // Calcula o valor total a pagar com base nas disciplinas
        const disciplinesCount = profileData.activities ? profileData.activities.length : 0;
        setAmount(disciplinesCount * 20); // 20 euros por disciplina
      } catch (error) {
        setError('Erro ao carregar dados do perfil');
      }
    };

    if (token) {
      fetchUserData();
    } else {
      setError('Token de autenticação não encontrado');
    }
  }, [token]);

  const handlePayment = async () => {
    try {
      await makePayment({amount }, token); // Passa o valor 'amount'
      alert('Pagamento processado com sucesso!');
      navigate('/profile');
    } catch (error) {
      console.error('Erro ao processar pagamento:', error);
      setError('Erro ao processar pagamento'); // Atualizar mensagem de erro
    }
  };

  return (
    <div className="payment-page">
      <h1>Pagamento</h1>
      {userData ? (
        <div className="payment-details">
          <p><strong>Nome do Estudante:</strong> {userData.studentName}</p>
          <p><strong>Total a Pagar:</strong> {amount} euros</p>
          <button onClick={handlePayment}>Efetuar Pagamento</button>
          {error && <p className="error">{error}</p>}
        </div>
      ) : (
        <p>Carregando dados do usuário...</p>
      )}
    </div>
  );
};

export default PaymentPage;
