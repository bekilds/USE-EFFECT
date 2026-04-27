import { useState, useEffect } from 'react';

export default function Cronometro() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    if (segundos === 10) {
      alert("Tempo limite atingido!");
      setSegundos(0);
    }
  }, [segundos]);

  return (
    <div className="card">
      <h2>Cronômetro</h2>

      <h1>{segundos}s</h1>

      <button onClick={() => setSegundos(s => s + 1)}>
        Avançar 1s
      </button>
    </div>
  );
}