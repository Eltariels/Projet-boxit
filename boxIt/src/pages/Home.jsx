import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import imgHero from '../assets/jpg/img_hero.jpg';
import imgSalwa from '../assets/salwa.png';
import imgImene from '../assets/imene.jpeg';
import imgJeremy from '../assets/jeremy.jpeg';
import imgTheo from '../assets/theo.png';
import imgPierre from '../assets/pierre.jpeg';

export default function Home() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
        );

        document.querySelectorAll('[data-animate], .expanding-bar').forEach((el) =>
            observer.observe(el)
        );

        return () => observer.disconnect();
    }, []);

    return (
        <div className="bg-white">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&family=Bebas+Neue&display=swap');

                /* ── Animation base ── */
                [data-animate] {
                    opacity: 0;
                    transition-property: opacity, transform;
                    transition-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
                    transition-duration: 0.7s;
                }
                [data-animate="fade-up"]    { transform: translateY(36px); }
                [data-animate="fade-left"]  { transform: translateX(-36px); }
                [data-animate="fade-right"] { transform: translateX(36px); }
                [data-animate="zoom-in"]    { transform: scale(0.88); }

                [data-animate].is-visible {
                    opacity: 1;
                    transform: none;
                }

                /* ── Stagger delays ── */
                [data-delay="100"] { transition-delay: 0.10s; }
                [data-delay="150"] { transition-delay: 0.15s; }
                [data-delay="200"] { transition-delay: 0.20s; }
                [data-delay="300"] { transition-delay: 0.30s; }
                [data-delay="400"] { transition-delay: 0.40s; }
                [data-delay="500"] { transition-delay: 0.50s; }
                [data-delay="600"] { transition-delay: 0.60s; }
                [data-delay="700"] { transition-delay: 0.70s; }
                [data-delay="800"] { transition-delay: 0.80s; }

                /* ── Hero image float + glow ── */
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50%       { transform: translateY(-18px); }
                }
                @keyframes glow-pulse {
                    0%, 100% { box-shadow: 0 20px 60px rgba(0, 1, 49, 0.18), 0 0 0 0 rgba(255, 199, 9, 0); }
                    50%       { box-shadow: 0 30px 80px rgba(0, 1, 49, 0.28), 0 0 40px 8px rgba(255, 199, 9, 0.12); }
                }
                .hero-float {
                    animation: float 5s ease-in-out infinite, glow-pulse 5s ease-in-out infinite;
                    transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.4s;
                }
                .hero-float:hover {
                    transform: translateY(-6px) scale(1.03);
                    box-shadow: 0 40px 100px rgba(0, 1, 49, 0.22), 0 0 50px 12px rgba(255, 199, 9, 0.18);
                    animation-play-state: paused;
                }

                /* ── Button shimmer ── */
                .btn-shimmer {
                    position: relative;
                    overflow: hidden;
                }
                .btn-shimmer::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(
                        90deg,
                        transparent 0%,
                        rgba(255, 255, 255, 0.18) 50%,
                        transparent 100%
                    );
                    transform: translateX(-100%);
                    transition: transform 0.55s;
                }
                .btn-shimmer:hover::after {
                    transform: translateX(100%);
                }

                /* ── Card lift (light bg) ── */
                .card-lift:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 24px 48px rgba(0, 1, 49, 0.12);
                }

                /* ── Feature card (dark bg) ── */
                .feature-card:hover {
                    border-color: #FFC709 !important;
                    background-color: rgba(255, 199, 9, 0.06) !important;
                    transform: translateY(-5px);
                }

                /* ── Step 1 pulse ── */
                @keyframes pulse-border {
                    0%, 100% { box-shadow: 0 0 0 0   rgba(255, 199, 9, 0.5); }
                    50%       { box-shadow: 0 0 0 10px rgba(255, 199, 9, 0);   }
                }
                .step-pulse {
                    animation: pulse-border 2.5s ease-in-out infinite;
                }

                /* ── Team avatar hover ── */
                .avatar-hover {
                    transition: transform 0.3s, box-shadow 0.3s;
                    cursor: pointer;
                }
                .avatar-hover:hover {
                    transform: scale(1.1);
                    box-shadow: 0 10px 28px rgba(0, 1, 49, 0.18);
                }

                /* ── Yellow expanding bar ── */
                .expanding-bar {
                    width: 0;
                    height: 4px;
                    background-color: #FFC709;
                    transition: width 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s;
                }
                .expanding-bar.is-visible {
                    width: 60px;
                }
            `}</style>

            {/* ─────────────── Hero Section ─────────────── */}
            <section id="accueil" className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div>
                        <h1
                            data-animate="fade-up"
                            className="text-5xl lg:text-6xl font-bold leading-tight mb-6"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            NE PERDEZ PLUS <br />
                            JAMAIS
                        </h1>

                        <p
                            data-animate="fade-up"
                            data-delay="100"
                            className="text-5xl lg:text-6xl font-bold leading-tight mb-6"
                            style={{ fontFamily: 'Bebas Neue', color: '#FFC709', letterSpacing: '0.05em' }}
                        >
                            VOS CARTONS.
                        </p>

                        <p
                            data-animate="fade-up"
                            data-delay="200"
                            className="text-lg mb-8 text-gray-700 leading-relaxed"
                            style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                        >
                            Le système de gestion d'inventaire hybride Web & Mobile qui révolutionne votre déménagement grâce aux QR Codes intelligents.
                        </p>

                        {/* Buttons */}
                        <div
                            data-animate="fade-up"
                            data-delay="300"
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <Link to="/register">
                                <button
                                    className="btn-shimmer w-full px-8 py-3 text-white rounded font-semibold transition hover:opacity-90"
                                    style={{ fontFamily: 'Outfit', backgroundColor: '#000131' }}
                                >
                                    Créer mon projet
                                </button>
                            </Link>

                            <a href="#concept">
                                <button
                                    className="w-full px-8 py-3 border-2 rounded font-semibold transition hover:bg-gray-50 flex items-center justify-center gap-2"
                                    style={{ fontFamily: 'Outfit', borderColor: '#000131', color: '#000131' }}
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <polygon points="10 8 16 12 10 16 10 8"></polygon>
                                    </svg>
                                    Découvrir
                                </button>
                            </a>
                        </div>
                    </div>

                    {/* Right Image — wrapper fades in, img floats */}
                    <div
                        data-animate="fade-right"
                        data-delay="200"
                        className="flex justify-center lg:justify-end"
                    >
                        <img
                            src={imgHero}
                            alt="BOXIT - Gestion de cartons"
                            className="hero-float w-full max-w-2xl rounded-2xl"
                        />
                    </div>
                </div>
            </section>

            {/* ─────────────── Problem Section ─────────────── */}
            <section id="concept" className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h2
                        data-animate="fade-up"
                        className="text-4xl lg:text-5xl font-bold mb-6"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        LE PROBLÈME DU DÉMÉNAGEMENT
                    </h2>
                    <p
                        data-animate="fade-up"
                        data-delay="150"
                        className="text-lg text-gray-700 max-w-2xl mx-auto"
                        style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                    >
                        "Où est le mixeur ?" "Ce carton est-il fragile ?" Les méthodes traditionnelles au feutre sont limitées et source de stress.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div
                        data-animate="fade-up"
                        data-delay="100"
                        className="card-lift bg-gray-50 rounded-2xl shadow-sm transition"
                        style={{ padding: '12px' }}
                    >
                        <div className="mb-6">
                            <div className="rounded-lg" style={{ width: '48px', height: '48px', backgroundColor: '#000131', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {/* Eye with slash — can't see inside box */}
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                                    <line x1="1" y1="1" x2="23" y2="23"/>
                                </svg>
                            </div>
                        </div>
                        <h3
                            className="text-2xl font-bold mb-4"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            PERTE D'INFORMATION
                        </h3>
                        <p className="text-gray-700" style={{ fontFamily: 'Outfit', fontWeight: 400, fontSize: '16px' }}>
                            Impossible de savoir ce qu'il y a dans un carton une fois scotché et empilé au fond du camion.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div
                        data-animate="fade-up"
                        data-delay="200"
                        className="card-lift bg-gray-50 rounded-2xl shadow-sm transition"
                        style={{ padding: '12px' }}
                    >
                        <div className="mb-6">
                            <div className="rounded-lg" style={{ width: '48px', height: '48px', backgroundColor: '#000131', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {/* Clipboard with list — paper lists */}
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
                                    <rect x="9" y="3" width="6" height="4" rx="1"/>
                                    <line x1="9" y1="12" x2="15" y2="12"/>
                                    <line x1="9" y1="16" x2="13" y2="16"/>
                                </svg>
                            </div>
                        </div>
                        <h3
                            className="text-2xl font-bold mb-4"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            LISTES MANUELLES
                        </h3>
                        <p className="text-gray-700" style={{ fontFamily: 'Outfit', fontWeight: 400, fontSize: '16px' }}>
                            Les listes papier se perdent, sont illisibles et ne permettent pas de recherche rapide.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div
                        data-animate="fade-up"
                        data-delay="300"
                        className="card-lift bg-gray-50 rounded-2xl shadow-sm transition"
                        style={{ padding: '12px' }}
                    >
                        <div className="mb-6">
                            <div className="rounded-lg" style={{ width: '48px', height: '48px', backgroundColor: '#000131', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {/* Wifi off — no network in basement/garage */}
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="1" y1="1" x2="23" y2="23"/>
                                    <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/>
                                    <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/>
                                    <path d="M10.71 5.05A16 16 0 0 1 22.56 9"/>
                                    <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/>
                                    <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
                                    <line x1="12" y1="20" x2="12.01" y2="20"/>
                                </svg>
                            </div>
                        </div>
                        <h3
                            className="text-2xl font-bold mb-4"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            ZONES BLANCHES
                        </h3>
                        <p className="text-gray-700" style={{ fontFamily: 'Outfit', fontWeight: 400, fontSize: '16px' }}>
                            Pas de réseau dans la cave ou le garage ? La plupart des apps cessent de fonctionner.
                        </p>
                    </div>
                </div>
            </section>

            {/* ─────────────── Solution Section ─────────────── */}
            <section className="py-20" style={{ backgroundColor: '#0A0E27' }}>
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Left Content */}
                        <div>
                            <h2
                                data-animate="fade-left"
                                className="text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                                style={{ fontFamily: 'Bebas Neue', color: 'white', letterSpacing: '0.05em' }}
                            >
                                VOTRE INVENTAIRE <span style={{ color: '#FFC709' }}>DANS VOTRE POCHE</span>
                            </h2>

                            <p
                                data-animate="fade-left"
                                data-delay="100"
                                className="text-lg mb-8"
                                style={{ fontFamily: 'Outfit', color: '#B8B8B8', fontWeight: 400 }}
                            >
                                Nous vous proposons une solution complète pour gérer votre déménagement de A à Z. Boxit combine une interface Web de gestion et une application mobile pour une efficacité maximale.
                            </p>

                            {/* Features List */}
                            <div className="space-y-4">
                                <div data-animate="fade-left" data-delay="200" className="flex gap-4 items-start">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1 flex-shrink-0">
                                        <circle cx="12" cy="12" r="11" stroke="#FFC709" strokeWidth="2"/>
                                        <circle cx="12" cy="12" r="4" fill="#FFC709"/>
                                    </svg>
                                    <p style={{ fontFamily: 'Outfit', color: '#E8E8E8', fontWeight: 400 }}>
                                        Gérez tous vos projets et cartons depuis votre ordinateur.
                                    </p>
                                </div>

                                <div data-animate="fade-left" data-delay="300" className="flex gap-4 items-start">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1 flex-shrink-0">
                                        <circle cx="12" cy="12" r="11" stroke="#FFC709" strokeWidth="2"/>
                                        <circle cx="12" cy="12" r="4" fill="#FFC709"/>
                                    </svg>
                                    <p style={{ fontFamily: 'Outfit', color: '#E8E8E8', fontWeight: 400 }}>
                                        Scannez vos cartons et ajoutez vos objets sur le terrain.
                                    </p>
                                </div>

                                <div data-animate="fade-left" data-delay="400" className="flex gap-4 items-start">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1 flex-shrink-0">
                                        <circle cx="12" cy="12" r="11" stroke="#FFC709" strokeWidth="2"/>
                                        <circle cx="12" cy="12" r="4" fill="#FFC709"/>
                                    </svg>
                                    <p style={{ fontFamily: 'Outfit', color: '#E8E8E8', fontWeight: 400 }}>
                                        Visualisez l'avancement de chaque carton et objet instantanément.
                                    </p>
                                </div>

                                <div data-animate="fade-left" data-delay="500" className="flex gap-4 items-start">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1 flex-shrink-0">
                                        <circle cx="12" cy="12" r="11" stroke="#FFC709" strokeWidth="2"/>
                                        <circle cx="12" cy="12" r="4" fill="#FFC709"/>
                                    </svg>
                                    <p style={{ fontFamily: 'Outfit', color: '#E8E8E8', fontWeight: 400 }}>
                                        Classez vos cartons par pièce, statut et priorité pour ne rien perdre.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Features Grid */}
                        <div className="grid grid-cols-2 gap-6">
                            {/* Feature 1 */}
                            <div
                                data-animate="fade-up"
                                data-delay="100"
                                className="feature-card rounded-lg border border-gray-700 p-6 transition"
                                style={{ backgroundColor: 'rgba(255, 199, 9, 0.03)' }}
                            >
                                <div className="mb-4">
                                    {/* QR Code — proper QR with corner squares */}
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="3" width="6" height="6" rx="1"/>
                                        <rect x="15" y="3" width="6" height="6" rx="1"/>
                                        <rect x="3" y="15" width="6" height="6" rx="1"/>
                                        <rect x="5" y="5" width="2" height="2" fill="#FFC709" stroke="none"/>
                                        <rect x="17" y="5" width="2" height="2" fill="#FFC709" stroke="none"/>
                                        <rect x="5" y="17" width="2" height="2" fill="#FFC709" stroke="none"/>
                                        <line x1="15" y1="15" x2="15" y2="21"/>
                                        <line x1="21" y1="15" x2="21" y2="21"/>
                                        <line x1="15" y1="18" x2="21" y2="18"/>
                                    </svg>
                                </div>
                                <h3 className="font-bold mb-2" style={{ fontFamily: 'Bebas Neue', color: 'white', letterSpacing: '0.05em' }}>
                                    QR CODES INTELLIGENTS
                                </h3>
                                <p className="text-sm" style={{ fontFamily: 'Outfit', color: '#B8B8B8', fontWeight: 400 }}>
                                    Générez et imprimez des planches de codes uniques pour chaque carton.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div
                                data-animate="fade-up"
                                data-delay="200"
                                className="feature-card rounded-lg border border-gray-700 p-6 transition"
                                style={{ backgroundColor: 'rgba(255, 199, 9, 0.03)' }}
                            >
                                <div className="mb-4">
                                    {/* Smartphone with scan line — mobile terrain */}
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="5" y="2" width="14" height="20" rx="2"/>
                                        <line x1="9" y1="12" x2="15" y2="12" strokeWidth="2"/>
                                        <line x1="9" y1="7" x2="9.01" y2="7" strokeWidth="3"/>
                                        <line x1="15" y1="7" x2="15.01" y2="7" strokeWidth="3"/>
                                        <circle cx="12" cy="18" r="1" fill="#FFC709" stroke="none"/>
                                    </svg>
                                </div>
                                <h3 className="font-bold mb-2" style={{ fontFamily: 'Bebas Neue', color: 'white', letterSpacing: '0.05em' }}>
                                    APP MOBILE TERRAIN
                                </h3>
                                <p className="text-sm" style={{ fontFamily: 'Outfit', color: '#B8B8B8', fontWeight: 400 }}>
                                    Scannez, photographiez et dictez le contenu de vos cartons à la volée.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div
                                data-animate="fade-up"
                                data-delay="300"
                                className="feature-card rounded-lg border border-gray-700 p-6 transition"
                                style={{ backgroundColor: 'rgba(255, 199, 9, 0.03)' }}
                            >
                                <div className="mb-4">
                                    {/* Monitor/screen with layout — web dashboard */}
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="3" width="20" height="14" rx="2"/>
                                        <line x1="8" y1="21" x2="16" y2="21"/>
                                        <line x1="12" y1="17" x2="12" y2="21"/>
                                        <line x1="6" y1="8" x2="6.01" y2="8" strokeWidth="3"/>
                                        <line x1="10" y1="8" x2="18" y2="8"/>
                                        <line x1="10" y1="12" x2="16" y2="12"/>
                                    </svg>
                                </div>
                                <h3 className="font-bold mb-2" style={{ fontFamily: 'Bebas Neue', color: 'white', letterSpacing: '0.05em' }}>
                                    WEB DASHBOARD
                                </h3>
                                <p className="text-sm" style={{ fontFamily: 'Outfit', color: '#B8B8B8', fontWeight: 400 }}>
                                    Le QC pour organiser les pièces, suivre l'avancement et gérer l'équipe.
                                </p>
                            </div>

                            {/* Feature 4 */}
                            <div
                                data-animate="fade-up"
                                data-delay="400"
                                className="feature-card rounded-lg border border-gray-700 p-6 transition"
                                style={{ backgroundColor: 'rgba(255, 199, 9, 0.03)' }}
                            >
                                <div className="mb-4">
                                    {/* Sync arrows — offline first, syncs when back online */}
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="1 4 1 10 7 10"/>
                                        <polyline points="23 20 23 14 17 14"/>
                                        <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 0 1 3.51 15"/>
                                    </svg>
                                </div>
                                <h3 className="font-bold mb-2" style={{ fontFamily: 'Bebas Neue', color: 'white', letterSpacing: '0.05em' }}>
                                    OFFLINE FIRST
                                </h3>
                                <p className="text-sm" style={{ fontFamily: 'Outfit', color: '#B8B8B8', fontWeight: 400 }}>
                                    Continuez à travailler sans connexion. Synchronisation automatique au retour du réseau.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─────────────── How it Works Section ─────────────── */}
            <section id="comment-ca-marche" className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h2
                        data-animate="fade-up"
                        className="text-4xl lg:text-5xl font-bold mb-6"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        COMMENT ÇA MARCHE ?
                    </h2>
                    <div className="flex justify-center">
                        <div className="expanding-bar"></div>
                    </div>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Step 1 */}
                    <div
                        data-animate="fade-up"
                        data-delay="100"
                        className="flex flex-col items-center text-center"
                    >
                        <div className="mb-8">
                            <div
                                className="w-20 h-20 rounded-full flex items-center justify-center step-pulse"
                                style={{ backgroundColor: 'transparent', border: '3px solid #FFC709' }}
                            >
                                <span className="text-2xl font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>1</span>
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>
                            IMPRIMEZ
                        </h3>
                        <p className="text-gray-600" style={{ fontFamily: 'Outfit', fontWeight: 400, fontSize: '15px' }}>
                            Créez votre projet sur le Web et imprimez vos planches de QR Codes vierges.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div
                        data-animate="fade-up"
                        data-delay="200"
                        className="flex flex-col items-center text-center"
                    >
                        <div className="mb-8">
                            <div
                                className="w-20 h-20 rounded-full flex items-center justify-center"
                                style={{ backgroundColor: 'transparent', border: '3px solid #000131' }}
                            >
                                <span className="text-2xl font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>2</span>
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>
                            SCANNEZ & EMBALLEZ
                        </h3>
                        <p className="text-gray-600" style={{ fontFamily: 'Outfit', fontWeight: 400, fontSize: '15px' }}>
                            Collez un code sur un carton, scannez-le avec l'app et dictez son contenu.
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div
                        data-animate="fade-up"
                        data-delay="300"
                        className="flex flex-col items-center text-center"
                    >
                        <div className="mb-8">
                            <div
                                className="w-20 h-20 rounded-full flex items-center justify-center"
                                style={{ backgroundColor: 'transparent', border: '3px solid #000131' }}
                            >
                                <span className="text-2xl font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>3</span>
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>
                            RETROUVEZ & CHERCHEZ
                        </h3>
                        <p className="text-gray-600" style={{ fontFamily: 'Outfit', fontWeight: 400, fontSize: '15px' }}>
                            Scannez pour voir le contenu ou cherchez "Mixeur" pour trouver le bon carton.
                        </p>
                    </div>
                </div>
            </section>
            
            {/* ─────────────── Team Section ─────────────── */}
            <section id="equipe" className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <p
                        data-animate="fade-up"
                        className="text-sm mb-4"
                        style={{ fontFamily: 'Outfit', color: '#666', fontWeight: 400, letterSpacing: '0.1em', textTransform: 'uppercase' }}
                    >
                        ESCEN - Master Web & Technologies
                    </p>
                    <h2
                        data-animate="fade-up"
                        data-delay="100"
                        className="text-4xl lg:text-5xl font-bold"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        L'ÉQUIPE PROJET BOXIT
                    </h2>
                </div>

                {/* Team Members Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-10">
                    {/* Team Member 1 */}
                    <div data-animate="fade-up" data-delay="100" className="flex flex-col items-center">
                        <div className="avatar-hover w-24 h-24 md:w-32 md:h-32 rounded-full mb-6 overflow-hidden" style={{ backgroundColor: '#F0F0F0' }}>
                            <img src={imgSalwa} alt="Salwa Bachetti" className="w-full h-full object-cover" />
                        </div>
                        <p className="text-center font-bold text-sm md:text-base" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>
                            SALWA BACHETTI
                        </p>
                    </div>

                    {/* Team Member 2 */}
                    <div data-animate="fade-up" data-delay="200" className="flex flex-col items-center">
                        <div className="avatar-hover w-24 h-24 md:w-32 md:h-32 rounded-full mb-6 overflow-hidden" style={{ backgroundColor: '#F0F0F0' }}>
                            <img src={imgImene} alt="Imène Bentifraouine" className="w-full h-full object-cover" />
                        </div>
                        <p className="text-center font-bold text-sm md:text-base" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>
                            IMÈNE BENTIFRAOUINE
                        </p>
                    </div>

                    {/* Team Member 3 */}
                    <div data-animate="fade-up" data-delay="300" className="flex flex-col items-center">
                        <div className="avatar-hover w-24 h-24 md:w-32 md:h-32 rounded-full mb-6 overflow-hidden" style={{ backgroundColor: '#F0F0F0' }}>
                            <img src={imgJeremy} alt="Jérémy Duc" className="w-full h-full object-cover" />
                        </div>
                        <p className="text-center font-bold text-sm md:text-base" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>
                            JÉRÉMY DUC
                        </p>
                    </div>

                    {/* Team Member 4 */}
                    <div data-animate="fade-up" data-delay="400" className="flex flex-col items-center">
                        <div className="avatar-hover w-24 h-24 md:w-32 md:h-32 rounded-full mb-6 overflow-hidden" style={{ backgroundColor: '#F0F0F0' }}>
                            <img src={imgTheo} alt="Théo Borella" className="w-full h-full object-cover" />
                        </div>
                        <p className="text-center font-bold text-sm md:text-base" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>
                            THÉO BORELLA
                        </p>
                    </div>

                    {/* Team Member 5 */}
                    <div data-animate="fade-up" data-delay="500" className="flex flex-col items-center">
                        <div className="avatar-hover w-24 h-24 md:w-32 md:h-32 rounded-full mb-6 overflow-hidden" style={{ backgroundColor: '#F0F0F0' }}>
                            <img src={imgPierre} alt="Pierre Hoffmann" className="w-full h-full object-cover" />
                        </div>
                        <p className="text-center font-bold text-sm md:text-base" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>
                            PIERRE HOFFMANN
                        </p>
                    </div>
                </div>
            </section>

            {/* ─────────────── CTA Final Section ─────────────── */}
            <section style={{ backgroundColor: '#FFC709' }} className="py-20">
                <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
                    <h2
                        data-animate="zoom-in"
                        className="text-4xl lg:text-5xl font-bold mb-6"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        PRÊT À DÉMÉNAGER INTELLIGEMMENT ?
                    </h2>

                    <p
                        data-animate="fade-up"
                        data-delay="100"
                        className="mb-8 text-sm md:text-base"
                        style={{ fontFamily: 'Outfit', color: '#000131', fontWeight: 400, lineHeight: 1.6 }}
                    >
                        "Où est le mixeur ?" "Ce carton est-il fragile ?" Les méthodes traditionnelles au feutre sont limitées et source de stress.
                    </p>

                    {/* Buttons */}
                    <div
                        data-animate="fade-up"
                        data-delay="200"
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <button
                            className="btn-shimmer px-8 py-3 text-white rounded font-semibold transition hover:opacity-90"
                            style={{ fontFamily: 'Outfit', backgroundColor: '#000131' }}
                        >
                            TÉLÉCHARGER L'APP
                        </button>

                        <Link to="/dashboard">
                            <button
                                className="w-full px-8 py-3 border-2 rounded font-semibold transition hover:bg-white hover:bg-opacity-20"
                                style={{ fontFamily: 'Outfit', borderColor: '#000131', color: '#000131' }}
                            >
                                ACCÉDER AU DASHBOARD
                            </button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
