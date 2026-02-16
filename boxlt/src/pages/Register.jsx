'use client';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Register() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <div className="bg-white min-h-screen flex items-center justify-center px-6 py-20 lg:py-0">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&family=Bebas+Neue&display=swap');
            `}</style>

            <div className="w-full max-w-2xl">
                <div className="text-center mb-12">
                    <h1
                        className="text-4xl lg:text-5xl font-bold mb-4 leading-tight"
                        style={{ fontFamily: 'Bebas Neue', color: '#000131', letterSpacing: '0.05em' }}
                    >
                        PRÊT À COMMENCER ?
                    </h1>
                    <p
                        className="text-gray-600 text-sm"
                        style={{ fontFamily: 'Outfit', fontWeight: 400 }}
                    >
                        Simplifiez votre déménagement avec notre solution collaborative basée sur des QR codes
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* First Name and Last Name */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label
                                htmlFor="firstName"
                                className="block text-sm font-semibold mb-2"
                                style={{ fontFamily: 'Outfit', color: '#000131' }}
                            >
                                Nom
                            </label>
                            <input
                                id="firstName"
                                type="text"
                                name="firstName"
                                placeholder="Nom"
                                value={formData.firstName}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
                                style={{ fontFamily: 'Outfit' }}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="lastName"
                                className="block text-sm font-semibold mb-2"
                                style={{ fontFamily: 'Outfit', color: '#000131' }}
                            >
                                Prénom
                            </label>
                            <input
                                id="lastName"
                                type="text"
                                name="lastName"
                                placeholder="Prénom"
                                value={formData.lastName}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
                                style={{ fontFamily: 'Outfit' }}
                            />
                        </div>
                    </div>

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
                            name="email"
                            placeholder="Adresse e-mail"
                            value={formData.email}
                            onChange={handleChange}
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
                            name="password"
                            placeholder="Mot de passe"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
                            style={{ fontFamily: 'Outfit' }}
                        />
                    </div>

                    {/* Confirm Password Field */}
                    <div>
                        <label
                            htmlFor="confirmPassword"
                            className="block text-sm font-semibold mb-2"
                            style={{ fontFamily: 'Outfit', color: '#000131' }}
                        >
                            Confirmer le mot de passe
                        </label>
                        <input
                            id="confirmPassword"
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirmer le mot de passe"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
                            style={{ fontFamily: 'Outfit' }}
                        />
                    </div>

                    {/* Register Button */}
                    <button
                        type="submit"
                        className="w-full py-3 text-white font-semibold rounded-lg transition hover:opacity-90"
                        style={{
                            fontFamily: 'Outfit',
                            backgroundColor: '#000131'
                        }}
                    >
                        S'inscrire
                    </button>
                </form>

                {/* Login Link */}
                <div className="text-center mt-6">
                    <p
                        className="text-sm"
                        style={{ fontFamily: 'Outfit', color: '#666' }}
                    >
                        Déjà un compte ?{' '}
                        <Link
                            to="/login"
                            className="font-semibold transition hover:opacity-80"
                            style={{ fontFamily: 'Outfit', color: '#FFC709' }}
                        >
                            Connectez-vous
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}