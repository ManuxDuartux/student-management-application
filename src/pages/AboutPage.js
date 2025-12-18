import React from 'react';
import '../styles/AboutPage.css'; // Importar o CSS


const AboutPage = () => {
  return (
    <div className="about-page">
    {/* Main Content */}
    <div className="contentaboutpage">
    <div className= "about">
      <h1>Sobre Nós</h1>
      <section className="mission-section">
        <h2>Missão</h2>
        <p>Nossa missão é proporcionar um ambiente seguro e estimulante onde as crianças possam crescer e se desenvolver.</p>
      </section>
      <section className="vision-section">
        <h2>Visão</h2>
        <p>Visamos ser um centro de excelência na educação infantil, preparando as crianças para um futuro brilhante.</p>
      </section>
      <section className="values-section">
        <h2>Valores</h2>
        <p>Valorizamos a inclusão, o respeito, a criatividade e o aprendizado contínuo.</p>
      </section>
      </div>
      <section className="history-section">
        <h2>História</h2>
        <p>Fundado em 2002, o Jardim de Infância Com Arte começou como um pequeno centro comunitário dedicado ao desenvolvimento infantil. Com o tempo, expandimos nossas instalações e programas para atender melhor às necessidades das crianças e suas famílias. Hoje, somos conhecidos por nosso compromisso com a educação de qualidade e o cuidado com cada aluno.</p>
      </section>
    </div>
    {/* Footer */}
<footer className="footer">
        <div className="contact-section">
          <h2>Contactos</h2>
          <p>Email: info@jardimdeinfanciacomarte.com</p>
          <p>Telefone: +123 456 7890</p>
          <p>Endereço: Rua da Educação, 123, braga, Portugal</p>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;