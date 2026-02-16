'use client';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        console.log({ email, password });
    };

    return (
        <div className="bg-white min-h-screen flex items-center justify-center px-6 py-20 lg:py-0">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&family=Bebas+Neue&display=swap');
            `}</style>
            <div className="w-full max-w-md">
                <div className="text-center mb-12">
                    <h1
                        className="text-4xl lg:text-5xl font-bold mb-4 leading-tight"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        SAISISSEZ VOS INFORMATIONS POUR VOUS IDENTIFIER
                    </h1>
                    <p
                        className="text-gray-600 text-sm"
                        style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                    >
                        Ou démarrez avec un nouveau compte.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-6">
                    {/* Email Field */}
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-semibold mb-2"
                            style={{ fontFamily: 'Outfit', color: '#000131' }}
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Adresse e-mail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
                            style={{ fontFamily: 'Outfit' }}
                        />
                    </div>

                    {/* Password Field */}
                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-semibold mb-2"
                            style={{ fontFamily: 'Outfit', color: '#000131' }}
                        >
                            Mot de passe
                        </label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Mot de passe"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
                            style={{ fontFamily: 'Outfit' }}
                        />
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full py-3 text-white font-semibold rounded-lg transition hover:opacity-90"
                        style={{
                            fontFamily: 'Outfit',
                            backgroundColor: '#000131'
                        }}
                    >
                        Se connecter
                    </button>
                </form>

                {/* Sign Up Link */}
                <div className="text-center mt-6">
                    <p
                        className="text-sm"
                        style={{ fontFamily: 'Outfit', color: '#666' }}
                    >
                        Vous n'avez pas de compte ?{' '}
                        <Link to="/register">
                            <span style={{ color: '#FFC709' }}>Inscrivez-vous</span>
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}