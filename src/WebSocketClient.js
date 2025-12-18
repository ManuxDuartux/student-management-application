// frontend/src/WebSocketClient.js
// frontend/src/app.js ou em qualquer outro lugar onde você usa o WebSocketClient

class WebSocketClient {
    constructor(url) {
      this.client = new WebSocket(url);
      
      this.client.onopen = () => {
        console.log('Conexão WebSocket estabelecida com sucesso.');
      };
  
      this.client.onmessage = (message) => {
        console.log('Mensagem recebida:', message.data);
      };
  
      this.client.onerror = (error) => {
        console.error('Erro WebSocket:', error);
      };
  
      this.client.onclose = () => {
        console.log('Conexão WebSocket fechada.');
      };
    }
  }
  
  // Exportar a classe se necessário
  export default WebSocketClient;
  