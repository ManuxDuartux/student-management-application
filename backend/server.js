// backend/server.js
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const schedule = require('node-schedule');
const WebSocket = require ('ws');
const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json()); // Para parsing de JSON

// Configuração da conexão com o banco de dados
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Substitua com seu usuário MySQL
  password: '', // Substitua com sua senha MySQL
  database: 'jardim_db' // Substitua com o nome do seu banco de dados
});

db.connect((err) => {
  if (err) {
    console.error('Erro ao conectar com o banco de dados:', err);
    return;
  }
  console.log('Conectado ao banco de dados MySQL');
  initializeDatabase(); // Inicializa o banco de dados se necessário
});

// Middleware para verificar o token JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (token == null) return res.sendStatus(401);

  jwt.verify(token, 'your_jwt_secret', (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Função para verificar se o e-mail já existe
const emailExists = (email, callback) => {
  db.query('SELECT COUNT(*) AS count FROM users WHERE email = ?', [email], (err, results) => {
    if (err) return callback(err);
    callback(null, results[0].count > 0);
  });
};

// Função para criar um admin com hash da senha
const createUser = (name, email, password, role, isAdmin) => {
  emailExists(email, (err, exists) => {
    if (err) {
      console.error('Erro ao verificar e-mail:', err);
      return;
    }
    if (exists) {
      console.log(`Usuário com o e-mail ${email} já existe.`);
      return;
    }

    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) {
        console.error('Erro ao criar hash:', err);
        return;
      }

      db.query(
        'INSERT INTO users (name, email, password, role, isAdmin) VALUES (?, ?, ?, ?, ?)',
        [name, email, hashedPassword, role, isAdmin],
        (err, results) => {
          if (err) {
            console.error(`Erro ao inserir ${role}:`, err);
          } else {
            console.log(`${role.charAt(0).toUpperCase() + role.slice(1)} inserido com sucesso: ${email}`);
          }
        }
      );
    });
  });
};


// Função para inicializar o banco de dados com admin e funcionários
const initializeDatabase = () => {
  const adminPassword = 'admin123';
  const employeePasswords = ['func123', 'func123', 'func123', 'func123'];

  // Criar Admin
  createUser('Admin User', 'admin@gmail.com', adminPassword, 'admin', true);

  // Criar Funcionários
  const employees = [
    ['Funcionario 1', 'func1@gmail.com'],
    ['Funcionario 2', 'func2@gmail.com'],
    ['Funcionario 3', 'func3@gmail.com'],
    ['Funcionario 4', 'func4@gmail.com']
  ];

  employees.forEach((employee, index) => {
    createUser(employee[0], employee[1], employeePasswords[index], 'funcionario', false);
  });
};

// Rota para registrar um usuário
app.post('/api/register', async (req, res) => {
  const { studentName, dob, guardianName, guardianEmail, allergies, illnesses, socialHours, activities, password } = req.body;
  console.log(req.body);

// Define role como "estudante" diretamente aqui
const role = 'utilizador';


  try {
    // Criptografar a senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Primeiro, registrar na tabela `users`
    db.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', 
      [studentName, guardianEmail, hashedPassword, role], (err, results) => {
        if (err) {
          console.error('Erro ao registrar usuário:', err);
          return res.status(500).json({ error: 'Erro ao registrar usuário' });
        }
        
        const userId = results.insertId;

        // Depois, registrar na tabela `students`
        db.query('INSERT INTO students (user_id, student_name, dob, guardian_name, guardian_email, allergies, illnesses, social_hours) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', 
          [userId, studentName, dob, guardianName, guardianEmail, allergies, illnesses, socialHours], (err, results) => {
            if (err) {
              console.error('Erro ao registrar estudante:', err);
              return res.status(500).json({ error: 'Erro ao registrar estudante' });
            }

            console.log('Estudante registrado com ID:', results.insertId);
            // Inserir atividades relacionadas ao aluno
            activities.forEach(activity => {
              db.query('INSERT INTO activities (student_id, activity_name) VALUES (?, ?)', 
              [results.insertId, activity], (err) => {
                if (err) {
                  console.error('Erro ao inserir atividade:', err);
                }
              });
            });

            res.status(201).json({ id: results.insertId });
          });
    });
  } catch (error) {
    console.error('Erro interno:', error);
    res.status(500).json({ error: 'Erro interno ao processar a solicitação' });
  }
});

