import { useState, useEffect } from 'react';

export default function ValidadorCupom() {
  const [cupom, setCupom] = useState("");

  useEffect(() => {
    if (cupom === "PROMO10") {
      alert("Cupom aplicado com sucesso!");
    }
  }, [cupom]);

  return (
    <div className="card">
      <h2>Validador de Cupom</h2>

      <input
        type="text"
        value={cupom}
        onChange={(e) => setCupom(e.target.value)}
        placeholder="Digite o cupom"
      />

      <p>Dica: PROMO10</p>
    </div>
  );
}