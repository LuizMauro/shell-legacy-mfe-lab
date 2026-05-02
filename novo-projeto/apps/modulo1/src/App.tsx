import React from 'react';
import { useNavigate } from 'react-router-dom';
import { tokens, Button } from '@novo/design-system';

const App: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 40 }}>
      <h1>Módulo 1</h1>
      <p style={{ color: tokens.colors.muted, margin: '8px 0 24px' }}>
        Este é o módulo 1 carregado via Module Federation.
      </p>
      <Button onClick={() => navigate('/')}>← Voltar</Button>
    </div>
  );
};

export default App;