// Rota para login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Erro ao buscar usuário' });
      return;
    }
    if (results.length === 0) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const user = results[0];
    bcrypt.compare(password, user.password, (err, match) => {
      if (err) return res.status(500).json({ error: 'Erro ao verificar a senha' });
      if (!match) return res.status(401).json({ error: 'Credenciais inválidas' });

      // Gerar um token JWT com as informações necessárias
      const token = jwt.sign({ id: user.id, role: user.role, isAdmin: user.isAdmin }, 'your_jwt_secret', { expiresIn: '1h' });
      res.json({ token, role: user.role, isAdmin: user.isAdmin });
    });
  });
});



app.get('/api/profile', authenticateToken, (req, res) => {
  const userId = req.user.id;
  db.query(
    `SELECT u.name, u.email, u.role, s.student_name AS studentName, s.dob, s.guardian_name AS guardianName, 
            s.guardian_email AS guardianEmail, s.allergies, s.illnesses, s.social_hours AS socialHours,
            GROUP_CONCAT(a.activity_name) AS activities
     FROM users u 
     LEFT JOIN students s ON u.id = s.user_id
     LEFT JOIN activities a ON s.id = a.student_id
     WHERE u.id = ?
     GROUP BY u.id, s.student_name, s.dob, s.guardian_name, s.guardian_email, s.allergies, s.illnesses, s.social_hours`,
    [userId],
    (err, results) => {
      if (err) {
        console.error('Erro ao buscar dados do usuário:', err);
        res.status(500).json({ error: 'Erro ao buscar dados do usuário' });
        return;
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Usuário não encontrado' });
      }

      // Convertendo a string concatenada de atividades em um array
      if (results[0].activities) {
        results[0].activities = results[0].activities.split(',');
      } else {
        results[0].activities = [];
      }

      res.json(results[0]);

    }
  );
});

app.post('/api/payment', authenticateToken, (req, res) => {
  console.log(req.body);
  const amount = parseFloat(req.body.amount.amount); // Use parseFloat para converter para número
  const userId = req.user.id;
  console.log(amount);
  

  // Verifique se o usuário é um estudante
  db.query('SELECT id FROM students WHERE user_id = ?', [userId], (err, results) => {
      if (err || results.length === 0) {
          return res.status(400).json({ error: 'Usuário não é um estudante válido' });
      }

      const studentId = results[0].id;

      // Salvar pagamento na tabela Payments
      var query = db.query('INSERT INTO payments (student_id, amount, payment_date, status) VALUES (?, ?, NOW(), ?)', 
      [studentId, amount, 'completed'], (err) => {
          if (err) {
              console.error('Erro ao registrar pagamento:', err);
              return res.status(500).json({ error: 'Erro ao processar pagamento' });
          }
          console.log(query.sql);
          // Enviar email de confirmação ao responsável
          sendPaymentConfirmation(studentId, amount);

          res.json({ success: true, message: `Pagamento de ${amount} euros processado com sucesso` });
      });
  });
});

// Função para enviar email de confirmação de pagamento
const sendPaymentConfirmation = (studentId, amount) => {
  db.query('SELECT guardian_email FROM students WHERE id = ?', [studentId], (err, results) => {
      if (err || results.length === 0) {
          console.error('Erro ao buscar email do responsável:', err);
          return;
      }

      const guardianEmail = results[0].guardian_email;
      const transporter = nodemailer.createTransport({
          service: 'Gmail',
          auth: {
              user: 'your_email@gmail.com',
              pass: 'your_email_password'
          }
      });

      const mailOptions = {
          from: 'your_email@gmail.com',
          to: guardianEmail,
          subject: 'Confirmação de Pagamento',
          text: `O pagamento de €${amount} foi recebido com sucesso.`
      };

      transporter.sendMail(mailOptions, (error, info) => {
          if (error) {
              console.error('Erro ao enviar email:', error);
          } else {
              console.log('Email de confirmação enviado:', info.response);
          }
      });
  });
};

