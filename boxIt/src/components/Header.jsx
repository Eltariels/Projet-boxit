import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Accueil', href: '#accueil' },
        { name: 'Concept', href: '#concept' },
        { name: 'Comment ça marche ?', href: '#comment-ca-marche' },
        { name: "L'Équipe", href: '#equipe' },
    ];

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&display=swap');
        body, html { font-family: 'Outfit', sans-serif; }
        html { scroll-behavior: smooth; }
      `}</style>

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <svg width="123" height="51" viewBox="0 0 123 51" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 w-auto">
                            <path d="M13.3618 17.7708C13.1373 17.8877 12.2418 18.3413 11.3743 18.7785C10.5069 19.2158 9.39622 19.7769 8.90754 20.0248C8.41886 20.2726 7.59582 20.6888 7.07675 20.9484C6.56001 21.2102 6.14382 21.4324 6.15317 21.4417C6.17889 21.4627 13.0064 24.9162 13.626 25.2179L13.806 25.3067L14.0819 25.1711C14.4467 24.9911 21.218 21.5726 21.4378 21.4581C21.4939 21.4277 21.6249 21.4955 17.9399 19.639C16.3032 18.8113 14.7086 18.0069 14.3999 17.8479C14.0889 17.6889 13.82 17.558 13.8037 17.558C13.785 17.5603 13.5862 17.6539 13.3618 17.7708Z" fill="#000131"/>
                            <path d="M5.69263 25.9707V29.845L6.2608 30.1326C6.57178 30.2893 7.41586 30.7148 8.13602 31.0796C10.7969 32.424 13.3548 33.717 13.3922 33.7334C13.4016 33.7381 13.4063 31.9938 13.4039 29.8567L13.3969 25.973L12.0408 25.2879C10.7595 24.6426 9.52724 24.0206 6.86873 22.6762C6.23742 22.3559 5.71367 22.094 5.70666 22.094C5.69964 22.094 5.69263 23.8383 5.69263 25.9707Z" fill="#000131"/>
                            <path d="M21.2771 22.4051C20.6224 22.7394 17.8797 24.126 15.6187 25.2646L14.2158 25.9731L14.2088 29.8545C14.2064 31.9916 14.2111 33.7382 14.2228 33.7382C14.2322 33.7382 14.2602 33.7242 14.2859 33.7078C14.3117 33.6891 15.3217 33.177 16.5306 32.5691C17.7394 31.9612 18.7822 31.4351 18.8454 31.4C18.9108 31.3649 19.6287 31.0025 20.4424 30.5933L21.9201 29.8498V25.9708C21.9201 23.8384 21.9131 22.0941 21.9037 22.0941C21.892 22.0964 21.6114 22.2344 21.2771 22.4051Z" fill="#000131"/>
                            <path d="M0 37.1393V39.8605L2.63315 39.8479L5.26014 39.8289V39.196V38.5632L3.24837 38.5442L1.23044 38.5315V36.4748V34.418H0.615221H0V37.1393Z" fill="#000131"/>
                            <path d="M27.6077 37.1444V39.8656L24.9745 39.853L22.3475 39.834V39.2011V38.5683L24.3593 38.5493L26.3772 38.5366V36.4799V34.4231H26.9924H27.6077V37.1444Z" fill="#000131"/>
                            <path d="M0 14.1567V11.4355L2.63315 11.4481L5.26014 11.4671V12.1V12.7328L3.24837 12.7518L1.23044 12.7645V14.8212V16.878H0.615221H0V14.1567Z" fill="#000131"/>
                            <path d="M27.6077 14.1567V11.4355L24.9745 11.4481L22.3475 11.4671V12.1V12.7328L24.3593 12.7518L26.3772 12.7645V14.8212V16.878H26.9924H27.6077V14.1567Z" fill="#000131"/>
                            <path d="M35.409 11.6519H42.1316C44.4264 11.6519 46.1003 12.1919 47.1532 13.2718C48.2062 14.3247 48.7326 15.9581 48.7326 18.172V19.3059C48.7326 20.7638 48.4897 21.9517 48.0037 22.8697C47.5447 23.7876 46.8293 24.449 45.8573 24.854V24.935C48.0712 25.691 49.1781 27.6618 49.1781 30.8476V33.2775C49.1781 35.4643 48.5976 37.1382 47.4367 38.2991C46.3028 39.433 44.6289 40 42.4151 40H35.409V11.6519ZM41.6051 23.1936C42.4961 23.1936 43.1575 22.9642 43.5895 22.5052C44.0485 22.0462 44.2779 21.2768 44.2779 20.1968V18.6174C44.2779 17.5915 44.089 16.8491 43.711 16.3901C43.36 15.9311 42.793 15.7016 42.0101 15.7016H39.8637V23.1936H41.6051ZM42.4151 35.9503C43.198 35.9503 43.7785 35.7478 44.1565 35.3428C44.5344 34.9108 44.7234 34.1819 44.7234 33.156V30.6856C44.7234 29.3897 44.4939 28.4988 44.035 28.0128C43.603 27.4998 42.874 27.2434 41.8481 27.2434H39.8637V35.9503H42.4151ZM57.1681 40C56.2772 40 55.4537 39.784 54.6978 39.352C53.9688 38.9201 53.3883 38.3396 52.9564 37.6107C52.5244 36.8547 52.3084 36.0313 52.3084 35.1403V15.7016C52.3084 14.8107 52.5244 14.0008 52.9564 13.2718C53.3883 12.5159 53.9688 11.9219 54.6978 11.4899C55.4537 11.058 56.2772 10.842 57.1681 10.842H76.6068C77.4977 10.842 78.3077 11.058 79.0366 11.4899C79.7926 11.9219 80.3865 12.5159 80.8185 13.2718C81.2505 14.0008 81.4664 14.8107 81.4664 15.7016V35.1403C81.4664 36.0313 81.2505 36.8547 80.8185 37.6107C80.3865 38.3396 79.7926 38.9201 79.0366 39.352C78.3077 39.784 77.4977 40 76.6068 40H57.1681ZM57.1681 36.7197H76.6068C77.0387 36.7197 77.4032 36.5712 77.7002 36.2742C78.0242 35.9503 78.1862 35.5723 78.1862 35.1403V15.7016C78.1862 15.2697 78.0242 14.9052 77.7002 14.6082C77.4032 14.2842 77.0387 14.1222 76.6068 14.1222H57.1681C56.7361 14.1222 56.3581 14.2842 56.0342 14.6082C55.7372 14.9052 55.5887 15.2697 55.5887 15.7016V35.1403C55.5887 35.5723 55.7372 35.9503 56.0342 36.2742C56.3581 36.5712 56.7361 36.7197 57.1681 36.7197ZM89.247 25.502L84.3468 11.6519H89.0445L92.0413 20.8043H92.1223L95.2001 11.6519H99.4118L94.5116 25.502L99.6548 40H94.9571L91.7173 30.1187H91.6363L88.3155 40H84.1038L89.247 25.502ZM101.771 11.6519H106.225V40H101.771V11.6519ZM113.044 15.7016H108.387V11.6519H122.156V15.7016H117.499V40H113.044V15.7016Z" fill="#000131"/>
                        </svg>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-normal text-gray-900 hover:text-yellow-400 transition"
                                style={{ fontFamily: 'Outfit' }}
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    {/* Desktop Buttons */}
                    <div className="hidden md:flex items-center gap-3">
                        <Link to="/login">
                            <button
                                className="px-5 py-2 text-sm font-normal text-gray-900 border border-gray-900 rounded hover:bg-gray-50 transition"
                                style={{ fontFamily: 'Outfit' }}
                            >
                                Connexion
                            </button>
                        </Link>
                        <Link to="/register">
                            <button
                                className="px-5 py-2 text-sm font-normal text-white rounded transition"
                                style={{
                                    fontFamily: 'Outfit',
                                    backgroundColor: '#000131'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#1a003d'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = '#000131'}
                            >
                                S'inscrire
                            </button>
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 rounded hover:bg-gray-100"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="md:hidden pb-4">
                        <nav className="flex flex-col gap-3">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-sm font-normal text-gray-900 hover:text-yellow-400 transition"
                                    style={{ fontFamily: 'Outfit' }}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="flex gap-2 pt-4 border-t border-gray-200">
                                <Link to="/login" className="flex-1">
                                    <button
                                        className="w-full px-4 py-2 text-sm font-normal text-gray-900 border border-gray-900 rounded"
                                        style={{ fontFamily: 'Outfit' }}
                                    >
                                        Connexion
                                    </button>
                                </Link>
                                <Link to="/register" className="flex-1">
                                    <button
                                        className="w-full px-4 py-2 text-sm font-normal text-white rounded"
                                        style={{
                                            fontFamily: 'Outfit',
                                            backgroundColor: '#000131'
                                        }}
                                    >
                                        S'inscrire
                                    </button>
                                </Link>
                            </div>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}