import './App.css';

import ContadorTitulos from './components/ContadorTitulos';
import ValidadorCupom from './components/ValidadorCupom';
import Cronometro from './components/Cronometro';

function App() {
  return (
    <div id="center">
      <ContadorTitulos />
      <ValidadorCupom />
      <Cronometro />
    </div>
  );
}

export default App;