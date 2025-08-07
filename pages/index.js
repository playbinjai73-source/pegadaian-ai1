import { useState } from 'react';

export default function Home() {
  const [itemName, setItemName] = useState('');
  const [itemCondition, setItemCondition] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEstimate = async () => {
    setLoading(true);
    const res = await fetch('/api/taksir', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemName, itemCondition }),
    });
    const data = await res.json();
    setResult(data.result);
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h1>Pegadaian AI – Estimasi Nilai Gadai</h1>
      <input
        placeholder='Nama Barang'
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />
      <textarea
        placeholder='Kondisi Barang'
        value={itemCondition}
        onChange={(e) => setItemCondition(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />
      <button onClick={handleEstimate} disabled={loading}>
        {loading ? 'Menghitung...' : 'Cek Nilai Taksir'}
      </button>
      {result && (
        <div style={{ marginTop: 20, padding: 10, background: '#f3f3f3' }}>
          <strong>Hasil:</strong>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}