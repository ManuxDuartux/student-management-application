import React, { useState } from 'react';
import { useNavigate} from 'react-router-dom';
import { registerUser} from '../api';
import '../styles/RegisterPage.css'; // Importar o CSS


const RegisterPage = () => {
  const [studentName, setStudentName] = useState('');
  const [dob, setDob] = useState('2021');
  const [guardianName, setGuardianName] = useState('');
  const [guardianEmail, setGuardianEmail] = useState('');
  const [allergies, setAllergies] = useState('');
  const [illnesses, setIllnesses] = useState('');
  const [socialHours, setSocialHours] = useState(false);
  const [activities, setActivities] = useState([]);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  

  const navigate = useNavigate(); //Hook para navegação

  const handleActivitiesChange = (event) => {
    const { value, checked } = event.target;
    setActivities(prev =>
      checked ? [...prev, value] : prev.filter(activity => activity !== value)
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Verifica se as senhas coincidem
    if (password !== confirmPassword) {
      alert('As senhas não coincidem');
      return;
    }

    // Cria uma data completa com o ano selecionado e "01-01" como padrão
     const fullDob = `${dob}-01-01`;

    // Cria o objeto com os dados do aluno
    const studentData = {
      studentName,
      dob: fullDob,
      guardianName,
      guardianEmail,
      allergies,
      illnesses,
      socialHours,
      activities,
      password, // A senha pode ser usada no backend para criar o usuário
    };

    console.log('Dados do aluno para registro:', studentData); // Adicione este log

    try {
      // Chama a função registerUser e espera a resposta
      const result = await registerUser(studentData);
      console.log('Aluno registrado com sucesso:', result);

      // Redireciona para a página de login após o registro bem-sucedido
      navigate('/login');
    } catch (error) {
      console.error('Erro ao registrar aluno:', error);
      setError('Erro ao registrar aluno. Por favor, tente novamente.');
      // Você pode mostrar uma mensagem de erro ao usuário aqui
    }
  };

  return (
    <div className="register-page">
      <h1>Registo do Aluno</h1>
      <form className="register-form" onSubmit={handleSubmit}>
        <label>
          Nome Completo do Aluno:
          <input 
            type="text" 
            value={studentName} 
            onChange={(e) => setStudentName(e.target.value)} 
            required 
          />
        </label>
        <label>
          Ano de Nascimento:
          <select value={dob} onChange={(e) => setDob(e.target.value)} required>
            <option value="2021">2021</option>
            <option value="2020">2020</option>
            <option value="2019">2019</option>
            <option value="2018">2018</option>
          </select>
        </label>
        <label>
          Nome Completo do Encarregado de Educação:
          <input 
            type="text" 
            value={guardianName} 
            onChange={(e) => setGuardianName(e.target.value)} 
            required 
          />
        </label>
        <label>
          Email do Encarregado de Educação:
          <input 
            type="email" 
            value={guardianEmail} 
            onChange={(e) => setGuardianEmail(e.target.value)} 
            required 
          />
        </label>
        <label>
          Possíveis Alergias:
          <input 
            type="text" 
            value={allergies} 
            onChange={(e) => setAllergies(e.target.value)} 
          />
        </label>
        <label>
          Doenças ou Outras Especificidades:
          <input 
            type="text" 
            value={illnesses} 
            onChange={(e) => setIllnesses(e.target.value)} 
          />
        </label>
        <label>
          Frequência do Horário Social:
          <input 
            type="checkbox" 
            checked={socialHours} 
            onChange={(e) => setSocialHours(e.target.checked)} 
          />
        </label>
        <label>Atividades Disponíveis:</label>
        <div className="checkbox-group">
          <div className="checkbox-item">
            <label>Desporto</label>
            <input 
              type="checkbox" 
              value="desporto" 
              checked={activities.includes('desporto')} 
              onChange={handleActivitiesChange} 
            />
          </div>
          <div className="checkbox-item">
            <label>Música</label>
            <input 
              type="checkbox" 
              value="musica" 
              checked={activities.includes('musica')} 
              onChange={handleActivitiesChange} 
            />
          </div>
          <div className="checkbox-item">
            <label>Inglês</label>
            <input 
              type="checkbox" 
              value="ingles" 
              checked={activities.includes('ingles')} 
              onChange={handleActivitiesChange} 
            />
          </div>
          <div className="checkbox-item">
            <label>Dança</label>
            <input 
              type="checkbox" 
              value="danca" 
              checked={activities.includes('danca')} 
              onChange={handleActivitiesChange} 
            />
          </div>
          <div className="checkbox-item">
            <label>Yoga</label>
            <input 
              type="checkbox" 
              value="yoga" 
              checked={activities.includes('yoga')} 
              onChange={handleActivitiesChange} 
            />
          </div>
          </div>
        <label>
          Password:
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
        </label>
        <label>
          Confirmar Password:
          <input 
            type="password" 
            value={confirmPassword} 
            onChange={(e) => setConfirmPassword(e.target.value)} 
            required 
          />
        </label>
        <button type="submit">Registar</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};

export default RegisterPage;
