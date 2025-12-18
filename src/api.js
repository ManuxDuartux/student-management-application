// frontend/src/api.js
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const registerUser = async (userData) => {
  try {
    console.log('Enviando dados para registro:', userData); // Adicione este log
    const response = await axios.post(`${API_URL}/register`, userData);
    console.log('Resposta do servidor:', response.data); // Adicione este log
    return response.data;
  } catch (error) {
    console.error('Erro ao registrar usuário:', error);
    throw error;
  }
};

export const loginUser = async (credentials) => {
  try {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
  } catch (error) {
    console.error('Erro ao fazer login:', error);
    throw error;
  }
};

export const getProfile = async (token) => {
  try {
    const response = await axios.get(`${API_URL}/profile`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Erro ao obter dados do perfil:', error);
    throw error;
  }
};

export const makePayment = async (amount, token) => {
  try {
    const response = await axios.post(`${API_URL}/payment`, {amount}, {
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(amount) // Envia o objeto como JSON
    });
    return response.data;
  } catch (error) {
    console.error('Erro ao fazer pagamento:', error);
    throw error;
  }
};

export const getAllPayments = async (token) => {
  try {
    const response = await axios.get(`${API_URL}/admin/payments`,  { headers: {
      'Authorization': `Bearer ${token}`
    }
    });
    return response.data;
  } catch (error) {
    console.error('Erro ao obter pagamentos:', error);
    throw error;
  }
};

export const getSchedulesByEmployeeId = async (employeeId, token) => {
  try {
      const response = await axios.get(`${API_URL}/schedules/${employeeId}`, {
          headers: {
              'Authorization': `Bearer ${token}`
          }
      });
      return response.data;
  } catch (error) {
      console.error('Erro ao obter horários:', error);
      throw error;
  }
};

export const createSchedule = async (scheduleData, token) => {
  try {
      const response = await axios.post(`${API_URL}/schedules`, scheduleData, {
          headers: {
              'Authorization': `Bearer ${token}`
          }
      });
      return response.data;
  } catch (error) {
      console.error('Erro ao criar horário:', error);
      throw error;
  }
};

export const updateSchedule = async (id, scheduleData, token) => {
  try {
      const response = await axios.put(`${API_URL}/schedules/${id}`, scheduleData, {
          headers: {
              'Authorization': `Bearer ${token}`
          }
      });
      return response.data;
  } catch (error) {
      console.error('Erro ao atualizar horário:', error);
      throw error;
  }
};

export const deleteSchedule = async (id, token) => {
  try {
      const response = await axios.delete(`${API_URL}/schedules/${id}`, {
          headers: {
              'Authorization': `Bearer ${token}`
          }
      });
      return response.data;
  } catch (error) {
      console.error('Erro ao excluir horário:', error);
      throw error;
  }
};