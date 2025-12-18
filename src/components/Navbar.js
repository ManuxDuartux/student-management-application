import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css'; // Importe o arquivo de estilos CSS
import logo from '../assets/logo.png'; // Import logo image

const Navbar = ({ token, user }) => {
  console.log ('Navbar - Token: ', token);
  console.log ('Navbar - User: ', user);
  

  return (
    <header className="navbar">
      <div className="navbar-logo">
        <Link to="/" className="navbar-logo-link">
        <img src={logo} alt="Logo" className="navbar-logo" />
        </Link>
      </div>
      <nav className="navbar-links">
        <Link to="/" className="navbar-link">Home</Link>
        {user && user.role === 'admin' && (
            <Link to="/admin-dashboard" className="navbar-link">Admin</Link>    
        )}
        {user && user.role === 'funcionario' && (
          <Link to="/employee-dashboard" className="navbar-link">Employee</Link>
        )}
        {user && user.role === 'utilizador' && (
          <>
            <Link to="/profile" className="navbar-link">Profile</Link>
            <Link to="/payment" className="navbar-link">Payment</Link>
          </>
        )}
           {user == null ? (
          <>
            <Link to="/login" className="navbar-link">Login</Link>
            <Link to="/register" className="navbar-link">Register</Link>
          </>
        ) : (
        <Link to="/forgot-password" className="navbar-link">Forgot</Link>
        )}
        <Link to="/about" className="navbar-link">About</Link>
        <Link to="/calendar" className="navbar-link">Calendar</Link>
      </nav>
    </header>
  );
};

export default Navbar;