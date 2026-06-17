import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  const [message, setMessage] = useState('');
  const fetchMessage = async () => {
    try {
      const res = await fetch('http://localhost:3000/message');
      const data = await res.json();
      setMessage(data.message);
    } catch (e) {
      setMessage('Erro ao buscar mensagem');
    }
  };
  return (
    <div style={{ padding: '2rem' }}>
      <button onClick={fetchMessage}>Buscar Mensagem</button>
      {message && <p>{message}</p>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
