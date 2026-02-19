import { useState, useEffect } from 'react';
import QRCode from 'qrcode';

function QRCard({ label }) {
    const [dataUrl, setDataUrl] = useState('');

    useEffect(() => {
        QRCode.toDataURL(label, {
            margin: 1,
            width: 120,
            color: { dark: '#0A0E27', light: '#ffffff' },
        }).then(setDataUrl);
    }, [label]);

    return (
        <div className="bg-white rounded-lg p-3 flex flex-col items-center justify-center shadow-sm border border-gray-100">
            {dataUrl
                ? <img src={dataUrl} alt={label} className="w-24 h-24" />
                : <div className="w-24 h-24 bg-gray-100 rounded animate-pulse" />
            }
            <span className="mt-2 text-xs font-semibold text-center" style={{ fontFamily: 'Outfit', color: '#0A0E27' }}>
                {label}
            </span>
        </div>
    );
}

export default function GenerateQR() {
    const [quantity, setQuantity] = useState(12);
    const [prefix, setPrefix] = useState('BOXIT');
    const [sizeLabel, setSizeLabel] = useState('Moyen (120x120mm)');
    const [codes, setCodes] = useState(() =>
        Array.from({ length: 12 }, (_, i) => `BOXIT-${2600 + i}`)
    );
    const [isPrinting, setIsPrinting] = useState(false);

    const regenerate = () => {
        const base = 1000 + Math.floor(Math.random() * 8000);
        setCodes(Array.from({ length: quantity }, (_, i) => `${prefix}-${base + i}`));
    };

    const openPrintableWindow = async () => {
        setIsPrinting(true);
        try {
            const qrSize = sizeLabel.startsWith('Petit') ? 80 : sizeLabel.startsWith('Grand') ? 160 : 120;

            const dataUrls = await Promise.all(
                codes.map(c =>
                    QRCode.toDataURL(c, {
                        margin: 1,
                        width: qrSize * 2,
                        color: { dark: '#0A0E27', light: '#ffffff' },
                    })
                )
            );

            const cardsHtml = codes.map((c, i) => `
                <div class="card">
                    <img src="${dataUrls[i]}" width="${qrSize}" height="${qrSize}" alt="${c}" />
                    <div class="label">${c}</div>
                </div>
            `).join('');

            const html = `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8" />
    <title>QR Codes BOXIT — ${codes.length} codes</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Outfit', Arial, sans-serif; padding: 24px; color: #0A0E27; background: #fff; }
        h1 { font-size: 22px; font-weight: 700; margin-bottom: 4px; }
        .meta { font-size: 13px; color: #888; margin-bottom: 20px; }
        .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .card { display: flex; flex-direction: column; align-items: center; padding: 12px; border: 1px solid #e5e7eb; border-radius: 10px; background: #fff; break-inside: avoid; }
        .label { margin-top: 8px; font-weight: 600; font-size: 12px; text-align: center; color: #0A0E27; }
        @media print { body { padding: 10px; } .grid { gap: 12px; } }
    </style>
</head>
<body>
    <h1>QR Codes BOXIT</h1>
    <p class="meta">${codes.length} codes générés — préfixe : ${prefix}</p>
    <div class="grid">${cardsHtml}</div>
</body>
</html>`;

            const blob = new Blob([html], { type: 'text/html; charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const w = window.open(url, '_blank');
            setTimeout(() => URL.revokeObjectURL(url), 30000);
            setTimeout(() => { w?.focus(); w?.print(); }, 800);
        } finally {
            setIsPrinting(false);
        }
    };

    const handleQuantityChange = (e) => {
        let q = parseInt(e.target.value || '0', 10);
        if (isNaN(q) || q < 1) q = 1;
        if (q > 100) q = 100;
        setQuantity(q);
        setCodes(Array.from({ length: q }, (_, i) => `${prefix}-${2600 + i}`));
    };

    const handlePrefixChange = (e) => {
        const p = e.target.value || 'BOXIT';
        setPrefix(p);
        setCodes(Array.from({ length: quantity }, (_, i) => `${p}-${2600 + i}`));
    };

    return (
        <div className="max-w-7xl">
            {/* Header */}
            <div className="mb-6">
                <h1
                    className="text-4xl font-bold mb-1"
                    style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                >
                    GÉNÉRER QR CODES
                </h1>
                <p className="text-gray-500" style={{ fontFamily: 'Outfit', fontWeight: 400 }}>
                    Créez et imprimez vos codes QR — chaque code est unique et scannable.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Config panel */}
                <div className="lg:col-span-4">
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <h3
                            className="text-lg font-semibold mb-5"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            Configuration
                        </h3>

                        <label className="block text-sm text-gray-600 mb-1" style={{ fontFamily: 'Outfit' }}>
                            Quantité <span className="text-gray-400">(max 100)</span>
                        </label>
                        <input
                            type="number"
                            min="1"
                            max="100"
                            value={quantity}
                            onChange={handleQuantityChange}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-yellow-400"
                            style={{ fontFamily: 'Outfit' }}
                        />

                        <label className="block text-sm text-gray-600 mb-1" style={{ fontFamily: 'Outfit' }}>
                            Préfixe
                        </label>
                        <input
                            type="text"
                            value={prefix}
                            onChange={handlePrefixChange}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-yellow-400"
                            style={{ fontFamily: 'Outfit' }}
                            placeholder="ex: BOXIT, SALON, CUISINE..."
                        />

                        <label className="block text-sm text-gray-600 mb-1" style={{ fontFamily: 'Outfit' }}>
                            Taille d'impression
                        </label>
                        <select
                            value={sizeLabel}
                            onChange={(e) => setSizeLabel(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg mb-6 focus:outline-none focus:border-yellow-400"
                            style={{ fontFamily: 'Outfit' }}
                        >
                            <option>Petit (80x80mm)</option>
                            <option>Moyen (120x120mm)</option>
                            <option>Grand (160x160mm)</option>
                        </select>

                        <div className="space-y-3">
                            <button
                                onClick={openPrintableWindow}
                                disabled={isPrinting}
                                className="w-full px-4 py-2.5 rounded-lg font-semibold transition hover:opacity-90"
                                style={{ backgroundColor: '#0A0E27', color: 'white', fontFamily: 'Outfit' }}
                            >
                                {isPrinting ? 'Génération...' : 'Imprimer / Télécharger PDF'}
                            </button>
                            <button
                                onClick={regenerate}
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 font-semibold transition hover:bg-gray-50"
                                style={{ fontFamily: 'Outfit', color: '#0A0E27' }}
                            >
                                Régénérer les codes
                            </button>
                        </div>

                        <div className="mt-5 p-4 rounded-lg bg-yellow-50 border border-yellow-100 text-sm text-gray-700" style={{ fontFamily: 'Outfit' }}>
                            <strong style={{ color: '#0A0E27' }}>Conseil</strong>
                            <p className="mt-1 text-gray-600">
                                Imprimez sur des étiquettes autocollantes et collez sur vos cartons avant l'emballage.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Preview panel */}
                <div className="lg:col-span-8">
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-5">
                            <h3
                                className="text-lg font-semibold"
                                style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                            >
                                Aperçu — {codes.length} code{codes.length > 1 ? 's' : ''}
                            </h3>
                            <span className="text-sm text-gray-400" style={{ fontFamily: 'Outfit' }}>
                                Format A4 · 4 colonnes
                            </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                            {codes.map((c, i) => (
                                <QRCard key={`${c}-${i}`} label={c} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
