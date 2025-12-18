import React from 'react';
import '../styles/CalendarPage.css'; // Import CSS file


const CalendarPage = () => {
  return (
    <div className="calendar-page">
      {/* Main Content */}
      <h1>Calendário de Atividades</h1>
      <section className="calendar-section">
        <h2>Atividades e Eventos</h2>
        <p>Aqui está o calendário com as próximas atividades e eventos.</p>
        {/* Tabela de atividades e eventos */}
        <table className="calendar-table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Evento</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>15/08/2024</td>
              <td>Dia da Família</td>
            </tr>
            <tr>
              <td>22/08/2024</td>
              <td>Atividade ao Ar Livre</td>
            </tr>
            <tr>
              <td>30/08/2024</td>
              <td>Visita de Estudo</td>
            </tr>
          </tbody>
        </table>
      </section>
      <section className="holidays-section">
        <h2>Feriados Nacionais</h2>
        <table className="calendar-table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Feriado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>01/01/2024</td>
              <td>Ano Novo</td>
            </tr>
            <tr>
              <td>29/03/2024</td>
              <td>Sexta-feira Santa</td>
            </tr>
            <tr>
              <td>31/03/2024</td>
              <td>Páscoa</td>
            </tr>
            <tr>
              <td>25/04/2024</td>
              <td>Dia da Liberdade</td>
            </tr>
            <tr>
              <td>01/05/2024</td>
              <td>Dia do Trabalhador</td>
            </tr>
            <tr>
              <td>30/05/2024</td>
              <td>Corpo De Deus</td>
            </tr>
            <tr>
              <td>10/06/2024</td>
              <td>Dia de Portugal</td>
            </tr>
            <tr>
              <td>15/08/2024</td>
              <td>Assunção de Nossa Senhora</td>
            </tr>
            <tr>
              <td>05/10/2024</td>
              <td>Implantação da República</td>
            </tr>
            <tr>
              <td>01/11/2024</td>
              <td>Dia de Todos os Santos</td>
            </tr>
            <tr>
              <td>01/12/2024</td>
              <td>Restauração da Independência</td>
            </tr>
            <tr>
              <td>08/12/2024</td>
              <td>Dia da Imaculada Conceição</td>
            </tr>
            <tr>
              <td>25/12/2024</td>
              <td>Natal</td>
            </tr>
          </tbody>
        </table>
      </section>
      <section className="school-periods-section">
        <h2>Períodos Letivos e Férias</h2>
        <table className="calendar-table">
          <thead>
            <tr>
              <th>Período</th>
              <th>Data Início</th>
              <th>Data Fim</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Início do Ano Letivo</td>
              <td>01/09/2024</td>
              <td>30/06/2025</td>
            </tr>
            <tr>
              <td>Férias de Natal</td>
              <td>23/12/2024</td>
              <td>02/01/2025</td>
            </tr>
            <tr>
              <td>Férias de Carnaval</td>
              <td>12/02/2025</td>
              <td>14/02/2025</td>
            </tr>
            <tr>
              <td>Férias de Páscoa</td>
              <td>31/03/2025</td>
              <td>14/04/2025</td>
            </tr>
            <tr>
              <td>Férias de Verão</td>
              <td>01/07/2025</td>
              <td>31/08/2025</td>
            </tr>
          </tbody>
        </table>
      </section>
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

export default CalendarPage;
