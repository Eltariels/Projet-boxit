export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">●BOXIT</h3>
                        <p className="text-sm">Votre plateforme de solution innovante.</p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Produit</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition">Accueil</a></li>
                            <li><a href="#" className="hover:text-white transition">Concept</a></li>
                            <li><a href="#" className="hover:text-white transition">Tarifs</a></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Entreprise</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition">À propos</a></li>
                            <li><a href="#" className="hover:text-white transition">L'Équipe</a></li>
                            <li><a href="#" className="hover:text-white transition">Blog</a></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Légal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition">Conditions</a></li>
                            <li><a href="#" className="hover:text-white transition">Confidentialité</a></li>
                            <li><a href="#" className="hover:text-white transition">Contact</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm">&copy; 2024 BOXIT. Tous droits réservés.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <a href="#" className="text-gray-400 hover:text-white transition">Twitter</a>
                        <a href="#" className="text-gray-400 hover:text-white transition">LinkedIn</a>
                        <a href="#" className="text-gray-400 hover:text-white transition">GitHub</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}