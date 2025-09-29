import React, { useState } from 'react';
import { Keypair } from '@solana/web3.js';
import { Buffer } from 'buffer'; // 👈 Importar Buffer

window.Buffer = window.Buffer || Buffer; // 👈 Hacerlo accesible globalmente

function App() {
  const [wallet, setWallet] = useState(null);

  const generateWallet = () => {
    const keypair = Keypair.generate();
    const publicKey = keypair.publicKey.toBase58();
    const secretKey = Buffer.from(keypair.secretKey).toString('base64'); // ✅ Usamos el polyfill de Buffer

    setWallet({
      publicKey,
      secretKey,
    });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>🔐 Generador de billeteras Solana</h1>
      <button onClick={generateWallet} style={{ padding: '10px 20px', fontSize: '16px' }}>
        Crear Billetera
      </button>

      {wallet && (
        <div style={{ marginTop: '20px' }}>
          <p><strong>Clave pública:</strong></p>
          <textarea rows={2} style={{ width: '100%' }} value={wallet.publicKey} readOnly />

          <p><strong>Clave secreta (base64):</strong></p>
          <textarea rows={4} style={{ width: '100%' }} value={wallet.secretKey} readOnly />
        </div>
      )}
    </div>
  );
}

export default App;
