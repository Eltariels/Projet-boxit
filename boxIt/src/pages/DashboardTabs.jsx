'use client';
import { useState, useEffect } from 'react';
import GenerateQR from './GenerateQR';
import { supabase } from '../../utils/supabase.ts';

/* ─── Helpers ─── */
const inputCls = "w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-yellow-400 transition bg-white";
const inputStyle = { fontFamily: 'Outfit', fontSize: '14px' };

const getInitials = (fullName) => {
    if (!fullName) return '?';
    return fullName.split(' ').filter(Boolean).map(w => w[0].toUpperCase()).slice(0, 2).join('');
};

function Field({ label, children }) {
    return (
        <div>
            <label className="block text-sm font-semibold mb-2" style={{ fontFamily: 'Outfit', color: '#000131' }}>{label}</label>
            {children}
        </div>
    );
}

function ModalShell({ onClose, children, width = 'max-w-md' }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center anim-fade-in" style={{ backgroundColor: 'rgba(0,0,0,0.45)' }} onClick={onClose}>
            <div className={`bg-white rounded-2xl shadow-2xl w-full ${width} mx-4 max-h-[90vh] overflow-y-auto anim-scale-in`} onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
}

function ModalHeader({ icon, iconBg = '#FFC709', iconColor = '#000131', title, onClose }) {
    return (
        <div className="flex items-center justify-between px-7 pt-7 pb-5 border-b border-gray-100">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: iconBg }}>
                    {icon}
                </div>
                <h2 className="text-xl font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>{title}</h2>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
        </div>
    );
}

const fictiveObjects = {
    'Chambre': ['Vêtements d\'hiver', 'Couvertures', 'Oreillers', 'Lampe de chevet', 'Livres', 'Albums photo'],
    'Cuisine': ['Assiettes', 'Verres', 'Casseroles', 'Robot ménager', 'Grille-pain', 'Épices', 'Couverts'],
    'Garage': ['Outils', 'Vélo', 'Cartons vides', 'Peintures', 'Escabeau', 'Câbles'],
    'Salon': ['Coussins', 'Télécommandes', 'Décoration', 'Cadres photos', 'Livres', 'Plantes'],
};

