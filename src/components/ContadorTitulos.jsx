import { useState, useEffect } from 'react';

export default function ContadorTitulos() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    alert("Sistema de contagem iniciado");
  }, []);

  useEffect(() => {
    document.title = `Contagem: ${contador}`;
  }, [contador]);

  return (
    <div className="card">
      <h2>Contador</h2>
      <p className="valor">{contador}</p>

      <button onClick={() => setContador(c => c + 1)}>
        Incrementar
      </button>
    </div>
  );
}