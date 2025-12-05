import React, { useState, useEffect } from 'react';
import Typewriter from 'typewriter-effect';

const App = () => {
  const [status, setStatus] = useState('idle'); // idle, typing, resolved

  // Função que simula uma ação que ocorre APÓS a digitação
  const handlePostTypingAction = async () => {
    console.log('Promise resolvida! Iniciando próxima etapa...');
    // Aqui você faria o fetch de dados ou transição de tela
  };

  return (
    <div
      style={{ padding: '50px', fontFamily: 'monospace', fontSize: '1.5rem' }}
    >
      <h3>
        Status: {status === 'resolved' ? '✅ Concluído' : '⏳ Digitando...'}
      </h3>

      <div
        style={{
          border: '1px solid #333',
          padding: '20px',
          minHeight: '100px',
        }}
      >
        <Typewriter
          options={{
            cursor: '',
          }}
          onInit={(typewriter) => {
            // Aqui começa a mágica da Promise
            setStatus('typing');

            typewriter
              .changeDelay(20) // Velocidade da digitação
              .typeString('Olá! Iniciando o sistema...')
              .pauseFor(1000)
              .typeString('<br>Conectando ao servidor...')
              .pauseFor(1000)
              .typeString('<br><strong>Tudo pronto.</strong>')

              // .callFunction atua como o nosso "resolve()" da Promise
              .callFunction(() => {
                setStatus('resolved');
                handlePostTypingAction();
              })
              .start();
          }}
        />
      </div>

      {/* Este botão só aparece quando a "Promise" visual é resolvida */}
      {status === 'resolved' && (
        <button
          style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}
          onClick={() => alert('Ação do usuário!')}
        >
          Entrar no Sistema
        </button>
      )}
    </div>
  );
};

export default App;
