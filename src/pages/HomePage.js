import React from 'react';
import '../styles/HomePage.css'; // Import CSS file


const HomePage = () => {
  return (
    <div className="home-page">
      {/* Main Content */}
      <div className="contenthomepage">
         {/* Hero Section */}
      <header className="hero-section">
        <h1>Bem-vindo ao Jardim de Infância com Arte</h1>
        <p>Um lugar onde seu filho aprende e se diverte!</p>
      </header>
        <section className="history-section">
          <h2>Nossa História</h2>
          <p>Fundado em 2002, o Jardim de Infância Com Arte começou como um pequeno centro comunitário dedicado ao desenvolvimento infantil. Com o tempo, expandimos nossas instalações e programas para atender melhor às necessidades das crianças e suas famílias. Hoje, somos conhecidos por nosso compromisso com a educação de qualidade e o cuidado com cada aluno.</p>
        </section>
        <section className="programs-section">
          <h2>Programas e Atividades</h2>
          <div className="programs-content">
            <div className="program">
              <h3>Programas Educacionais</h3>
              <p>Nossos programas são projetados para estimular o aprendizado através de atividades lúdicas e educativas, promovendo o desenvolvimento intelectual e social das crianças.</p>
            </div>
            <div className="activities">
              <h3>Atividades Extracurriculares</h3>
              <p>Oferecemos uma variedade de atividades como música, dança, desporto e inglês para ajudar as crianças a desenvolver suas habilidades e interesses além do currículo tradicional.</p>
            </div>
            <div className="teaching-methods">
              <h3>Métodos de Ensino</h3>
              <p>Utilizamos métodos de ensino baseados em jogos e projetos para garantir que as crianças se engajem e aprendam de maneira eficaz e divertida.</p>
            </div>
          </div>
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

export default HomePage;
