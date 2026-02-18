import React, { useState } from 'react';

export default function GenerateQR() {
  const [quantity, setQuantity] = useState(100);
  const [prefix, setPrefix] = useState('QR');
  const [sizeLabel, setSizeLabel] = useState('Moyen (120x120mm)');
  const [codes, setCodes] = useState(() => Array.from({ length: 100 }, (_, i) => `${prefix}-${2600 + i}`));

  const regenerate = () => {
    const base = 2600 + Math.floor(Math.random() * 900);
    const newCodes = Array.from({ length: quantity }, (_, i) => `${prefix}-${base + i}`);
    setCodes(newCodes);
  };

  const openPrintableWindow = (mode = 'print') => {
    if (typeof window === 'undefined') return;
    const w = window.open('', '_blank');
    if (!w) return;

    const style = `
      body{font-family: 'Outfit', Arial, sans-serif; padding:20px; color:#0A0E27}
      .grid{display:grid; grid-template-columns:repeat(4, 1fr); gap:16px}
      .card{display:flex; flex-direction:column; align-items:center; justify-content:center; padding:12px; border-radius:8px; background:#fff}
      .label{margin-top:8px; font-weight:600}
    `;

    const cardsHtml = codes.map(c => `
      <div class="card">
        <svg width="84" height="84" viewBox="0 0 84 84" xmlns="http://www.w3.org/2000/svg">
          <rect width="84" height="84" rx="6" fill="#F8FAFC" />
          <rect x="8" y="8" width="24" height="24" fill="#0A0E27" />
          <rect x="48" y="8" width="24" height="24" fill="#0A0E27" />
          <rect x="8" y="48" width="24" height="24" fill="#0A0E27" />
          <rect x="36" y="36" width="12" height="12" fill="#0A0E27" />
        </svg>
        <div class="label">${c}</div>
      </div>
    `).join('');

    const html = `
      <html>
        <head>
          <title>QR Codes</title>
          <style>${style}</style>
        </head>
        <body>
          <h1>QR Codes (${codes.length})</h1>
          <div class="grid">${cardsHtml}</div>
        </body>
      </html>
    `;

    w.document.open();
    w.document.write(html);
    w.document.close();
    // give browser a moment to render
    setTimeout(() => {
      w.focus();
      w.print();
      if (mode === 'download') {
        // user can choose "Save as PDF" in the print dialog
      }
    }, 500);
  };

  const handleQuantityChange = (e) => {
    let q = parseInt(e.target.value || '0', 10);
    if (isNaN(q) || q < 1) q = 1;
    if (q > 100) q = 100;
    setQuantity(q);
    setCodes(Array.from({ length: q }, (_, i) => `${prefix}-${2600 + i}`));
  };

  const handlePrefixChange = (e) => {
    const p = e.target.value;
    setPrefix(p);
    setCodes(Array.from({ length: quantity }, (_, i) => `${p}-${2600 + i}`));
  };

  function QRCard({ label }) {
    return (
      <div className="bg-white rounded p-4 flex flex-col items-center justify-center shadow-sm">
        <div className="w-28 h-28 bg-white flex items-center justify-center rounded-md" style={{ border: '8px solid #fff' }}>
          <svg width="84" height="84" viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="84" height="84" rx="6" fill="#F8FAFC" />
            <rect x="8" y="8" width="24" height="24" fill="#0A0E27" />
            <rect x="48" y="8" width="24" height="24" fill="#0A0E27" />
            <rect x="8" y="48" width="24" height="24" fill="#0A0E27" />
            <rect x="36" y="36" width="12" height="12" fill="#0A0E27" />
            <rect x="52" y="52" width="6" height="6" fill="#0A0E27" />
            <rect x="28" y="20" width="6" height="6" fill="#0A0E27" />
            <rect x="20" y="36" width="6" height="6" fill="#0A0E27" />
          </svg>
        </div>
        <span className="mt-3 text-sm font-semibold" style={{ fontFamily: 'Outfit' }}>{label}</span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1
            className="text-4xl font-bold mb-2"
            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
          >
            GÉNÉRER QR CODES
          </h1>
          <p
            className="text-gray-600"
            style={{ fontFamily: 'Outfit', fontWeight: 400 }}
          >
            Créez et imprimez vos codes QR
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left config column */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>Configuration</h3>

            <label className="block text-sm text-gray-600 mb-1" style={{ fontFamily: 'Outfit' }}>Quantité</label>
            <input
              type="number"
              min="1"
              max="100"
              value={quantity}
              onChange={handleQuantityChange}
              className="w-full px-3 py-2 border rounded mb-2"
              style={{ fontFamily: 'Outfit' }}
            />
            <p className="text-xs text-gray-400 mb-4">Maximum 100 codes par page</p>

            <label className="block text-sm text-gray-600 mb-1" style={{ fontFamily: 'Outfit' }}>Préfixe</label>
            <input
              type="text"
              value={prefix}
              onChange={handlePrefixChange}
              className="w-full px-3 py-2 border rounded mb-4"
              style={{ fontFamily: 'Outfit' }}
            />

            <label className="block text-sm text-gray-600 mb-1" style={{ fontFamily: 'Outfit' }}>Taille</label>
            <select value={sizeLabel} onChange={(e) => setSizeLabel(e.target.value)} className="w-full px-3 py-2 border rounded mb-6" style={{ fontFamily: 'Outfit' }}>
              <option>Moyen (120x120mm)</option>
              <option>Petit (80x80mm)</option>
              <option>Grand (160x160mm)</option>
            </select>

            <div className="space-y-3">
              <button onClick={() => openPrintableWindow('download')} className="w-full px-4 py-2 rounded" style={{ backgroundColor: '#0A0E27', color: 'white', fontFamily: 'Outfit' }}>Télécharger PDF</button>
              <button onClick={() => openPrintableWindow('print')} className="w-full px-4 py-2 rounded border" style={{ backgroundColor: '#F3F4F6', fontFamily: 'Outfit' }}>Imprimer</button>
              <button onClick={regenerate} className="w-full px-4 py-2 rounded border" style={{ backgroundColor: '#F8FAFC', fontFamily: 'Outfit' }}>Régénérer</button>
            </div>

            <div className="mt-6 p-4 rounded bg-blue-50 text-sm text-gray-700">
              <strong>Conseil d'utilisation</strong>
              <p className="mt-2">Imprimez les QR codes sur des étiquettes autocollantes et collez-les sur vos cartons avant de commencer l'emballage.</p>
            </div>
          </div>
        </div>

        {/* Right preview column */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>Aperçu ({codes.length} codes)</h3>
              <div className="text-sm text-gray-500">Format: A4 (210x297mm)</div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {codes.map((c, i) => (
                <QRCard key={i} label={c} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
