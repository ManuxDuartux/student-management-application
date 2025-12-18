// frontend/src/pages/ProfilePage.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importar useNavigate
import axios from 'axios'; // Importar axios para fazer requisições HTTP
import '../styles/ProfilePage.css'; // Importar o CSS

const ProfilePage = () => {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate(); // Hook para navegação

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/profile', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        console.log('Dados do perfil recebidos:', response.data); // Verifique os dados recebidos
        setUserData(response.data);
      } catch (err) {
        console.error('Erro ao buscar dados do usuário:', err);
        // Redirecionar para login se não conseguir obter dados
        navigate('/login');
      }
    };

    fetchUserData();
  }, [navigate]);

  if (!userData) return <div>Loading...</div>;

 
  return (
    <div className="profile-page">
      <h1>Perfil do Usuário</h1>
      <div className="profile-info">
      <p><strong>Nome do Aluno:</strong> {userData.studentName }</p>
      <p><strong>Ano de Nascimento:</strong> {new Date(userData.dob).getFullYear()}</p>
      <p><strong>Nome do Encarregado:</strong> {userData.guardianName }</p>
      <p><strong>Email do Encarregado:</strong> {userData.guardianEmail }</p>
      <p><strong>Alergias do aluno:</strong> {userData.allergies }</p>
      <p><strong>Doenças do aluno:</strong> {userData.illnesses }</p>
      <p><strong>Horário Social:</strong> {userData.socialHours ? 'Sim' : 'Não'}</p>
      </div>
      <button onClick={() => navigate('/payment')}>Pagamento</button>
    </div>
  );
};

export default ProfilePage;
