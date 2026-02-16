'use client';
import { useState } from 'react';
import DashboardTabs from './DashboardTabs';

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('tableau-de-bord');

    return (
        <div className="bg-gray-100 min-h-screen flex">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&family=Bebas+Neue&display=swap');
      `}</style>

            {/* Sidebar */}
            <aside style={{ backgroundColor: '#0A0E27' }} className="w-64 min-h-screen p-6 fixed">
                <div className="mb-12">
                    <div className="flex items-center gap-2 mb-8">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="4" y="4" width="16" height="16" stroke="#FFC709" strokeWidth="2"/>
                            <rect x="8" y="8" width="8" height="8" fill="#FFC709"/>
                        </svg>
                        <span className="font-bold text-xl" style={{ fontFamily: 'Bebas Neue', color: '#FFC709', letterSpacing: '0.1em' }}>
                            BOXIT
                        </span>
                    </div>

                    {/* Navigation Menu */}
                    <nav className="space-y-2">
                        <button
                            onClick={() => setActiveTab('tableau-de-bord')}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded transition hover:bg-gray-800"
                            style={{
                                fontFamily: 'Outfit',
                                color: activeTab === 'tableau-de-bord' ? '#FFC709' : '#E8E8E8',
                                backgroundColor: activeTab === 'tableau-de-bord' ? 'rgba(255, 199, 9, 0.1)' : 'transparent'
                            }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="7" height="7"></rect>
                                <rect x="14" y="3" width="7" height="7"></rect>
                                <rect x="14" y="14" width="7" height="7"></rect>
                                <rect x="3" y="14" width="7" height="7"></rect>
                            </svg>
                            Tableau de bord
                        </button>
                        <button
                            onClick={() => setActiveTab('mes-cartons')}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded transition hover:bg-gray-800"
                            style={{
                                fontFamily: 'Outfit',
                                color: activeTab === 'mes-cartons' ? '#FFC709' : '#E8E8E8',
                                backgroundColor: activeTab === 'mes-cartons' ? 'rgba(255, 199, 9, 0.1)' : 'transparent'
                            }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                            </svg>
                            Mes cartons
                        </button>
                        <button
                            onClick={() => setActiveTab('projets')}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded transition hover:bg-gray-800"
                            style={{
                                fontFamily: 'Outfit',
                                color: activeTab === 'projets' ? '#FFC709' : '#E8E8E8',
                                backgroundColor: activeTab === 'projets' ? 'rgba(255, 199, 9, 0.1)' : 'transparent'
                            }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                            </svg>
                            Projets
                        </button>
                        <button
                            onClick={() => setActiveTab('generer-qr')}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded transition hover:bg-gray-800"
                            style={{
                                fontFamily: 'Outfit',
                                color: activeTab === 'generer-qr' ? '#FFC709' : '#E8E8E8',
                                backgroundColor: activeTab === 'generer-qr' ? 'rgba(255, 199, 9, 0.1)' : 'transparent'
                            }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="7" height="7"></rect>
                                <rect x="14" y="3" width="7" height="7"></rect>
                                <rect x="14" y="14" width="7" height="7"></rect>
                                <rect x="3" y="14" width="7" height="7"></rect>
                            </svg>
                            Générer QR Codes
                        </button>
                    </nav>
                </div>

                {/* Mon profil */}
                <div className="border-t border-gray-700 pt-2">
                    <button
                        onClick={() => setActiveTab('profil')}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded transition"
                        style={{
                            backgroundColor: activeTab === 'profil' ? '#FFC709' : 'transparent',
                            color: activeTab === 'profil' ? '#000131' : '#E8E8E8'
                        }}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                        <span style={{ fontFamily: 'Outfit', fontWeight: 600 }}>Mon profil</span>
                    </button>
                </div>

                {/* User Info at Bottom */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 p-4 rounded" style={{ backgroundColor: '#FFC709' }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FFC709', fontSize: '14px', fontWeight: 'bold', color: '#000131' }}>
                        JD
                    </div>
                    <div className="flex-1">
                        <p style={{ fontFamily: 'Outfit', color: '#000131', fontWeight: 600, fontSize: '14px' }}>JÉRÉMY DUC</p>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64 flex-1 p-8">
                <DashboardTabs activeTab={activeTab} />
            </main>
        </div>
    );
}