export default function Home() {
    return (
        <div className="bg-white">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&family=Bebas+Neue&display=swap');
            `}</style>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div>
                        <h1
                            className="text-5xl lg:text-6xl font-bold leading-tight mb-6"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            NE PERDEZ PLUS <br />
                            JAMAIS
                        </h1>

                        <p
                            className="text-5xl lg:text-6xl font-bold leading-tight mb-6"
                            style={{ fontFamily: 'Bebas Neue', color: '#FFC709', letterSpacing: '0.05em' }}
                        >
                            VOS CARTONS.
                        </p>

                        <p
                            className="text-lg mb-8 text-gray-700 leading-relaxed"
                            style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                        >
                            Le système de gestion d'inventaire hybride Web & Mobile qui révolutionne votre déménagement grâce aux QR Codes intelligents.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                className="px-8 py-3 text-white rounded font-semibold transition hover:opacity-90"
                                style={{
                                    fontFamily: 'Inter',
                                    backgroundColor: '#000131'
                                }}
                            >
                                Créer mon projet
                            </button>

                            <button
                                className="px-8 py-3 border-2 rounded font-semibold transition hover:bg-gray-50 flex items-center justify-center gap-2"
                                style={{
                                    fontFamily: 'Inter',
                                    borderColor: '#000131',
                                    color: '#000131'
                                }}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <polygon points="10 8 16 12 10 16 10 8"></polygon>
                                </svg>
                                Découvrir
                            </button>
                        </div>
                    </div>


                    {/* Right Image */}
                    <div className="flex justify-center lg:justify-end">
                        <img
                            src="../assets/jpg/img_hero.jpg"
                            alt="BOXIT - Gestion de cartons"
                            className="w-full max-w-lg rounded-lg shadow-lg"
                        />
                    </div>
                </div>
            </section>
            {/* Problem Section */}
            <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h2
                        className="text-4xl lg:text-5xl font-bold mb-6"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        LE PROBLÈME DÚ DÉMÉNAGEMENT
                    </h2>
                    <p
                        className="text-lg text-gray-700 max-w-2xl mx-auto"
                        style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                    >
                        "Où est le mixeur ?" "Ce carton est-il fragile ?" Les méthodes traditionnelles au feutre sont limitées et source de stress.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 - Perte d'information */}
                    <div className="bg-gray-50 rounded-2xl p-3 shadow-sm hover:shadow-md transition" style={{ padding: '12px' }}>
                        <div className="mb-6">
                            <div className="rounded-lg" style={{ width: '48px', height: '48px', backgroundColor: '#000131', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg width="24" height="24" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="32" cy="32" r="12" fill="none" stroke="white" strokeWidth="2"/>
                                    <path d="M25 25L39 39M39 25L25 39" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                                </svg>
                            </div>
                        </div>
                        <h3
                            className="text-2xl font-bold mb-4"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            PERTE D'INFORMATION
                        </h3>
                        <p
                            className="text-gray-700"
                            style={{ fontFamily: 'Outfit', fontWeight: 400, fontSize: '16px' }}
                        >
                            Impossible de savoir ce qu'il y a dans un carton une fois scotché et empilé au fond du camion.
                        </p>
                    </div>

                    {/* Card 2 - Listes manuelles */}
                    <div className="bg-gray-50 rounded-2xl p-3 shadow-sm hover:shadow-md transition" style={{ padding: '12px' }}>
                        <div className="mb-6">
                            <div className="rounded-lg" style={{ width: '48px', height: '48px', backgroundColor: '#000131', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg width="24" height="24" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="32" cy="32" r="14" fill="white"/>
                                    <circle cx="32" cy="32" r="8" fill="#000131"/>
                                </svg>
                            </div>
                        </div>
                        <h3
                            className="text-2xl font-bold mb-4"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            LISTES MANUELLES
                        </h3>
                        <p
                            className="text-gray-700"
                            style={{ fontFamily: 'Outfit', fontWeight: 400, fontSize: '16px' }}
                        >
                            Les listes papier se perdent, sont illisibles et ne permettent pas de recherche rapide.
                        </p>
                    </div>

                    {/* Card 3 - Zones blanches */}
                    <div className="bg-gray-50 rounded-2xl p-3 shadow-sm hover:shadow-md transition" style={{ padding: '12px' }}>
                        <div className="mb-6">
                            <div className="rounded-lg" style={{ width: '48px', height: '48px', backgroundColor: '#000131', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg width="24" height="24" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M32 18C25 18 20 23 20 30C20 38 32 50 32 50C32 50 44 38 44 30C44 23 39 18 32 18Z" fill="white"/>
                                    <circle cx="32" cy="30" r="5" fill="#000131"/>
                                </svg>
                            </div>
                        </div>
                        <h3
                            className="text-2xl font-bold mb-4"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            ZONES BLANCHES
                        </h3>
                        <p
                            className="text-gray-700"
                            style={{ fontFamily: 'Outfit', fontWeight: 400, fontSize: '16px' }}
                        >
                            Pas de réseau dans la cave ou le garage ? La plupart des apps cessent de fonctionner.
                        </p>
                    </div>
                </div>
            </section>
            {/* Solution Section */}
            <section className="py-20" style={{ backgroundColor: '#0A0E27' }}>
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Left Content */}
                        <div>
                            <h2
                                className="text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                                style={{ fontFamily: 'Bebas Neue', color: 'white', letterSpacing: '0.05em' }}
                            >
                                VOTRE INVENTAIRE <span style={{ color: '#FFC709' }}>DANS VOTRE POCHE</span>
                            </h2>

                            <p
                                className="text-lg mb-8"
                                style={{ fontFamily: 'Outfit', color: '#B8B8B8', fontWeight: 400 }}
                            >
                                Nous vous proposons une solution complète pour gérer votre déménagement de A à Z. Boxit combine une interface Web de gestion et une application mobile pour une efficacité maximale.
                            </p>

                            {/* Features List */}
                            <div className="space-y-4">
                                <div className="flex gap-4 items-start">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1 flex-shrink-0">
                                        <circle cx="12" cy="12" r="11" stroke="#FFC709" strokeWidth="2"/>
                                        <circle cx="12" cy="12" r="4" fill="#FFC709"/>
                                    </svg>
                                    <p style={{ fontFamily: 'Outfit', color: '#E8E8E8', fontWeight: 400 }}>
                                        Gérez tous vos projets et cartons depuis votre ordinateur.
                                    </p>
                                </div>

                                <div className="flex gap-4 items-start">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1 flex-shrink-0">
                                        <circle cx="12" cy="12" r="11" stroke="#FFC709" strokeWidth="2"/>
                                        <circle cx="12" cy="12" r="4" fill="#FFC709"/>
                                    </svg>
                                    <p style={{ fontFamily: 'Outfit', color: '#E8E8E8', fontWeight: 400 }}>
                                        Scannez vos cartons et ajoutez vos objets sur le terrain.
                                    </p>
                                </div>

                                <div className="flex gap-4 items-start">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1 flex-shrink-0">
                                        <circle cx="12" cy="12" r="11" stroke="#FFC709" strokeWidth="2"/>
                                        <circle cx="12" cy="12" r="4" fill="#FFC709"/>
                                    </svg>
                                    <p style={{ fontFamily: 'Outfit', color: '#E8E8E8', fontWeight: 400 }}>
                                        Visualisez l'avancement de chaque carton et objet instantanément.
                                    </p>
                                </div>

                                <div className="flex gap-4 items-start">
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
                            <div className="rounded-lg border border-gray-700 p-6 hover:border-yellow-400 transition" style={{ backgroundColor: 'rgba(255, 199, 9, 0.03)' }}>
                                <div className="mb-4">
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect x="4" y="4" width="24" height="24" rx="4" stroke="#FFC709" strokeWidth="2"/>
                                        <circle cx="16" cy="16" r="8" stroke="#FFC709" strokeWidth="2"/>
                                    </svg>
                                </div>
                                <h3
                                    className="font-bold mb-2"
                                    style={{ fontFamily: 'Bebas Neue', color: 'white', letterSpacing: '0.05em' }}
                                >
                                    QR CODES INTELLIGENTS
                                </h3>
                                <p
                                    className="text-sm"
                                    style={{ fontFamily: 'Outfit', color: '#B8B8B8', fontWeight: 400 }}
                                >
                                    Générez et imprimez des planches de codes uniques pour chaque carton.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="rounded-lg border border-gray-700 p-6 hover:border-yellow-400 transition" style={{ backgroundColor: 'rgba(255, 199, 9, 0.03)' }}>
                                <div className="mb-4">
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect x="8" y="4" width="16" height="24" rx="2" stroke="#FFC709" strokeWidth="2"/>
                                        <line x1="12" y1="8" x2="20" y2="8" stroke="#FFC709" strokeWidth="1.5"/>
                                    </svg>
                                </div>
                                <h3
                                    className="font-bold mb-2"
                                    style={{ fontFamily: 'Bebas Neue', color: 'white', letterSpacing: '0.05em' }}
                                >
                                    APP MOBILE TERRAIN
                                </h3>
                                <p
                                    className="text-sm"
                                    style={{ fontFamily: 'Outfit', color: '#B8B8B8', fontWeight: 400 }}
                                >
                                    Scannez, photographiez et dictez le contenu de vos cartons à la volée.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="rounded-lg border border-gray-700 p-6 hover:border-yellow-400 transition" style={{ backgroundColor: 'rgba(255, 199, 9, 0.03)' }}>
                                <div className="mb-4">
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect x="4" y="6" width="24" height="20" rx="2" stroke="#FFC709" strokeWidth="2"/>
                                        <line x1="8" y1="10" x2="24" y2="10" stroke="#FFC709" strokeWidth="1.5"/>
                                        <line x1="8" y1="14" x2="24" y2="14" stroke="#FFC709" strokeWidth="1.5"/>
                                        <line x1="8" y1="18" x2="16" y2="18" stroke="#FFC709" strokeWidth="1.5"/>
                                    </svg>
                                </div>
                                <h3
                                    className="font-bold mb-2"
                                    style={{ fontFamily: 'Bebas Neue', color: 'white', letterSpacing: '0.05em' }}
                                >
                                    WEB DASHBOARD
                                </h3>
                                <p
                                    className="text-sm"
                                    style={{ fontFamily: 'Outfit', color: '#B8B8B8', fontWeight: 400 }}
                                >
                                    Le QC pour organiser les pièces, suivre l'avancement et gérer l'équipe.
                                </p>
                            </div>

                            {/* Feature 4 */}
                            <div className="rounded-lg border border-gray-700 p-6 hover:border-yellow-400 transition" style={{ backgroundColor: 'rgba(255, 199, 9, 0.03)' }}>
                                <div className="mb-4">
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6 16L3 13M6 16L9 13M6 16V10M26 16L29 19M26 16L23 19M26 16V22" stroke="#FFC709" strokeWidth="2" strokeLinecap="round"/>
                                    </svg>
                                </div>
                                <h3
                                    className="font-bold mb-2"
                                    style={{ fontFamily: 'Bebas Neue', color: 'white', letterSpacing: '0.05em' }}
                                >
                                    OFFLINE FIRST
                                </h3>
                                <p
                                    className="text-sm"
                                    style={{ fontFamily: 'Outfit', color: '#B8B8B8', fontWeight: 400 }}
                                >
                                    Continuez à travailler sans connexion. Synchronisation automatique au retour du réseau.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* How it Works Section */}
            <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h2
                        className="text-4xl lg:text-5xl font-bold mb-6"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        COMMENT ÇA MARCHE ?
                    </h2>
                    <div className="flex justify-center">
                        <div style={{ width: '60px', height: '4px', backgroundColor: '#FFC709' }}></div>
                    </div>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Step 1 - IMPRIMEZ */}
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-8">
                            <div
                                className="w-20 h-20 rounded-full flex items-center justify-center"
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

                    {/* Step 2 - SCANNEZ & EMBALLEZ */}
                    <div className="flex flex-col items-center text-center">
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

                    {/* Step 3 - RETROUVEZ & CHERCHEZ */}
                    <div className="flex flex-col items-center text-center">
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
            {/* Team Section */}
            <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <p
                        className="text-sm mb-4"
                        style={{ fontFamily: 'Outfit', color: '#666', fontWeight: 400, letterSpacing: '0.1em', textTransform: 'uppercase' }}
                    >
                        ESCEN - Master Web & Technologies
                    </p>
                    <h2
                        className="text-4xl lg:text-5xl font-bold"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        L'ÉQUIPE PROJET BOXIT
                    </h2>
                </div>

                {/* Team Members Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-10">
                    {/* Team Member 1 */}
                    <div className="flex flex-col items-center">
                        <div
                            className="w-24 h-24 md:w-32 md:h-32 rounded-full mb-6"
                            style={{ backgroundColor: '#F0F0F0' }}
                        ></div>
                        <p
                            className="text-center font-bold text-sm md:text-base"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            SALWA BACHETTI
                        </p>
                    </div>

                    {/* Team Member 2 */}
                    <div className="flex flex-col items-center">
                        <div
                            className="w-24 h-24 md:w-32 md:h-32 rounded-full mb-6"
                            style={{ backgroundColor: '#F0F0F0' }}
                        ></div>
                        <p
                            className="text-center font-bold text-sm md:text-base"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            IMÈNE BENTIFRAOUINE
                        </p>
                    </div>

                    {/* Team Member 3 */}
                    <div className="flex flex-col items-center">
                        <div
                            className="w-24 h-24 md:w-32 md:h-32 rounded-full mb-6"
                            style={{ backgroundColor: '#F0F0F0' }}
                        ></div>
                        <p
                            className="text-center font-bold text-sm md:text-base"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            JÉRÉMY DUC
                        </p>
                    </div>

                    {/* Team Member 4 */}
                    <div className="flex flex-col items-center">
                        <div
                            className="w-24 h-24 md:w-32 md:h-32 rounded-full mb-6"
                            style={{ backgroundColor: '#F0F0F0' }}
                        ></div>
                        <p
                            className="text-center font-bold text-sm md:text-base"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            THÉO BORELLA
                        </p>
                    </div>

                    {/* Team Member 5 */}
                    <div className="flex flex-col items-center">
                        <div
                            className="w-24 h-24 md:w-32 md:h-32 rounded-full mb-6"
                            style={{ backgroundColor: '#F0F0F0' }}
                        ></div>
                        <p
                            className="text-center font-bold text-sm md:text-base"
                            style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                        >
                            PIERRE HOFFMANN
                        </p>
                    </div>
                </div>
            </section>
            {/* CTA Final Section */}
            <section style={{ backgroundColor: '#FFC709' }} className="py-20">
                <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
                    <h2
                        className="text-4xl lg:text-5xl font-bold mb-6"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        PRÊT À DÉMÉNAGER INTELLIGEMMENT ?
                    </h2>

                    <p
                        className="mb-8 text-sm md:text-base"
                        style={{ fontFamily: 'Outfit', color: '#000131', fontWeight: 400, lineHeight: 1.6 }}
                    >
                        "Où est le mixeur ?" "Ce carton est-il fragile ?" Les méthodes traditionnelles au feutre sont limitées et source de stress.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            className="px-8 py-3 text-white rounded font-semibold transition hover:opacity-90"
                            style={{
                                fontFamily: 'Outfit',
                                backgroundColor: '#000131'
                            }}
                        >
                            TÉLÉCHARGER L'APP
                        </button>

                        <button
                            className="px-8 py-3 border-2 rounded font-semibold transition hover:bg-white hover:bg-opacity-20"
                            style={{
                                fontFamily: 'Outfit',
                                borderColor: '#000131',
                                color: '#000131'
                            }}
                        >
                            ACCÉDER AU DASHBOARD
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}