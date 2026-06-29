const chatMessages = document.getElementById('chat-message');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function agregarMensaje(texto, esUsuario) {
  const mensaje = document.createElement('div');
  mensaje.style.cssText = `
    max-width: 75%;
    padding: 10px 14px;
    border-radius: 18px;
    font-size: 14px;
    line-height: 1.4;
    word-wrap: break-word;
    align-self: ${esUsuario ? 'flex-end' : 'flex-start'};
    background-color: ${esUsuario ? '#4a90e2' : '#f0f0f0'};
    color: ${esUsuario ? '#ffffff' : '#333333'};
  `;
  mensaje.textContent = texto;
  chatMessages.appendChild(mensaje);

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function respuestaDelChatbot(mensajeUsuario) {
  const respuestas = {
    'hola': '¡Hola! ¿En qué puedo ayudarte?',
    'hey': '¡Hola! ¿En qué puedo ayudarte?',
    'cómo estás': '¡Estoy genial, gracias por preguntar! ¿Y tú?',
    'gracias': '¡De nada! Si necesitas algo más, aquí estoy.',
    'adiós': '¡Hasta luego! Fue un placer hablar contigo.',
  };

  const texto = mensajeUsuario.toLowerCase();

  const clave = Object.keys(respuestas).find(k => texto.includes(k));
  return clave ? respuestas[clave] : 'Entiendo. ¿Puedes contarme más sobre eso?';
}

function enviarMensaje() {
  const texto = userInput.value.trim();
  if (!texto) return;

  agregarMensaje(texto, true);
  userInput.value = '';

  setTimeout(() => {
    const respuesta = respuestaDelChatbot(texto);
    agregarMensaje(respuesta, false);
  }, 600);
}

sendBtn.addEventListener('click', enviarMensaje);

userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') enviarMensaje();
});