/* ═══════════════════════════════════════════════════════════
   COMPOSANT PRINCIPAL
═══════════════════════════════════════════════════════════ */
export default function DashboardTabs({ activeTab, setActiveTab }) {

    /* ── Profil Supabase ── */
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;
            const { data } = await supabase
                .from('profiles')
                .select('full_name, email')
                .eq('id', user.id)
                .single();
            if (data) {
                setProfile(data);
                // Pré-remplir le formulaire profil avec les vraies données
                const parts = (data.full_name || '').split(' ');
                setProfileData(prev => ({
                    ...prev,
                    firstName: parts[0] || '',
                    lastName: parts.slice(1).join(' ') || '',
                    email: data.email || '',
                }));
            }
        };
        fetchProfile();
    }, []);

    /* ── Profil form ── */
    const [profileData, setProfileData] = useState({ firstName: '', lastName: '', email: '', phone: '', address: '' });
    const [securityData, setSecurityData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [preferences, setPreferences] = useState({ emailNotifications: true, newBoxNotifications: true, newsletter: false, language: 'Français' });
    const [profileTab, setProfileTab] = useState('informations');

    /* ── Projets ── */
    const [searchProject, setSearchProject] = useState('');
    const [projects, setProjects] = useState([
        { id: 1, name: 'Maison Bretagne', code: 'QR-2667', description: 'Paris 15 ème → Rennes, Bretagne', startDate: '10/01/2026', endDate: '15/02/2026', cartons: 42, objects: 270, collaborators: 42, progress: 65, status: 'En cours' },
        { id: 2, name: 'Bureau Marseille', code: 'QR-2615', description: 'Marseille Centre → Aix-en-Provence', startDate: '01/02/2026', endDate: '28/02/2026', cartons: 30, objects: 180, collaborators: 2, progress: 100, status: 'Terminé' },
        { id: 3, name: 'Appartement Lyon', code: 'QR-2700', description: 'Lyon 3 ème → Lyon 6 ème', startDate: '01/12/2025', endDate: '20/12/2025', cartons: 30, objects: 0, collaborators: 2, progress: 0, status: 'Planifié' }
    ]);

    /* ── Cartons ── */
    const [searchCarton, setSearchCarton] = useState('');
    const [cartons, setCartons] = useState([
        { id: 'QR-2667', code: 'QR-2667', location: 'Chambre', status: 'En cours', items: 8 },
        { id: 'QR-2668', code: 'QR-2668', location: 'Cuisine', status: 'Scellé', items: 30 },
        { id: 'QR-2615', code: 'QR-2615', location: 'Garage', status: 'Vide', items: 12 },
        { id: 'QR-2670', code: 'QR-2670', location: 'Salon', status: 'En cours', items: 8 },
        { id: 'QR-2671', code: 'QR-2671', location: 'Cuisine', status: 'Scellé', items: 30 },
        { id: 'QR-2620', code: 'QR-2620', location: 'Garage', status: 'Vide', items: 12 }
    ]);
    const [activeFilters, setActiveFilters] = useState({ statuts: [], location: '' });

    /* ════ ÉTATS MODALES ════ */
    const [showCartonModal, setShowCartonModal] = useState(false);
    const [cartonForm, setCartonForm] = useState({ location: '', status: 'En cours', items: '' });
    const [showProjetModal, setShowProjetModal] = useState(false);
    const [projetForm, setProjetForm] = useState({ name: '', description: '', startDate: '', endDate: '', status: 'Planifié' });
    const [showInviterModal, setShowInviterModal] = useState(false);
    const [inviteForm, setInviteForm] = useState({ email: '', role: 'Collaborateur', message: '' });
    const [inviteSent, setInviteSent] = useState(false);
    const [showFiltrerModal, setShowFiltrerModal] = useState(false);
    const [filterDraft, setFilterDraft] = useState({ statuts: [], location: '' });
    const [voirCarton, setVoirCarton] = useState(null);
    const [modifCarton, setModifCarton] = useState(null);
    const [editCartonForm, setEditCartonForm] = useState({ location: '', status: '', items: '' });
    const [ouvrirProjet, setOuvrirProjet] = useState(null);
    const [showPhotoModal, setShowPhotoModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState('');

    /* ════ HANDLERS ════ */
    const submitCarton = () => {
        if (!cartonForm.location.trim()) return;
        const code = `QR-${2600 + cartons.length}`;
        setCartons(prev => [{ id: Date.now().toString(), code, location: cartonForm.location, status: cartonForm.status, items: parseInt(cartonForm.items) || 0 }, ...prev]);
        setCartonForm({ location: '', status: 'En cours', items: '' });
        setShowCartonModal(false);
    };

    const submitProjet = () => {
        if (!projetForm.name.trim()) return;
        const code = `QR-${2600 + projects.length}`;
        setProjects(prev => [{ id: Date.now(), name: projetForm.name, code, description: projetForm.description, startDate: projetForm.startDate, endDate: projetForm.endDate, cartons: 0, objects: 0, collaborators: 1, progress: 0, status: projetForm.status }, ...prev]);
        setProjetForm({ name: '', description: '', startDate: '', endDate: '', status: 'Planifié' });
        setShowProjetModal(false);
    };

    const sendInvite = () => {
        if (!inviteForm.email.trim()) return;
        setInviteSent(true);
        setTimeout(() => { setInviteSent(false); setShowInviterModal(false); setInviteForm({ email: '', role: 'Collaborateur', message: '' }); }, 2000);
    };

    const applyFilters = () => { setActiveFilters(filterDraft); setShowFiltrerModal(false); };
    const resetFilters = () => { setFilterDraft({ statuts: [], location: '' }); setActiveFilters({ statuts: [], location: '' }); setShowFiltrerModal(false); };

    const openModifCarton = (c) => { setModifCarton(c); setEditCartonForm({ location: c.location, status: c.status, items: c.items }); };
    const saveModifCarton = () => {
        setCartons(prev => prev.map(c => c.id === modifCarton.id ? { ...c, location: editCartonForm.location, status: editCartonForm.status, items: parseInt(editCartonForm.items) || 0 } : c));
        setModifCarton(null);
    };

    const filteredCartons = cartons.filter(c => {
        const matchSearch = c.code.toLowerCase().includes(searchCarton.toLowerCase()) || c.location.toLowerCase().includes(searchCarton.toLowerCase());
        const matchStatut = activeFilters.statuts.length === 0 || activeFilters.statuts.includes(c.status);
        const matchLocation = !activeFilters.location || c.location.toLowerCase().includes(activeFilters.location.toLowerCase());
        return matchSearch && matchStatut && matchLocation;
    });

    const handleProfileChange = (e) => setProfileData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    const handleSecurityChange = (e) => setSecurityData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    const handlePreferencesChange = (e) => { const { name, checked, value } = e.target; setPreferences(prev => ({ ...prev, [name]: name === 'language' ? value : checked })); };

    /* Nom affiché */
    const displayName = profile?.full_name || '…';
    const displayEmail = profile?.email || '…';
    const displayInitials = getInitials(profile?.full_name);

    /* ════════════════════════════════════════════════════════
       JSX
    ════════════════════════════════════════════════════════ */
    return (
        <>
            {/* ─────────────── TABLEAU DE BORD ─────────────── */}
            {activeTab === 'tableau-de-bord' && (
                <div key="tableau-de-bord" className="max-w-7xl anim-fade-in-up anim-d0">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>TABLEAU DE BORD</h1>
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div>
                                <p className="text-xl font-semibold mb-1" style={{ fontFamily: 'Outfit', color: '#000131' }}>
                                    Bonjour, {displayName} !
                                </p>
                                <p className="text-gray-600 text-sm" style={{ fontFamily: 'Outfit', fontWeight: 400 }}>Voici l'avancement de vos projets</p>
                            </div>
                            <div className="flex gap-3 mt-4 md:mt-0">
                                <button
                                    onClick={() => setActiveTab('generer-qr')}
                                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg transition hover:bg-gray-50"
                                    style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131' }}
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/>
                                        <rect x="5" y="5" width="2" height="2" fill="currentColor" stroke="none"/><rect x="17" y="5" width="2" height="2" fill="currentColor" stroke="none"/><rect x="5" y="17" width="2" height="2" fill="currentColor" stroke="none"/>
                                        <line x1="15" y1="15" x2="15" y2="21"/><line x1="21" y1="15" x2="21" y2="21"/><line x1="15" y1="18" x2="21" y2="18"/>
                                    </svg>
                                    Imprimer QR Codes
                                </button>
                                <button onClick={() => setShowInviterModal(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg transition hover:opacity-90" style={{ fontFamily: 'Outfit', fontSize: '14px', backgroundColor: '#000131', color: 'white' }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                                    Inviter
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="mb-8 flex gap-4">
                        <input type="text" placeholder="Rechercher un objet ou un carton..." className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-400 transition" style={{ fontFamily: 'Outfit' }} />
                        <button onClick={() => setShowCartonModal(true)} className="px-6 py-2 rounded-lg font-semibold transition hover:opacity-90" style={{ fontFamily: 'Outfit', backgroundColor: '#FFC709', color: '#000131' }}>
                            + Nouveau carton
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
                        {[['Total cartons', '42'], ['Objets inventoriés', '270'], ['Progression', '65%'], ['Jours restants', '12'], ['Collaborateurs', '14']].map(([label, val], i) => (
                            <div key={label} className={`bg-white rounded-lg p-6 shadow-sm card-lift anim-fade-in-up anim-d${i + 1}`}>
                                <p className="text-gray-600 text-sm mb-2" style={{ fontFamily: 'Outfit', fontWeight: 400 }}>{label}</p>
                                <p className="text-3xl font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>{val}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-white rounded-lg p-6 shadow-sm anim-fade-in-up anim-d2">
                            <h2 className="text-lg font-bold mb-6" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>CARTONS PAR PIÈCES</h2>
                            <div className="space-y-5">
                                {[['Salon', '70', '70%', '#FFC709'], ['Cuisine', '60', '60%', '#4F46E5'], ['Garage', '20', '20%', '#10B981'], ['Chambre', '55', '55%', '#8B5CF6']].map(([room, count, w, color]) => (
                                    <div key={room}>
                                        <div className="flex justify-between mb-1.5">
                                            <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131', fontWeight: 500 }}>{room}</span>
                                            <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131', fontWeight: 600 }}>{count} cartons</span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                                            <div className="h-2 rounded-full anim-progress" style={{ width: w, backgroundColor: color }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white rounded-lg p-6 shadow-sm anim-fade-in-up anim-d3">
                            <h2 className="text-lg font-bold mb-6" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>ACTIVITÉ RÉCENTE</h2>
                            <div className="space-y-4">
                                {[{ id: 'QR-2605', time: 'Il y a 2 min' }, { id: 'QR-2615', time: 'Il y a 5 min' }, { id: 'QR-2675', time: 'Il y a 5 min' }, { id: 'QR-2665', time: 'Il y a 15 min' }, { id: 'QR-2695', time: 'Il y a 15 min' }].map((item, i) => (
                                    <div key={i} className={`flex items-center justify-between pb-4 border-b border-gray-100 last:border-0 anim-fade-in-up anim-d${i}`}>
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full anim-pulse-dot" style={{ backgroundColor: ['#FFC709', '#4F46E5', '#10B981', '#F59E0B', '#8B5CF6'][i], animationDelay: `${i * 0.4}s` }}></div>
                                            <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131' }}>Carton {item.id}</span>
                                        </div>
                                        <span style={{ fontFamily: 'Outfit', fontSize: '13px', color: '#999' }}>{item.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ─────────────── MES CARTONS ─────────────── */}
            {activeTab === 'mes-cartons' && (() => {
                const total = cartons.length;
                const scelles = cartons.filter(c => c.status === 'Scellé').length;
                const enCours = cartons.filter(c => c.status === 'En cours').length;
                const vides = cartons.filter(c => c.status === 'Vide').length;
                const hasFilters = activeFilters.statuts.length > 0 || activeFilters.location;
                return (
                    <div key="mes-cartons" className="max-w-7xl anim-fade-in-up anim-d0">
                        <div className="mb-8 flex items-start justify-between flex-wrap gap-4">
                            <div>
                                <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>MES CARTONS</h1>
                                <p className="text-gray-600" style={{ fontFamily: 'Outfit', fontWeight: 400 }}>Gérez tous vos cartons de déménagement</p>
                            </div>
                            <div className="flex items-center gap-3 flex-wrap">
                                <input type="text" placeholder="Rechercher un carton..." value={searchCarton} onChange={(e) => setSearchCarton(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg w-64 focus:outline-none focus:border-yellow-400" style={{ fontFamily: 'Outfit' }} />
                                <button
                                    onClick={() => { setFilterDraft(activeFilters); setShowFiltrerModal(true); }}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg border transition hover:bg-gray-50"
                                    style={{ fontFamily: 'Outfit', borderColor: hasFilters ? '#FFC709' : '#D1D5DB', color: '#000131', backgroundColor: hasFilters ? 'rgba(255,199,9,0.08)' : 'white' }}
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>
                                    Filtrer {hasFilters && <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#FFC709' }}></span>}
                                </button>
                                <button onClick={() => setShowCartonModal(true)} className="px-4 py-2 rounded-lg font-semibold transition hover:opacity-90" style={{ fontFamily: 'Outfit', backgroundColor: '#FFC709', color: '#000131' }}>
                                    + Nouveau carton
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                            {[['Total', `${total}`], ['Scellés', `${scelles}`], ['En cours', `${enCours}`], ['Vides', `${vides}`]].map(([label, val], i) => (
                                <div key={label} className={`bg-white rounded-lg p-6 shadow-sm card-lift anim-fade-in-up anim-d${i + 1}`}>
                                    <p className="text-gray-600 text-sm" style={{ fontFamily: 'Outfit' }}>{label}</p>
                                    <p className="text-2xl font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>{val} cartons</p>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {filteredCartons.map((c, idx) => {
                                const statusColors = { 'Scellé': '#ECFDF5', 'En cours': '#EEF2FF', 'Vide': '#F3F4F6' };
                                return (
                                    <div key={c.id} className={`bg-white rounded-xl p-6 shadow-sm border border-gray-50 card-lift anim-fade-in-up anim-d${Math.min(idx, 6)}`}>
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-11 h-11 rounded-lg flex items-center justify-center" style={{ backgroundColor: statusColors[c.status] }}>
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A0E27" strokeWidth="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold" style={{ fontFamily: 'Bebas Neue', color: '#000131', fontSize: '16px' }}>{c.code}</h4>
                                                    <p className="text-sm text-gray-500" style={{ fontFamily: 'Outfit' }}>{c.location}</p>
                                                </div>
                                            </div>
                                            <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ backgroundColor: statusColors[c.status], color: '#0A0E27' }}>{c.status}</span>
                                        </div>
                                        <p className="text-sm text-gray-500 mb-5" style={{ fontFamily: 'Outfit' }}>{c.items} objet{c.items > 1 ? 's' : ''} inventorié{c.items > 1 ? 's' : ''}</p>
                                        <div className="flex gap-2">
                                            <button onClick={() => setVoirCarton(c)} className="flex-1 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition text-sm font-semibold" style={{ fontFamily: 'Outfit', color: '#000131' }}>Voir</button>
                                            <button onClick={() => openModifCarton(c)} className="flex-1 px-3 py-2 rounded-lg hover:opacity-90 transition text-sm font-semibold" style={{ fontFamily: 'Outfit', backgroundColor: '#0A0E27', color: 'white' }}>Modifier</button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })()}

            {/* ─────────────── PROJETS ─────────────── */}
            {activeTab === 'projets' && (() => {
                const totalProjects = projects.length;
                const enCours = projects.filter(p => p.status === 'En cours').length;
                const termines = projects.filter(p => p.status === 'Terminé').length;
                const planifies = projects.filter(p => p.status === 'Planifié').length;
                return (
                    <div key="projets" className="max-w-7xl anim-fade-in-up anim-d0">
                        <div className="mb-8 flex items-start justify-between">
                            <div>
                                <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>PROJETS</h1>
                                <p className="text-gray-600" style={{ fontFamily: 'Outfit', fontWeight: 400 }}>Créez et gérez vos projets de déménagement</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <input type="text" placeholder="Rechercher un projet..." value={searchProject} onChange={(e) => setSearchProject(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg w-64 focus:outline-none focus:border-yellow-400" style={{ fontFamily: 'Outfit' }} />
                                <button onClick={() => setShowProjetModal(true)} className="px-4 py-2 rounded-lg font-semibold transition hover:opacity-90" style={{ fontFamily: 'Outfit', backgroundColor: '#FFC709', color: '#000131' }}>
                                    + Nouveau projet
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                            {[['Total projets', totalProjects], ['En cours', enCours], ['Terminés', termines], ['Planifiés', planifies]].map(([label, val], i) => (
                                <div key={label} className={`bg-white rounded-lg p-6 shadow-sm card-lift anim-fade-in-up anim-d${i + 1}`}>
                                    <p className="text-gray-600 text-sm" style={{ fontFamily: 'Outfit' }}>{label}</p>
                                    <p className="text-2xl font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>{val} projet{val > 1 ? 's' : ''}</p>
                                </div>
                            ))}
                        </div>

                        {projects.length === 0 ? (
                            <div className="bg-white rounded-xl p-12 shadow-sm text-center">
                                <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>Aucun projet créé</h3>
                                <p className="text-gray-500 mb-6" style={{ fontFamily: 'Outfit' }}>Créez votre premier projet pour commencer.</p>
                                <button onClick={() => setShowProjetModal(true)} className="px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition" style={{ fontFamily: 'Outfit', backgroundColor: '#FFC709', color: '#000131' }}>+ Nouveau projet</button>
                            </div>
                        ) : (
                            <div className="space-y-5">
                                {projects.filter(p => p.name.toLowerCase().includes(searchProject.toLowerCase()) || p.description.toLowerCase().includes(searchProject.toLowerCase())).map((p) => {
                                    const statusBg = p.status === 'Terminé' ? '#ECFDF5' : p.status === 'En cours' ? '#EEF2FF' : '#FFF7ED';
                                    const statusColor = p.status === 'Terminé' ? '#059669' : '#0A0E27';
                                    return (
                                        <div key={p.id} className={`bg-white rounded-xl p-6 shadow-sm card-lift anim-fade-in-up anim-d${Math.min(projects.indexOf(p), 6)}`}>
                                            <div className="flex items-start justify-between mb-4">
                                                <div>
                                                    <div className="flex items-center gap-3 mb-1">
                                                        <h4 className="text-xl font-semibold" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>{p.name}</h4>
                                                        <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ backgroundColor: statusBg, color: statusColor }}>{p.status}</span>
                                                    </div>
                                                    <p className="text-sm text-gray-500" style={{ fontFamily: 'Outfit' }}>{[p.startDate, p.endDate].filter(Boolean).join(' — ')}{p.description ? ` • ${p.description}` : ''}</p>
                                                </div>
                                                <button onClick={() => setOuvrirProjet(p)} className="px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition text-sm font-semibold" style={{ fontFamily: 'Outfit', color: '#000131' }}>Ouvrir</button>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 text-sm mb-4" style={{ fontFamily: 'Outfit' }}>
                                                {[['Cartons', p.cartons], ['Objets', p.objects], ['Collaborateurs', p.collaborators], ['Progression', `${p.progress}%`]].map(([label, val]) => (
                                                    <div key={label}><div className="text-xs text-gray-400 mb-0.5">{label}</div><div className="font-semibold text-gray-900">{val}</div></div>
                                                ))}
                                            </div>
                                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div className="h-2 rounded-full anim-progress" style={{ width: `${p.progress}%`, backgroundColor: '#FFC709' }}></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                );
            })()}

            {/* ─────────────── GÉNÉRER QR ─────────────── */}
            {activeTab === 'generer-qr' && <GenerateQR />}

            {/* ─────────────── MON PROFIL ─────────────── */}
            {activeTab === 'profil' && (
                <div key="profil" className="max-w-5xl anim-fade-in-up anim-d0">
                    <div className="mb-10">
                        <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>MON PROFIL</h1>
                        <p className="text-gray-600" style={{ fontFamily: 'Outfit', fontWeight: 400 }}>Gérez vos informations personnelles et paramètres</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="bg-white rounded-xl p-8 text-center shadow-sm">
                            <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#FFC709', fontSize: '32px', fontWeight: 'bold', color: '#000131' }}>
                                {displayInitials}
                            </div>
                            <h2 className="text-xl font-bold mb-1" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>{displayName}</h2>
                            <p className="text-gray-500 text-sm mb-6" style={{ fontFamily: 'Outfit' }}>{displayEmail}</p>
                            <button onClick={() => setShowPhotoModal(true)} className="w-full py-2.5 rounded-lg font-semibold transition hover:opacity-90" style={{ fontFamily: 'Outfit', backgroundColor: '#FFC709', color: '#000131' }}>Changer la photo</button>
                            <div className="mt-8 pt-6 border-t border-gray-100 text-left">
                                <h3 className="font-bold mb-4" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>Statistiques</h3>
                                <div className="space-y-3">
                                    {[['Projets créés', '3'], ['Cartons gérés', '45'], ['Collaborations', '2']].map(([label, val]) => (
                                        <div key={label} className="flex justify-between" style={{ fontFamily: 'Outfit', fontSize: '14px' }}>
                                            <span className="text-gray-500">{label}</span><span className="font-bold">{val}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-2">
                            <div className="flex gap-2 mb-8 bg-gray-100 p-1 rounded-full">
                                {[['informations', 'Informations'], ['securite', 'Sécurité'], ['preferences', 'Préférences']].map(([tab, label]) => (
                                    <button key={tab} onClick={() => setProfileTab(tab)} className="flex-1 py-2.5 px-4 rounded-full font-semibold transition" style={{ fontFamily: 'Outfit', color: profileTab === tab ? '#000131' : '#666', backgroundColor: profileTab === tab ? 'white' : 'transparent' }}>{label}</button>
                                ))}
                            </div>

                            {profileTab === 'informations' && (
                                <div className="space-y-5">
                                    <h3 className="text-xl font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>Informations personnelles</h3>
                                    <div className="grid grid-cols-2 gap-5">
                                        <Field label="Prénom"><input type="text" name="firstName" value={profileData.firstName} onChange={handleProfileChange} className={inputCls} style={inputStyle} /></Field>
                                        <Field label="Nom"><input type="text" name="lastName" value={profileData.lastName} onChange={handleProfileChange} className={inputCls} style={inputStyle} /></Field>
                                    </div>
                                    <div className="grid grid-cols-2 gap-5">
                                        <Field label="Email"><input type="email" name="email" value={profileData.email} onChange={handleProfileChange} className={inputCls} style={inputStyle} /></Field>
                                        <Field label="Téléphone"><input type="tel" name="phone" value={profileData.phone} onChange={handleProfileChange} className={inputCls} style={inputStyle} /></Field>
                                    </div>
                                    <Field label="Adresse"><input type="text" name="address" value={profileData.address} onChange={handleProfileChange} className={inputCls} style={inputStyle} /></Field>
                                    <button className="px-8 py-3 text-white font-semibold rounded-lg transition hover:opacity-90" style={{ fontFamily: 'Outfit', backgroundColor: '#000131' }}>Enregistrer les modifications</button>
                                </div>
                            )}

                            {profileTab === 'securite' && (
                                <div className="space-y-5">
                                    <h3 className="text-xl font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>Sécurité</h3>
                                    <Field label="Mot de passe actuel"><input type="password" name="currentPassword" value={securityData.currentPassword} onChange={handleSecurityChange} placeholder="••••••••" className={inputCls} style={inputStyle} /></Field>
                                    <Field label="Nouveau mot de passe"><input type="password" name="newPassword" value={securityData.newPassword} onChange={handleSecurityChange} placeholder="••••••••" className={inputCls} style={inputStyle} /></Field>
                                    <Field label="Confirmer le mot de passe"><input type="password" name="confirmPassword" value={securityData.confirmPassword} onChange={handleSecurityChange} placeholder="••••••••" className={inputCls} style={inputStyle} /></Field>
                                    <button className="px-8 py-3 text-white font-semibold rounded-lg transition hover:opacity-90" style={{ fontFamily: 'Outfit', backgroundColor: '#000131' }}>Modifier le mot de passe</button>
                                    <div className="pt-6 border-t border-gray-200">
                                        <p className="text-sm text-gray-500 mb-4" style={{ fontFamily: 'Outfit' }}>La suppression de votre compte est irréversible. Toutes vos données seront perdues définitivement.</p>
                                        <button onClick={() => setShowDeleteModal(true)} className="px-8 py-3 text-white font-semibold rounded-lg transition hover:opacity-90" style={{ fontFamily: 'Outfit', backgroundColor: '#DC2626' }}>Supprimer mon compte</button>
                                    </div>
                                </div>
                            )}

                            {profileTab === 'preferences' && (
                                <div className="space-y-8">
                                    <h3 className="text-xl font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131' }}>Préférences</h3>
                                    <div>
                                        <h4 className="font-semibold mb-4 text-sm text-gray-500" style={{ fontFamily: 'Outfit' }}>NOTIFICATIONS</h4>
                                        <div className="space-y-3">
                                            {[['emailNotifications', 'Recevoir des emails de notification'], ['newBoxNotifications', 'Notifications de nouveaux cartons'], ['newsletter', 'Newsletter hebdomadaire']].map(([name, label]) => (
                                                <label key={name} className="flex items-center gap-3 cursor-pointer">
                                                    <input type="checkbox" name={name} checked={preferences[name]} onChange={handlePreferencesChange} className="w-4 h-4 rounded accent-yellow-400" />
                                                    <span style={{ fontFamily: 'Outfit', color: '#000131', fontSize: '15px' }}>{label}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-4 text-sm text-gray-500" style={{ fontFamily: 'Outfit' }}>LANGUE</h4>
                                        <select name="language" value={preferences.language} onChange={handlePreferencesChange} className={inputCls} style={inputStyle}>
                                            {['Français', 'English', 'Español', 'Deutsch'].map(l => <option key={l}>{l}</option>)}
                                        </select>
                                    </div>
                                    <button className="px-8 py-3 text-white font-semibold rounded-lg transition hover:opacity-90" style={{ fontFamily: 'Outfit', backgroundColor: '#000131' }}>Enregistrer les préférences</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* ════════════════════════════════════════════════
                ██  MODALES  ██
            ════════════════════════════════════════════════ */}

            {/* ── Nouveau carton ── */}
            {showCartonModal && (
                <ModalShell onClose={() => setShowCartonModal(false)}>
                    <ModalHeader title="NOUVEAU CARTON" onClose={() => setShowCartonModal(false)}
                                 icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000131" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>}
                    />
                    <div className="px-7 py-6 space-y-4">
                        <Field label="Localisation *"><input autoFocus type="text" placeholder="ex: Chambre, Salon, Cuisine..." value={cartonForm.location} onChange={(e) => setCartonForm(f => ({ ...f, location: e.target.value }))} className={inputCls} style={inputStyle} /></Field>
                        <Field label="Statut"><select value={cartonForm.status} onChange={(e) => setCartonForm(f => ({ ...f, status: e.target.value }))} className={inputCls} style={inputStyle}><option>En cours</option><option>Scellé</option><option>Vide</option></select></Field>
                        <Field label="Nombre d'objets"><input type="number" min="0" placeholder="0" value={cartonForm.items} onChange={(e) => setCartonForm(f => ({ ...f, items: e.target.value }))} className={inputCls} style={inputStyle} /></Field>
                        <div><label className="block text-sm font-semibold mb-2" style={{ fontFamily: 'Outfit', color: '#000131' }}>Code QR (auto-généré)</label><div className="w-full px-4 py-2.5 border border-gray-100 rounded-lg bg-gray-50 text-gray-400" style={{ fontFamily: 'Outfit', fontSize: '14px' }}>QR-{2600 + cartons.length}</div></div>
                    </div>
                    <div className="flex gap-3 px-7 pb-7">
                        <button onClick={() => setShowCartonModal(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition" style={{ fontFamily: 'Outfit', color: '#000131' }}>Annuler</button>
                        <button onClick={submitCarton} disabled={!cartonForm.location.trim()} className="flex-1 py-2.5 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-40" style={{ fontFamily: 'Outfit', backgroundColor: '#FFC709', color: '#000131' }}>+ Créer le carton</button>
                    </div>
                </ModalShell>
            )}

            {/* ── Nouveau projet ── */}
            {showProjetModal && (
                <ModalShell onClose={() => setShowProjetModal(false)} width="max-w-lg">
                    <ModalHeader title="NOUVEAU PROJET" iconBg="#000131"
                                 onClose={() => setShowProjetModal(false)}
                                 icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>}
                    />
                    <div className="px-7 py-6 space-y-4">
                        <Field label="Nom du projet *"><input autoFocus type="text" placeholder="ex: Maison Bretagne" value={projetForm.name} onChange={(e) => setProjetForm(f => ({ ...f, name: e.target.value }))} className={inputCls} style={inputStyle} /></Field>
                        <Field label="Description / Trajet"><input type="text" placeholder="ex: Paris 15ème → Rennes, Bretagne" value={projetForm.description} onChange={(e) => setProjetForm(f => ({ ...f, description: e.target.value }))} className={inputCls} style={inputStyle} /></Field>
                        <div className="grid grid-cols-2 gap-4">
                            <Field label="Date de début"><input type="date" value={projetForm.startDate} onChange={(e) => setProjetForm(f => ({ ...f, startDate: e.target.value }))} className={inputCls} style={inputStyle} /></Field>
                            <Field label="Date de fin"><input type="date" value={projetForm.endDate} onChange={(e) => setProjetForm(f => ({ ...f, endDate: e.target.value }))} className={inputCls} style={inputStyle} /></Field>
                        </div>
                        <Field label="Statut initial"><select value={projetForm.status} onChange={(e) => setProjetForm(f => ({ ...f, status: e.target.value }))} className={inputCls} style={inputStyle}><option>Planifié</option><option>En cours</option></select></Field>
                        <div><label className="block text-sm font-semibold mb-2" style={{ fontFamily: 'Outfit', color: '#000131' }}>Code projet (auto-généré)</label><div className="w-full px-4 py-2.5 border border-gray-100 rounded-lg bg-gray-50 text-gray-400" style={{ fontFamily: 'Outfit', fontSize: '14px' }}>QR-{2600 + projects.length}</div></div>
                    </div>
                    <div className="flex gap-3 px-7 pb-7">
                        <button onClick={() => setShowProjetModal(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition" style={{ fontFamily: 'Outfit', color: '#000131' }}>Annuler</button>
                        <button onClick={submitProjet} disabled={!projetForm.name.trim()} className="flex-1 py-2.5 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-40" style={{ fontFamily: 'Outfit', backgroundColor: '#000131', color: 'white' }}>+ Créer le projet</button>
                    </div>
                </ModalShell>
            )}

            {/* ── Inviter ── */}
            {showInviterModal && (
                <ModalShell onClose={() => setShowInviterModal(false)}>
                    <ModalHeader title="INVITER UN COLLABORATEUR" iconBg="#000131"
                                 onClose={() => setShowInviterModal(false)}
                                 icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/></svg>}
                    />
                    {inviteSent ? (
                        <div className="px-7 py-12 text-center">
                            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#ECFDF5' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                            </div>
                            <p className="font-semibold text-lg" style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}>INVITATION ENVOYÉE !</p>
                            <p className="text-gray-500 text-sm mt-1" style={{ fontFamily: 'Outfit' }}>Un email a été envoyé à {inviteForm.email}</p>
                        </div>
                    ) : (
                        <>
                            <div className="px-7 py-6 space-y-4">
                                <Field label="Email du collaborateur *"><input autoFocus type="email" placeholder="prenom.nom@email.com" value={inviteForm.email} onChange={(e) => setInviteForm(f => ({ ...f, email: e.target.value }))} className={inputCls} style={inputStyle} /></Field>
                                <Field label="Rôle">
                                    <select value={inviteForm.role} onChange={(e) => setInviteForm(f => ({ ...f, role: e.target.value }))} className={inputCls} style={inputStyle}>
                                        <option>Collaborateur</option><option>Administrateur</option><option>Lecteur</option>
                                    </select>
                                </Field>
                                <Field label="Message (optionnel)">
                                    <textarea rows={3} placeholder="Rejoins notre projet de déménagement sur BOXIT..." value={inviteForm.message} onChange={(e) => setInviteForm(f => ({ ...f, message: e.target.value }))} className={`${inputCls} resize-none`} style={inputStyle} />
                                </Field>
                            </div>
                            <div className="flex gap-3 px-7 pb-7">
                                <button onClick={() => setShowInviterModal(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition" style={{ fontFamily: 'Outfit', color: '#000131' }}>Annuler</button>
                                <button onClick={sendInvite} disabled={!inviteForm.email.trim()} className="flex-1 py-2.5 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-40" style={{ fontFamily: 'Outfit', backgroundColor: '#000131', color: 'white' }}>Envoyer l'invitation</button>
                            </div>
                        </>
                    )}
                </ModalShell>
            )}

            {/* ── Filtrer cartons ── */}
            {showFiltrerModal && (
                <ModalShell onClose={() => setShowFiltrerModal(false)}>
                    <ModalHeader title="FILTRER LES CARTONS"
                                 onClose={() => setShowFiltrerModal(false)}
                                 icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000131" strokeWidth="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>}
                    />
                    <div className="px-7 py-6 space-y-6">
                        <div>
                            <label className="block text-sm font-semibold mb-3" style={{ fontFamily: 'Outfit', color: '#000131' }}>Statut</label>
                            <div className="flex flex-wrap gap-2">
                                {['En cours', 'Scellé', 'Vide'].map((s) => {
                                    const active = filterDraft.statuts.includes(s);
                                    return (
                                        <button key={s} onClick={() => setFilterDraft(f => ({ ...f, statuts: active ? f.statuts.filter(x => x !== s) : [...f.statuts, s] }))}
                                                className="px-4 py-2 rounded-full text-sm font-semibold border transition"
                                                style={{ fontFamily: 'Outfit', backgroundColor: active ? '#FFC709' : 'white', color: '#000131', borderColor: active ? '#FFC709' : '#E5E7EB' }}>
                                            {s}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <Field label="Localisation">
                            <input type="text" placeholder="ex: Chambre, Cuisine..." value={filterDraft.location} onChange={(e) => setFilterDraft(f => ({ ...f, location: e.target.value }))} className={inputCls} style={inputStyle} />
                        </Field>
                    </div>
                    <div className="flex gap-3 px-7 pb-7">
                        <button onClick={resetFilters} className="flex-1 py-2.5 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition" style={{ fontFamily: 'Outfit', color: '#000131' }}>Réinitialiser</button>
                        <button onClick={applyFilters} className="flex-1 py-2.5 rounded-xl font-semibold hover:opacity-90 transition" style={{ fontFamily: 'Outfit', backgroundColor: '#FFC709', color: '#000131' }}>Appliquer</button>
                    </div>
                </ModalShell>
            )}

            {/* ── Voir carton ── */}
            {voirCarton && (
                <ModalShell onClose={() => setVoirCarton(null)}>
                    <ModalHeader title={voirCarton.code} iconBg={voirCarton.status === 'Scellé' ? '#ECFDF5' : voirCarton.status === 'En cours' ? '#EEF2FF' : '#F3F4F6'}
                                 onClose={() => setVoirCarton(null)}
                                 icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A0E27" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>}
                    />
                    <div className="px-7 py-6">
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            {[['Localisation', voirCarton.location], ['Statut', voirCarton.status], ['Objets', voirCarton.items]].map(([label, val]) => (
                                <div key={label} className="bg-gray-50 rounded-xl p-4 text-center">
                                    <p className="text-xs text-gray-400 mb-1" style={{ fontFamily: 'Outfit' }}>{label}</p>
                                    <p className="font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131', fontSize: '18px' }}>{val}</p>
                                </div>
                            ))}
                        </div>
                        <h4 className="font-semibold mb-3 text-sm text-gray-500" style={{ fontFamily: 'Outfit' }}>CONTENU DU CARTON</h4>
                        <div className="space-y-2">
                            {(fictiveObjects[voirCarton.location] || ['Objet 1', 'Objet 2', 'Objet 3']).slice(0, voirCarton.items || 3).map((obj, i) => (
                                <div key={i} className="flex items-center gap-3 px-4 py-2.5 bg-gray-50 rounded-lg">
                                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#FFC709' }}></div>
                                    <span style={{ fontFamily: 'Outfit', fontSize: '14px', color: '#000131' }}>{obj}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex gap-3 px-7 pb-7">
                        <button onClick={() => setVoirCarton(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition" style={{ fontFamily: 'Outfit', color: '#000131' }}>Fermer</button>
                        <button onClick={() => { openModifCarton(voirCarton); setVoirCarton(null); }} className="flex-1 py-2.5 rounded-xl font-semibold hover:opacity-90 transition" style={{ fontFamily: 'Outfit', backgroundColor: '#0A0E27', color: 'white' }}>Modifier</button>
                    </div>
                </ModalShell>
            )}

            {/* ── Modifier carton ── */}
            {modifCarton && (
                <ModalShell onClose={() => setModifCarton(null)}>
                    <ModalHeader title={`MODIFIER ${modifCarton.code}`} iconBg="#0A0E27"
                                 onClose={() => setModifCarton(null)}
                                 icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>}
                    />
                    <div className="px-7 py-6 space-y-4">
                        <Field label="Localisation"><input type="text" value={editCartonForm.location} onChange={(e) => setEditCartonForm(f => ({ ...f, location: e.target.value }))} className={inputCls} style={inputStyle} /></Field>
                        <Field label="Statut"><select value={editCartonForm.status} onChange={(e) => setEditCartonForm(f => ({ ...f, status: e.target.value }))} className={inputCls} style={inputStyle}><option>En cours</option><option>Scellé</option><option>Vide</option></select></Field>
                        <Field label="Nombre d'objets"><input type="number" min="0" value={editCartonForm.items} onChange={(e) => setEditCartonForm(f => ({ ...f, items: e.target.value }))} className={inputCls} style={inputStyle} /></Field>
                    </div>
                    <div className="flex gap-3 px-7 pb-7">
                        <button onClick={() => setModifCarton(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition" style={{ fontFamily: 'Outfit', color: '#000131' }}>Annuler</button>
                        <button onClick={saveModifCarton} className="flex-1 py-2.5 rounded-xl font-semibold hover:opacity-90 transition" style={{ fontFamily: 'Outfit', backgroundColor: '#0A0E27', color: 'white' }}>Enregistrer</button>
                    </div>
                </ModalShell>
            )}

            {/* ── Ouvrir projet ── */}
            {ouvrirProjet && (
                <ModalShell onClose={() => setOuvrirProjet(null)} width="max-w-lg">
                    <ModalHeader title={ouvrirProjet.name} iconBg="#000131"
                                 onClose={() => setOuvrirProjet(null)}
                                 icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>}
                    />
                    <div className="px-7 py-6">
                        <div className="flex items-center gap-2 mb-5">
                            <span className="text-xs px-2.5 py-1 rounded-full font-semibold" style={{ backgroundColor: ouvrirProjet.status === 'Terminé' ? '#ECFDF5' : ouvrirProjet.status === 'En cours' ? '#EEF2FF' : '#FFF7ED', color: ouvrirProjet.status === 'Terminé' ? '#059669' : '#0A0E27' }}>{ouvrirProjet.status}</span>
                            {ouvrirProjet.description && <span className="text-sm text-gray-500" style={{ fontFamily: 'Outfit' }}>{ouvrirProjet.description}</span>}
                        </div>
                        {(ouvrirProjet.startDate || ouvrirProjet.endDate) && (
                            <div className="flex items-center gap-2 mb-6 text-sm text-gray-500" style={{ fontFamily: 'Outfit' }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                {[ouvrirProjet.startDate, ouvrirProjet.endDate].filter(Boolean).join(' → ')}
                            </div>
                        )}
                        <div className="grid grid-cols-4 gap-3 mb-6">
                            {[['Cartons', ouvrirProjet.cartons], ['Objets', ouvrirProjet.objects], ['Collaborateurs', ouvrirProjet.collaborators], ['Progression', `${ouvrirProjet.progress}%`]].map(([label, val]) => (
                                <div key={label} className="bg-gray-50 rounded-xl p-4 text-center">
                                    <p className="text-xs text-gray-400 mb-1" style={{ fontFamily: 'Outfit' }}>{label}</p>
                                    <p className="font-bold" style={{ fontFamily: 'Bebas Neue', color: '#000131', fontSize: '20px' }}>{val}</p>
                                </div>
                            ))}
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-2" style={{ fontFamily: 'Outfit', color: '#000131' }}>
                                <span>Progression globale</span><span className="font-semibold">{ouvrirProjet.progress}%</span>
                            </div>
                            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-3 rounded-full transition-all" style={{ width: `${ouvrirProjet.progress}%`, backgroundColor: '#FFC709' }}></div>
                            </div>
                        </div>
                    </div>
                    <div className="px-7 pb-7">
                        <button onClick={() => setOuvrirProjet(null)} className="w-full py-2.5 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition" style={{ fontFamily: 'Outfit', color: '#000131' }}>Fermer</button>
                    </div>
                </ModalShell>
            )}

            {/* ── Changer photo ── */}
            {showPhotoModal && (
                <ModalShell onClose={() => setShowPhotoModal(false)}>
                    <ModalHeader title="CHANGER LA PHOTO"
                                 onClose={() => setShowPhotoModal(false)}
                                 icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000131" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>}
                    />
                    <div className="px-7 py-6">
                        <label className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-yellow-400 hover:bg-yellow-50 transition group">
                            <input type="file" accept="image/*" className="hidden" />
                            <div className="w-14 h-14 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition" style={{ backgroundColor: 'rgba(255,199,9,0.1)' }}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                            </div>
                            <p className="font-semibold text-sm" style={{ fontFamily: 'Outfit', color: '#000131' }}>Glissez une image ou cliquez</p>
                            <p className="text-xs text-gray-400 mt-1" style={{ fontFamily: 'Outfit' }}>JPG, PNG, GIF — max 5 MB</p>
                        </label>
                    </div>
                    <div className="flex gap-3 px-7 pb-7">
                        <button onClick={() => setShowPhotoModal(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition" style={{ fontFamily: 'Outfit', color: '#000131' }}>Annuler</button>
                        <button onClick={() => setShowPhotoModal(false)} className="flex-1 py-2.5 rounded-xl font-semibold hover:opacity-90 transition" style={{ fontFamily: 'Outfit', backgroundColor: '#FFC709', color: '#000131' }}>Enregistrer la photo</button>
                    </div>
                </ModalShell>
            )}

            {/* ── Supprimer compte ── */}
            {showDeleteModal && (
                <ModalShell onClose={() => { setShowDeleteModal(false); setDeleteConfirm(''); }}>
                    <div className="px-7 pt-7 pb-5 border-b border-gray-100 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FEE2E2' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                            </div>
                            <h2 className="text-xl font-bold" style={{ fontFamily: 'Bebas Neue', color: '#DC2626', letterSpacing: '0.05em' }}>SUPPRIMER MON COMPTE</h2>
                        </div>
                        <button onClick={() => { setShowDeleteModal(false); setDeleteConfirm(''); }} className="text-gray-400 hover:text-gray-700 transition">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                        </button>
                    </div>
                    <div className="px-7 py-6 space-y-5">
                        <div className="p-4 rounded-xl" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA' }}>
                            <p className="text-sm font-semibold text-red-700 mb-1" style={{ fontFamily: 'Outfit' }}>⚠ Action irréversible</p>
                            <p className="text-sm text-red-600" style={{ fontFamily: 'Outfit' }}>Toutes vos données (projets, cartons, QR codes) seront définitivement supprimées.</p>
                        </div>
                        <Field label={<>Pour confirmer, tapez <span style={{ fontFamily: 'monospace', backgroundColor: '#F3F4F6', padding: '2px 6px', borderRadius: 4 }}>SUPPRIMER</span></>}>
                            <input type="text" placeholder="SUPPRIMER" value={deleteConfirm} onChange={(e) => setDeleteConfirm(e.target.value)} className={inputCls} style={{ ...inputStyle, borderColor: deleteConfirm === 'SUPPRIMER' ? '#DC2626' : undefined }} />
                        </Field>
                    </div>
                    <div className="flex gap-3 px-7 pb-7">
                        <button onClick={() => { setShowDeleteModal(false); setDeleteConfirm(''); }} className="flex-1 py-2.5 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition" style={{ fontFamily: 'Outfit', color: '#000131' }}>Annuler</button>
                        <button disabled={deleteConfirm !== 'SUPPRIMER'} className="flex-1 py-2.5 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-40" style={{ fontFamily: 'Outfit', backgroundColor: '#DC2626', color: 'white' }}>Supprimer définitivement</button>
                    </div>
                </ModalShell>
            )}
        </>
    );
}