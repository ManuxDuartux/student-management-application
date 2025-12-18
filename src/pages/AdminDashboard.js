import React, { useEffect, useState } from 'react';
import { 
    getAllPayments, 
    getSchedulesByEmployeeId, 
    createSchedule, 
    updateSchedule, 
    deleteSchedule 
} from '../api'; // Certifique-se de que essas funções estão corretamente implementadas em api.js
import '../styles/AdminDashboard.css'; // Importar o CSS

const AdminDashboard = () => {
  const [payments, setPayments] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [newSchedule, setNewSchedule] = useState({ employee_id: '', work_date: '', start_time: '', end_time: '' });
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');
  const employeeIds = [5, 6, 7, 8]; // Pode ser ajustado dinamicamente ou selecionado a partir de uma lista.

  // Carregar pagamentos
  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const data = await getAllPayments(token);
        setPayments(data);
      } catch (error) {
        setError('Erro ao carregar pagamentos');
      }
    };

    fetchPayments();
  }, [token]);

  // Carregar horários dos funcionários
  useEffect(() => {
    const fetchSchedules = async () => {
      try {
        const allSchedules = [];
        
        // Buscar horários para cada funcionário
        for (const id of employeeIds) {
          const data = await getSchedulesByEmployeeId(id, token);
          allSchedules.push(...data); // Adicionar todos os horários para o array allSchedules
        }
        
        setSchedules(allSchedules); // Atualizar o estado com todos os horários
      } catch (error) {
        setError('Erro ao carregar horários');
      }
    };
  
    fetchSchedules();
  }, [employeeIds, token]);
  
  const handleCreateSchedule = async () => {
    try {
      await createSchedule(newSchedule, token);
      setNewSchedule({ employee_id: '', work_date: '', start_time: '', end_time: '' });
      const updatedSchedules = await getSchedulesByEmployeeId(employeeIds, token);
      setSchedules(updatedSchedules);
    } catch (error) {
      setError('Erro ao criar horário');
    }
  };

  const handleUpdateSchedule = async (id) => {
    try {
      await updateSchedule(id, newSchedule, token);
      const updatedSchedules = await getSchedulesByEmployeeId(employeeIds, token);
      setSchedules(updatedSchedules);
    } catch (error) {
      setError('Erro ao atualizar horário');
    }
  };

  const handleDeleteSchedule = async (id) => {
    try {
      await deleteSchedule(id, token);
      const updatedSchedules = await getSchedulesByEmployeeId(employeeIds, token);
      setSchedules(updatedSchedules);
    } catch (error) {
      setError('Erro ao excluir horário');
    }
  };

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>

      {/* Exibição de erros */}
      {error && <p>{error}</p>}

      {/* Tabela de Pagamentos */}
      <div className="section">
        <h2>Pagamentos Efetuados</h2>
        <table>
          <thead>
            <tr>
              <th>Estudante</th>
              <th>Valor Pago</th>
              <th>Data de Pagamento</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(payment => (
              <tr key={payment.id}>
                <td>{payment.student_name}</td>
                <td>{payment.amount} euros</td>
                <td>{new Date(payment.payment_date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tabela de Horários */}
      <div className="section">
  <h2>Horários de Trabalho</h2>
  {employeeIds.map(id => (
    <div key={id}>
      <h3>Horários para Funcionário ID: {id}</h3>
      <table>
        <thead>
          <tr>
            <th>Data de Trabalho</th>
            <th>Hora de Início</th>
            <th>Hora de Término</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {schedules
            .filter(schedule => schedule.employee_id === id)
            .map(schedule => (
              <tr key={schedule.id}>
                <td>{schedule.work_date}</td>
                <td>{schedule.start_time}</td>
                <td>{schedule.end_time}</td>
                <td>
                  <button onClick={() => handleUpdateSchedule(schedule.id)}>Atualizar</button>
                  <button onClick={() => handleDeleteSchedule(schedule.id)}>Excluir</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  ))}
</div>
      {/* Formulário para criar novo horário */}
      <div className="section">
        <h2>Criar Novo Horário</h2>
        <select
  value={newSchedule.employee_id}
  onChange={(e) => setNewSchedule({ ...newSchedule, employee_id: e.target.value })}
>
  <option value="">Selecione o Funcionário</option>
  {employeeIds.map(id => (
    <option key={id} value={id}>
      Funcionário ID: {id}
    </option>
  ))}
</select>
        <input
          type="date"
          value={newSchedule.work_date}
          onChange={(e) => setNewSchedule({ ...newSchedule, work_date: e.target.value })}
        />
        <input
          type="time"
          value={newSchedule.start_time}
          onChange={(e) => setNewSchedule({ ...newSchedule, start_time: e.target.value })}
        />
        <input
          type="time"
          value={newSchedule.end_time}
          onChange={(e) => setNewSchedule({ ...newSchedule, end_time: e.target.value })}
        />
        <button onClick={handleCreateSchedule}>Criar</button>
      </div>
    </div>
  );
};

export default AdminDashboard;
