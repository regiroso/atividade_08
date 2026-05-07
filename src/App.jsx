import { useState } from 'react';
import DefaultInput from './component/DefaultInput';
import DefaultButton from './component/DefaultButton';
import './styles/global.css';
import './styles/theme.css';

export default function App() {
  const [nome, setNome] = useState('');

  const handleLogin = () => {
    alert(nome);
    setNome('');
  };

  return (
    <div className='alinhamento'>
      <h1>Login</h1>
      <DefaultInput 
        placeholder="Digite seu nome" 
        value={nome} 
        onChange={(e) => setNome(e.target.value)} 
      />
      <DefaultButton 
        label="Entrar" 
        onClick={handleLogin} 
      />
    </div>
  );
}
