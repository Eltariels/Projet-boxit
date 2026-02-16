'use client';
import { useState } from 'react';

export default function DashboardTabs({ activeTab }) {
    const [profileData, setProfileData] = useState({
        firstName: 'Jérémy',
        lastName: 'Duc',
        email: 'jeremy.duc@escen.fr',
        phone: '+33 6 12 34 56 78',
        address: 'Paris, France'
    });

    const [securityData, setSecurityData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [preferences, setPreferences] = useState({
        emailNotifications: true,
        newBoxNotifications: true,
        newsletter: false,
        language: 'Français'
    });

    const [profileTab, setProfileTab] = useState('informations');

    const handleProfileChange = (e) => {
        const { name, value } = e.target;
        setProfileData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSecurityChange = (e) => {
        const { name, value } = e.target;
        setSecurityData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePreferencesChange = (e) => {
        const { name, checked, value } = e.target;
        if (name === 'language') {
            setPreferences(prev => ({
                ...prev,
                [name]: value
            }));
        } else {
            setPreferences(prev => ({
                ...prev,
                [name]: checked
            }));
        }
    };

    // Tableau de bord Tab
    if (activeTab === 'tableau-de-bord') {
        return (
            <div className="max-w-7xl">
                {/* Header with greeting and actions */}
                <div className="mb-8">
                    <h1
                        className="text-4xl font-bold mb-2"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        TABLEAU DE BORD
                    </h1>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div>
                            <p
                                className="text-xl font-semibold mb-1"
                                style={{ fontFamily: 'Outfit', color: '#000131' }}
                            >
                                Bonjour, Jérémy Duc !
                            </p>
                            <p
                                className="text-gray-600 text-sm"
                                style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                            >
                                Voici l'avancement de vos projets
                            </p>
                        </div>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <button
                                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg transition hover:bg-gray-50"
                                style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131' }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="3" width="7" height="7"></rect>
                                    <rect x="14" y="3" width="7" height="7"></rect>
                                    <rect x="14" y="14" width="7" height="7"></rect>
                                    <rect x="3" y="14" width="7" height="7"></rect>
                                </svg>
                                Imprimer Qr Codes
                            </button>
                            <button
                                className="flex items-center gap-2 px-4 py-2 rounded-lg transition hover:opacity-90"
                                style={{ fontFamily: 'Outfit', fontSize: '14px', backgroundColor: '#000131', color: 'white' }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                                Inviter
                            </button>
                        </div>
                    </div>
                </div>

                {/* Search bar and New box button */}
                <div className="mb-8 flex gap-4">
                    <input
                        type="text"
                        placeholder="Rechercher un objet ou un carton..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
                        style={{ fontFamily: 'Outfit' }}
                    />
                    <button
                        className="px-6 py-2 rounded-lg font-semibold transition hover:opacity-90"
                        style={{ fontFamily: 'Outfit', backgroundColor: '#FFC709', color: '#000131' }}
                    >
                        + Nouveau carton
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
                    <div className="bg-white rounded-lg p-6 shadow-sm">
                        <p
                            className="text-gray-600 text-sm mb-2"
                            style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                        >
                            Total cartons
                        </p>
                        <p
                            className="text-3xl font-bold"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131' }}
                        >
                            42
                        </p>
                    </div>

                    <div className="bg-white rounded-lg p-6 shadow-sm">
                        <p
                            className="text-gray-600 text-sm mb-2"
                            style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                        >
                            Objets inventoriés
                        </p>
                        <p
                            className="text-3xl font-bold"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131' }}
                        >
                            270
                        </p>
                    </div>

                    <div className="bg-white rounded-lg p-6 shadow-sm">
                        <p
                            className="text-gray-600 text-sm mb-2"
                            style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                        >
                            Progression
                        </p>
                        <p
                            className="text-3xl font-bold"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131' }}
                        >
                            65%
                        </p>
                    </div>

                    <div className="bg-white rounded-lg p-6 shadow-sm">
                        <p
                            className="text-gray-600 text-sm mb-2"
                            style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                        >
                            Jours restants
                        </p>
                        <p
                            className="text-3xl font-bold"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131' }}
                        >
                            12
                        </p>
                    </div>

                    <div className="bg-white rounded-lg p-6 shadow-sm">
                        <p
                            className="text-gray-600 text-sm mb-2"
                            style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                        >
                            Collaborateurs
                        </p>
                        <p
                            className="text-3xl font-bold"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131' }}
                        >
                            14
                        </p>
                    </div>
                </div>

                {/* Cartons par pièces and Recent activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Cartons par pièces */}
                    <div className="bg-white rounded-lg p-6 shadow-sm">
                        <h2
                            className="text-lg font-bold mb-6"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em', textTransform: 'uppercase' }}
                        >
                            CARTONS PAR PIÈCES
                        </h2>
                        <div className="space-y-6">
                            {/* Salon */}
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131', fontWeight: 500 }}>
                                        Salon
                                    </span>
                                    <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131', fontWeight: 600 }}>
                                        70 cartons
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '70%' }}></div>
                                </div>
                            </div>

                            {/* Cuisine */}
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131', fontWeight: 500 }}>
                                        Cuisine
                                    </span>
                                    <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131', fontWeight: 600 }}>
                                        60 cartons
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-blue-400 h-2 rounded-full" style={{ width: '60%' }}></div>
                                </div>
                            </div>

                            {/* Garage */}
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131', fontWeight: 500 }}>
                                        Garage
                                    </span>
                                    <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131', fontWeight: 600 }}>
                                        20 cartons
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-green-400 h-2 rounded-full" style={{ width: '20%' }}></div>
                                </div>
                            </div>

                            {/* Chambre */}
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131', fontWeight: 500 }}>
                                        Chambre
                                    </span>
                                    <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131', fontWeight: 600 }}>
                                        55 cartons
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-purple-400 h-2 rounded-full" style={{ width: '55%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Activité récente */}
                    <div className="bg-white rounded-lg p-6 shadow-sm">
                        <h2
                            className="text-lg font-bold mb-6"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em', textTransform: 'uppercase' }}
                        >
                            ACTIVITÉ RÉCENTE
                        </h2>
                        <div className="space-y-4">
                            {[
                                { id: 'QR-2605', time: 'Il y a 2 minutes' },
                                { id: 'QR-2615', time: 'Il y a 5 minutes' },
                                { id: 'QR-2675', time: 'Il y a 5 minutes' },
                                { id: 'QR-2665', time: 'Il y a 15 minutes' },
                                { id: 'QR-2695', time: 'Il y a 15 minutes' }
                            ].map((item, index) => (
                                <div key={index} className="flex items-center justify-between pb-4 border-b border-gray-200 last:border-0">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ['#FFC709', '#4F46E5', '#10B981', '#F59E0B', '#8B5CF6'][index] }}></div>
                                        <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131' }}>
                                            Carton {item.id}
                                        </span>
                                    </div>
                                    <span style={{ fontFamily: 'Outfit', fontSize: '13px', color: '#999' }}>
                                        {item.time}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Mes cartons Tab
    if (activeTab === 'mes-cartons') {
        return (
            <div className="max-w-7xl">
                <div className="mb-8">
                    <h1
                        className="text-4xl font-bold mb-2"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        MES CARTONS
                    </h1>
                    <p
                        className="text-gray-600"
                        style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                    >
                        Gérez tous vos cartons et objets
                    </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="text-center py-12 text-gray-600">
                        <p style={{ fontFamily: 'Outfit' }}>Aucun carton pour le moment</p>
                    </div>
                </div>
            </div>
        );
    }

    // Projets Tab
    if (activeTab === 'projets') {
        return (
            <div className="max-w-7xl">
                <div className="mb-8">
                    <h1
                        className="text-4xl font-bold mb-2"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        PROJETS
                    </h1>
                    <p
                        className="text-gray-600"
                        style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                    >
                        Créez et gérez vos projets de déménagement
                    </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="text-center py-12 text-gray-600">
                        <p style={{ fontFamily: 'Outfit' }}>Aucun projet créé</p>
                    </div>
                </div>
            </div>
        );
    }

    // Générer QR Codes Tab
    if (activeTab === 'generer-qr') {
        return (
            <div className="max-w-7xl">
                <div className="mb-8">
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

                <div className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="text-center py-12 text-gray-600">
                        <p style={{ fontFamily: 'Outfit' }}>Sélectionnez un projet pour générer des codes QR</p>
                    </div>
                </div>
            </div>
        );
    }

    // Mon Profil Tab
    if (activeTab === 'profil') {
        return (
            <div className="max-w-5xl">
                {/* Header */}
                <div className="mb-12">
                    <h1
                        className="text-4xl font-bold mb-2"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        MON PROFIL
                    </h1>
                    <p
                        className="text-gray-600"
                        style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                    >
                        Gérez vos informations personnelles et paramètres
                    </p>
                </div>

                {/* Profile Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    {/* Profile Card */}
                    <div className="bg-white rounded-lg p-8 text-center shadow-sm">
                        <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#FFC709', fontSize: '32px', fontWeight: 'bold', color: '#000131' }}>
                            JD
                        </div>
                        <h2
                            className="text-xl font-bold mb-1"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131' }}
                        >
                            Jérémy Duc
                        </h2>
                        <p
                            className="text-gray-600 text-sm mb-6"
                            style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                        >
                            jeremy.duc@escen.fr
                        </p>
                        <button
                            className="w-full py-2 rounded font-semibold transition hover:opacity-90"
                            style={{ fontFamily: 'Outfit', backgroundColor: '#FFC709', color: '#000131' }}
                        >
                            Changer la photo
                        </button>

                        {/* Statistics */}
                        <div className="mt-8 pt-8 border-t border-gray-200 text-left">
                            <h3
                                className="font-bold mb-4"
                                style={{ fontFamily: 'Bebas Neue', color: '#000131' }}
                            >
                                Statistiques
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between" style={{ fontFamily: 'Outfit', fontSize: '14px' }}>
                                    <span className="text-gray-600">Projets créés</span>
                                    <span className="font-bold">3</span>
                                </div>
                                <div className="flex justify-between" style={{ fontFamily: 'Outfit', fontSize: '14px' }}>
                                    <span className="text-gray-600">Cartons gérés</span>
                                    <span className="font-bold">45</span>
                                </div>
                                <div className="flex justify-between" style={{ fontFamily: 'Outfit', fontSize: '14px' }}>
                                    <span className="text-gray-600">Collaborations</span>
                                    <span className="font-bold">2</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs and Content */}
                    <div className="lg:col-span-2">
                        {/* Tabs */}
                        <div className="flex gap-4 mb-8 bg-gray-100 p-1 rounded-full">
                            <button
                                onClick={() => setProfileTab('informations')}
                                className="flex-1 py-2 px-6 rounded-full font-semibold transition"
                                style={{
                                    fontFamily: 'Outfit',
                                    color: profileTab === 'informations' ? '#000131' : '#666',
                                    backgroundColor: profileTab === 'informations' ? 'white' : 'transparent'
                                }}
                            >
                                Informations
                            </button>
                            <button
                                onClick={() => setProfileTab('securite')}
                                className="flex-1 py-2 px-6 rounded-full font-semibold transition"
                                style={{
                                    fontFamily: 'Outfit',
                                    color: profileTab === 'securite' ? '#000131' : '#666',
                                    backgroundColor: profileTab === 'securite' ? 'white' : 'transparent'
                                }}
                            >
                                Sécurité
                            </button>
                            <button
                                onClick={() => setProfileTab('preferences')}
                                className="flex-1 py-2 px-6 rounded-full font-semibold transition"
                                style={{
                                    fontFamily: 'Outfit',
                                    color: profileTab === 'preferences' ? '#000131' : '#666',
                                    backgroundColor: profileTab === 'preferences' ? 'white' : 'transparent'
                                }}
                            >
                                Préférences
                            </button>
                        </div>

                        {/* Tab Content */}
                        <div className="bg-transparent">
                            {/* Informations Tab */}
                            {profileTab === 'informations' && (
                                <div>
                                    <h3
                                        className="text-xl font-bold mb-8"
                                        style={{ fontFamily: 'Bebas Neue', color: '#000131' }}
                                    >
                                        Informations personnelles
                                    </h3>
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-2 gap-6">
                                            <div>
                                                <label
                                                    className="block text-sm font-semibold mb-3"
                                                    style={{ fontFamily: 'Outfit', color: '#000131' }}
                                                >
                                                    Prénom
                                                </label>
                                                <input
                                                    type="text"
                                                    name="firstName"
                                                    value={profileData.firstName}
                                                    onChange={handleProfileChange}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition bg-white"
                                                    style={{ fontFamily: 'Outfit' }}
                                                />
                                            </div>
                                            <div>
                                                <label
                                                    className="block text-sm font-semibold mb-3"
                                                    style={{ fontFamily: 'Outfit', color: '#000131' }}
                                                >
                                                    Nom
                                                </label>
                                                <input
                                                    type="text"
                                                    name="lastName"
                                                    value={profileData.lastName}
                                                    onChange={handleProfileChange}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition bg-white"
                                                    style={{ fontFamily: 'Outfit' }}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-6">
                                            <div>
                                                <label
                                                    className="block text-sm font-semibold mb-3"
                                                    style={{ fontFamily: 'Outfit', color: '#000131' }}
                                                >
                                                    Email
                                                </label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={profileData.email}
                                                    onChange={handleProfileChange}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition bg-white"
                                                    style={{ fontFamily: 'Outfit' }}
                                                />
                                            </div>
                                            <div>
                                                <label
                                                    className="block text-sm font-semibold mb-3"
                                                    style={{ fontFamily: 'Outfit', color: '#000131' }}
                                                >
                                                    Téléphone
                                                </label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={profileData.phone}
                                                    onChange={handleProfileChange}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition bg-white"
                                                    style={{ fontFamily: 'Outfit' }}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                className="block text-sm font-semibold mb-3"
                                                style={{ fontFamily: 'Outfit', color: '#000131' }}
                                            >
                                                Adresse
                                            </label>
                                            <input
                                                type="text"
                                                name="address"
                                                value={profileData.address}
                                                onChange={handleProfileChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition bg-white"
                                                style={{ fontFamily: 'Outfit' }}
                                            />
                                        </div>

                                        <div className="pt-4">
                                            <button
                                                className="px-8 py-3 text-white font-semibold rounded-lg transition hover:opacity-90"
                                                style={{ fontFamily: 'Outfit', backgroundColor: '#000131' }}
                                            >
                                                Enregistrer les modifications
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Sécurité Tab */}
                            {profileTab === 'securite' && (
                                <div>
                                    <h3
                                        className="text-xl font-bold mb-8"
                                        style={{ fontFamily: 'Bebas Neue', color: '#000131' }}
                                    >
                                        Sécurité
                                    </h3>
                                    <div className="space-y-6">
                                        <div>
                                            <label
                                                className="block text-sm font-semibold mb-3"
                                                style={{ fontFamily: 'Outfit', color: '#000131' }}
                                            >
                                                Mot de passe actuel
                                            </label>
                                            <input
                                                type="password"
                                                name="currentPassword"
                                                value={securityData.currentPassword}
                                                onChange={handleSecurityChange}
                                                placeholder="Mot de passe actuel"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition bg-white"
                                                style={{ fontFamily: 'Outfit' }}
                                            />
                                        </div>

                                        <div>
                                            <label
                                                className="block text-sm font-semibold mb-3"
                                                style={{ fontFamily: 'Outfit', color: '#000131' }}
                                            >
                                                Nouveau mot de passe
                                            </label>
                                            <input
                                                type="password"
                                                name="newPassword"
                                                value={securityData.newPassword}
                                                onChange={handleSecurityChange}
                                                placeholder="Nouveau mot de passe"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition bg-white"
                                                style={{ fontFamily: 'Outfit' }}
                                            />
                                        </div>

                                        <div>
                                            <label
                                                className="block text-sm font-semibold mb-3"
                                                style={{ fontFamily: 'Outfit', color: '#000131' }}
                                            >
                                                Confirmer le mot de passe
                                            </label>
                                            <input
                                                type="password"
                                                name="confirmPassword"
                                                value={securityData.confirmPassword}
                                                onChange={handleSecurityChange}
                                                placeholder="Confirmer le mot de passe"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition bg-white"
                                                style={{ fontFamily: 'Outfit' }}
                                            />
                                        </div>

                                        <div className="pt-4">
                                            <button
                                                className="px-8 py-3 text-white font-semibold rounded-lg transition hover:opacity-90"
                                                style={{ fontFamily: 'Outfit', backgroundColor: '#000131' }}
                                            >
                                                Modifier le mot de passe
                                            </button>
                                        </div>

                                        <div className="mt-12 pt-8 border-t border-gray-300">
                                            <p
                                                className="text-sm mb-6"
                                                style={{ fontFamily: 'Outfit', color: '#666' }}
                                            >
                                                La suppression de votre compte est irréversible. Toutes vos données seront perdues.
                                            </p>
                                            <button
                                                className="px-8 py-3 text-white font-semibold rounded-lg transition hover:opacity-90"
                                                style={{ fontFamily: 'Outfit', backgroundColor: '#A84832' }}
                                            >
                                                Supprimer mon compte
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Préférences Tab */}
                            {profileTab === 'preferences' && (
                                <div>
                                    <h3
                                        className="text-xl font-bold mb-8"
                                        style={{ fontFamily: 'Bebas Neue', color: '#000131' }}
                                    >
                                        Préférences
                                    </h3>
                                    <div className="space-y-10">
                                        {/* Notifications */}
                                        <div>
                                            <h4
                                                className="font-semibold mb-6"
                                                style={{ fontFamily: 'Outfit', color: '#666', fontSize: '14px' }}
                                            >
                                                Notifications
                                            </h4>
                                            <div className="space-y-4">
                                                <label className="flex items-center gap-3 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        name="emailNotifications"
                                                        checked={preferences.emailNotifications}
                                                        onChange={handlePreferencesChange}
                                                        className="w-5 h-5 rounded accent-blue-600"
                                                    />
                                                    <span style={{ fontFamily: 'Outfit', color: '#000131', fontSize: '15px' }}>
                                                        Recevoir des emails de notification
                                                    </span>
                                                </label>
                                                <label className="flex items-center gap-3 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        name="newBoxNotifications"
                                                        checked={preferences.newBoxNotifications}
                                                        onChange={handlePreferencesChange}
                                                        className="w-5 h-5 rounded accent-blue-600"
                                                    />
                                                    <span style={{ fontFamily: 'Outfit', color: '#000131', fontSize: '15px' }}>
                                                        Notifications de nouveaux cartons
                                                    </span>
                                                </label>
                                                <label className="flex items-center gap-3 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        name="newsletter"
                                                        checked={preferences.newsletter}
                                                        onChange={handlePreferencesChange}
                                                        className="w-5 h-5 rounded accent-blue-600"
                                                    />
                                                    <span style={{ fontFamily: 'Outfit', color: '#000131', fontSize: '15px' }}>
                                                        Newsletter hebdomadaire
                                                    </span>
                                                </label>
                                            </div>
                                        </div>

                                        {/* Language */}
                                        <div>
                                            <h4
                                                className="font-semibold mb-6"
                                                style={{ fontFamily: 'Outfit', color: '#666', fontSize: '14px' }}
                                            >
                                                Langue
                                            </h4>
                                            <select
                                                name="language"
                                                value={preferences.language}
                                                onChange={handlePreferencesChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition bg-white"
                                                style={{ fontFamily: 'Outfit' }}
                                            >
                                                <option>Français</option>
                                                <option>English</option>
                                                <option>Español</option>
                                                <option>Deutsch</option>
                                            </select>
                                        </div>

                                        <div className="pt-4">
                                            <button
                                                className="px-8 py-3 text-white font-semibold rounded-lg transition hover:opacity-90"
                                                style={{ fontFamily: 'Outfit', backgroundColor: '#000131' }}
                                            >
                                                Enregistrer les préférences
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return null;
}