const sendPaymentReminder = async () => {
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  db.query(`
      SELECT students.guardian_email, SUM(activity_cost) as total_cost 
      FROM students 
      JOIN activities ON students.id = activities.student_id 
      LEFT JOIN payments ON students.id = payments.student_id 
      AND MONTH(payments.payment_date) = ? 
      AND YEAR(payments.payment_date) = ? 
      WHERE payments.id IS NULL 
      GROUP BY students.guardian_email`, 
      [currentMonth, currentYear], (err, results) => {
          if (err) {
              console.error('Erro ao buscar dados para lembrete de pagamento:', err);
              return;
          }

          results.forEach(result => {
              const transporter = nodemailer.createTransport({
                  service: 'Gmail',
                  auth: {
                      user: 'your_email@gmail.com',
                      pass: 'your_email_password'
                  }
              });

              const mailOptions = {
                  from: 'your_email@gmail.com',
                  to: result.guardian_email,
                  subject: 'Lembrete de Pagamento Mensal',
                  text: `Olá, o valor total a ser pago neste mês é €${result.total_cost}. Por favor, efetue o pagamento o mais breve possível.`
              };

              transporter.sendMail(mailOptions, (error, info) => {
                  if (error) {
                      console.error('Erro ao enviar email:', error);
                  } else {
                      console.log('Email enviado:', info.response);
                  }
              });
          });
      });
};
// Agendar o envio no primeiro dia de cada mês
schedule.scheduleJob('0 0 1 * *', sendPaymentReminder);

// Criação e configuração do servidor WebSocket
const wss = new WebSocket.Server({ port: 3000 }); // Use uma porta diferente da porta do Express

wss.on('connection', (ws) => {
  console.log('Cliente WebSocket conectado');
  
  ws.on('message', (message) => {
    console.log('Mensagem recebida:', message);
    ws.send(`Mensagem recebida: ${message}`);
  });

  ws.on('close', () => {
    console.log('Cliente WebSocket desconectado');
  });
});

console.log(`Servidor WebSocket rodando na porta 3000`);

app.get('/api/admin/payments', authenticateToken, (req, res) => {
  if (!req.user.isAdmin) {
      return res.status(403).json({ error: 'Acesso negado' });
  }

  db.query(`
      SELECT students.student_name, payments.amount, payments.payment_date 
      FROM payments 
      JOIN students ON payments.student_id = students.id
  `, (err, results) => {
      if (err) {
          console.error('Erro ao buscar pagamentos:', err);
          return res.status(500).json({ error: 'Erro ao buscar pagamentos' });
      }

      res.json(results);
  });
});

// Obter todos os horários de um funcionário
app.get('/api/schedules/:employeeId', authenticateToken, (req, res) => {
  const { employeeId } = req.params;

  db.query('SELECT * FROM schedules WHERE employee_id = ?', [employeeId], (err, results) => {
      if (err) {
          console.error('Erro ao buscar horários:', err);
          return res.status(500).json({ error: 'Erro ao buscar horários' });
      }

      res.json(results);
  });
});

// Criar um novo horário
app.post('/api/schedules', authenticateToken, (req, res) => {
  const { employee_id, work_date, start_time, end_time } = req.body;

  db.query('INSERT INTO schedules (employee_id, work_date, start_time, end_time) VALUES (?, ?, ?, ?)', 
  [employee_id, work_date, start_time, end_time], (err, results) => {
      if (err) {
          console.error('Erro ao criar horário:', err);
          return res.status(500).json({ error: 'Erro ao criar horário' });
      }

      res.status(201).json({ id: results.insertId });
  });
});

// Atualizar um horário existente
app.put('/api/schedules/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { work_date, start_time, end_time } = req.body;

  db.query('UPDATE schedules SET work_date = ?, start_time = ?, end_time = ? WHERE id = ?', 
  [work_date, start_time, end_time, id], (err) => {
      if (err) {
          console.error('Erro ao atualizar horário:', err);
          return res.status(500).json({ error: 'Erro ao atualizar horário' });
      }

      res.status(200).json({ message: 'Horário atualizado com sucesso' });
  });
});

// Excluir um horário
app.delete('/api/schedules/:id', authenticateToken, (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM schedules WHERE id = ?', [id], (err) => {
      if (err) {
          console.error('Erro ao excluir horário:', err);
          return res.status(500).json({ error: 'Erro ao excluir horário' });
      }

      res.status(200).json({ message: 'Horário excluído com sucesso' });
  });
});





app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
