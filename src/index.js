import React from 'react';
import ReactDOM from 'react-dom/client'; // Importar 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';
import './index.css'; // Arquivo global de estilos


// Selecionar o elemento root
const root = ReactDOM.createRoot(document.getElementById('root'));

// Renderizar o aplicativo usando a nova API
root.render(
  <React.StrictMode>
    <Router>
    <App /> {/* Renderize o componente App que inclui a Navbar e as rotas */}
    </Router>
  </React.StrictMode>
);
