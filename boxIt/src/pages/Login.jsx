'use client';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../utils/supabase.ts';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const [error, setError] = useState('');
    const [resetSent, setResetSent] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const { error: signInError } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        setLoading(false);

        if (signInError) {
            setError('Email ou mot de passe incorrect.');
            return;
        }

        navigate('/dashboard');
    };

    const handleForgotPassword = async () => {
        if (!email) {
            setError('Entrez votre email pour réinitialiser le mot de passe.');
            return;
        }
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
        });
        if (resetError) {
            setError(resetError.message);
        } else {
            setResetSent(true);
            setError('');
        }
    };

    return (
        <div className="min-h-screen flex">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Bebas+Neue&display=swap');

                @keyframes floatA {
                    0%, 100% { transform: translateY(0px) rotate(-6deg); }
                    50%       { transform: translateY(-18px) rotate(-6deg); }
                }
                @keyframes floatB {
                    0%, 100% { transform: translateY(0px) rotate(8deg); }
                    50%       { transform: translateY(-12px) rotate(8deg); }
                }
                @keyframes floatC {
                    0%, 100% { transform: translateY(0px) rotate(-3deg); }
                    50%       { transform: translateY(-22px) rotate(-3deg); }
                }
                @keyframes spinSlow {
                    from { transform: rotate(0deg); }
                    to   { transform: rotate(360deg); }
                }
                @keyframes loginFadeUp {
                    from { opacity: 0; transform: translateY(28px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes panelSlide {
                    from { opacity: 0; transform: translateX(-40px); }
                    to   { opacity: 1; transform: translateX(0); }
                }
                @keyframes btnPulse {
                    0%, 100% { box-shadow: 0 0 0 0 rgba(255,199,9,0); }
                    50%       { box-shadow: 0 0 0 8px rgba(255,199,9,0.15); }
                }
                @keyframes spinnerRing {
                    to { transform: rotate(360deg); }
                }

                .panel-slide { animation: panelSlide 0.6s cubic-bezier(0.22,1,0.36,1) both; }
                .field-anim  { animation: loginFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both; }
                .d1 { animation-delay: 0.10s; }
                .d2 { animation-delay: 0.18s; }
                .d3 { animation-delay: 0.26s; }
                .d4 { animation-delay: 0.34s; }
                .d5 { animation-delay: 0.42s; }
                .d6 { animation-delay: 0.50s; }

                .box-a { animation: floatA 4s ease-in-out infinite; }
                .box-b { animation: floatB 5.5s ease-in-out infinite; animation-delay: 0.8s; }
                .box-c { animation: floatC 3.8s ease-in-out infinite; animation-delay: 1.6s; }
                .spin-slow { animation: spinSlow 18s linear infinite; }

                .auth-input {
                    width: 100%;
                    padding: 12px 16px;
                    border: 1.5px solid #E5E7EB;
                    border-radius: 10px;
                    font-family: 'Outfit', sans-serif;
                    font-size: 14px;
                    color: #000131;
                    outline: none;
                    transition: border-color 0.2s, box-shadow 0.2s;
                    background: #FAFAFA;
                }
                .auth-input:focus {
                    border-color: #FFC709;
                    box-shadow: 0 0 0 3px rgba(255,199,9,0.15);
                    background: #fff;
                }
                .auth-input::placeholder { color: #aaa; }

                .submit-btn {
                    width: 100%;
                    padding: 13px;
                    border-radius: 10px;
                    font-family: 'Outfit', sans-serif;
                    font-weight: 700;
                    font-size: 15px;
                    background-color: #000131;
                    color: white;
                    border: none;
                    cursor: pointer;
                    transition: transform 0.15s, opacity 0.15s;
                    animation: btnPulse 2.5s ease infinite;
                }
                .submit-btn:hover:not(:disabled) { transform: translateY(-2px); opacity: 0.9; }
                .submit-btn:active:not(:disabled) { transform: translateY(0); }
                .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

                .spinner {
                    width: 18px; height: 18px;
                    border: 2.5px solid rgba(255,255,255,0.35);
                    border-top-color: white;
                    border-radius: 50%;
                    display: inline-block;
                    animation: spinnerRing 0.7s linear infinite;
                    vertical-align: middle;
                    margin-right: 8px;
                }
            `}</style>

            {/* ── LEFT PANEL ── */}
            <div
                className="hidden lg:flex w-5/12 flex-col items-center justify-center p-12 relative overflow-hidden panel-slide"
                style={{ backgroundColor: '#0A0E27' }}
            >
                {/* Cercle décoratif en fond */}
                <div className="absolute top-[-80px] right-[-80px] w-72 h-72 rounded-full opacity-10 spin-slow"
                     style={{ border: '40px solid #FFC709' }} />
                <div className="absolute bottom-[-60px] left-[-60px] w-52 h-52 rounded-full opacity-5"
                     style={{ border: '30px solid #FFC709' }} />

                {/* Boîtes flottantes */}
                <div className="absolute top-24 left-10 box-a opacity-20">
                    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="1.2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                </div>
                <div className="absolute top-16 right-14 box-b opacity-15">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="1.2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                </div>
                <div className="absolute bottom-32 right-8 box-c opacity-20">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="1.2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                </div>
                <div className="absolute bottom-20 left-12 box-b opacity-10">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFC709" strokeWidth="1.2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                </div>

                {/* Contenu central */}
                <div className="relative z-10 text-center">
                    {/* Logo */}
                    <div className="mb-10 flex justify-center">
                        <svg width="140" height="58" viewBox="0 0 123 51" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13.3618 17.7708C13.1373 17.8877 12.2418 18.3413 11.3743 18.7785C10.5069 19.2158 9.39622 19.7769 8.90754 20.0248C8.41886 20.2726 7.59582 20.6888 7.07675 20.9484C6.56001 21.2102 6.14382 21.4324 6.15317 21.4417C6.17889 21.4627 13.0064 24.9162 13.626 25.2179L13.806 25.3067L14.0819 25.1711C14.4467 24.9911 21.218 21.5726 21.4378 21.4581C21.4939 21.4277 21.6249 21.4955 17.9399 19.639C16.3032 18.8113 14.7086 18.0069 14.3999 17.8479C14.0889 17.6889 13.82 17.558 13.8037 17.558C13.785 17.5603 13.5862 17.6539 13.3618 17.7708Z" fill="white"/>
                            <path d="M5.69263 25.9707V29.845L6.2608 30.1326C6.57178 30.2893 7.41586 30.7148 8.13602 31.0796C10.7969 32.424 13.3548 33.717 13.3922 33.7334C13.4016 33.7381 13.4063 31.9938 13.4039 29.8567L13.3969 25.973L12.0408 25.2879C10.7595 24.6426 9.52724 24.0206 6.86873 22.6762C6.23742 22.3559 5.71367 22.094 5.70666 22.094C5.69964 22.094 5.69263 23.8383 5.69263 25.9707Z" fill="white"/>
                            <path d="M21.2771 22.4051C20.6224 22.7394 17.8797 24.126 15.6187 25.2646L14.2158 25.9731L14.2088 29.8545C14.2064 31.9916 14.2111 33.7382 14.2228 33.7382C14.2322 33.7382 14.2602 33.7242 14.2859 33.7078C14.3117 33.6891 15.3217 33.177 16.5306 32.5691C17.7394 31.9612 18.7822 31.4351 18.8454 31.4C18.9108 31.3649 19.6287 31.0025 20.4424 30.5933L21.9201 29.8498V25.9708C21.9201 23.8384 21.9131 22.0941 21.9037 22.0941C21.892 22.0964 21.6114 22.2344 21.2771 22.4051Z" fill="white"/>
                            <path d="M0 37.1393V39.8605L2.63315 39.8479L5.26014 39.8289V39.196V38.5632L3.24837 38.5442L1.23044 38.5315V36.4748V34.418H0.615221H0V37.1393Z" fill="white"/>
                            <path d="M27.6077 37.1444V39.8656L24.9745 39.853L22.3475 39.834V39.2011V38.5683L24.3593 38.5493L26.3772 38.5366V36.4799V34.4231H26.9924H27.6077V37.1444Z" fill="white"/>
                            <path d="M0 14.1567V11.4355L2.63315 11.4481L5.26014 11.4671V12.1V12.7328L3.24837 12.7518L1.23044 12.7645V14.8212V16.878H0.615221H0V14.1567Z" fill="white"/>
                            <path d="M27.6077 14.1567V11.4355L24.9745 11.4481L22.3475 11.4671V12.1V12.7328L24.3593 12.7518L26.3772 12.7645V14.8212V16.878H26.9924H27.6077V14.1567Z" fill="white"/>
                            <path d="M35.409 11.6519H42.1316C44.4264 11.6519 46.1003 12.1919 47.1532 13.2718C48.2062 14.3247 48.7326 15.9581 48.7326 18.172V19.3059C48.7326 20.7638 48.4897 21.9517 48.0037 22.8697C47.5447 23.7876 46.8293 24.449 45.8573 24.854V24.935C48.0712 25.691 49.1781 27.6618 49.1781 30.8476V33.2775C49.1781 35.4643 48.5976 37.1382 47.4367 38.2991C46.3028 39.433 44.6289 40 42.4151 40H35.409V11.6519ZM41.6051 23.1936C42.4961 23.1936 43.1575 22.9642 43.5895 22.5052C44.0485 22.0462 44.2779 21.2768 44.2779 20.1968V18.6174C44.2779 17.5915 44.089 16.8491 43.711 16.3901C43.36 15.9311 42.793 15.7016 42.0101 15.7016H39.8637V23.1936H41.6051ZM42.4151 35.9503C43.198 35.9503 43.7785 35.7478 44.1565 35.3428C44.5344 34.9108 44.7234 34.1819 44.7234 33.156V30.6856C44.7234 29.3897 44.4939 28.4988 44.035 28.0128C43.603 27.4998 42.874 27.2434 41.8481 27.2434H39.8637V35.9503H42.4151ZM57.1681 40C56.2772 40 55.4537 39.784 54.6978 39.352C53.9688 38.9201 53.3883 38.3396 52.9564 37.6107C52.5244 36.8547 52.3084 36.0313 52.3084 35.1403V15.7016C52.3084 14.8107 52.5244 14.0008 52.9564 13.2718C53.3883 12.5159 53.9688 11.9219 54.6978 11.4899C55.4537 11.058 56.2772 10.842 57.1681 10.842H76.6068C77.4977 10.842 78.3077 11.058 79.0366 11.4899C79.7926 11.9219 80.3865 12.5159 80.8185 13.2718C81.2505 14.0008 81.4664 14.8107 81.4664 15.7016V35.1403C81.4664 36.0313 81.2505 36.8547 80.8185 37.6107C80.3865 38.3396 79.7926 38.9201 79.0366 39.352C78.3077 39.784 77.4977 40 76.6068 40H57.1681ZM57.1681 36.7197H76.6068C77.0387 36.7197 77.4032 36.5712 77.7002 36.2742C78.0242 35.9503 78.1862 35.5723 78.1862 35.1403V15.7016C78.1862 15.2697 78.0242 14.9052 77.7002 14.6082C77.4032 14.2842 77.0387 14.1222 76.6068 14.1222H57.1681C56.7361 14.1222 56.3581 14.2842 56.0342 14.6082C55.7372 14.9052 55.5887 15.2697 55.5887 15.7016V35.1403C55.5887 35.5723 55.7372 35.9503 56.0342 36.2742C56.3581 36.5712 56.7361 36.7197 57.1681 36.7197ZM89.247 25.502L84.3468 11.6519H89.0445L92.0413 20.8043H92.1223L95.2001 11.6519H99.4118L94.5116 25.502L99.6548 40H94.9571L91.7173 30.1187H91.6363L88.3155 40H84.1038L89.247 25.502ZM101.771 11.6519H106.225V40H101.771V11.6519ZM113.044 15.7016H108.387V11.6519H122.156V15.7016H117.499V40H113.044V15.7016Z" fill="white"/>
                        </svg>
                    </div>

                    {/* Accroche */}
                    <h2 style={{ fontFamily: 'Bebas Neue', color: '#FFC709', fontSize: '28px', letterSpacing: '0.06em', lineHeight: 1.2 }}>
                        DÉMÉNAGEZ<br />INTELLIGEMMENT
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed" style={{ fontFamily: 'Outfit', color: 'rgba(255,255,255,0.55)', maxWidth: '240px', margin: '16px auto 0' }}>
                        Organisez vos cartons, scannez vos QR codes, collaborez avec votre équipe.
                    </p>

                    {/* Stats */}
                    <div className="flex gap-8 mt-10 justify-center">
                        {[['42', 'Cartons'], ['270', 'Objets'], ['14', 'Collabs']].map(([n, l]) => (
                            <div key={l} className="text-center">
                                <p style={{ fontFamily: 'Bebas Neue', color: '#FFC709', fontSize: '26px' }}>{n}</p>
                                <p style={{ fontFamily: 'Outfit', color: 'rgba(255,255,255,0.45)', fontSize: '11px' }}>{l}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── RIGHT PANEL – FORM ── */}
            <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
                <div className="w-full max-w-sm">

                    {/* Header */}
                    <div className="mb-10 field-anim d1">
                        {/* Logo mobile only */}
                        <div className="lg:hidden flex justify-center mb-6">
                            <svg width="100" height="42" viewBox="0 0 123 51" fill="none">
                                <path d="M13.3618 17.7708C13.1373 17.8877 12.2418 18.3413 11.3743 18.7785C10.5069 19.2158 9.39622 19.7769 8.90754 20.0248C8.41886 20.2726 7.59582 20.6888 7.07675 20.9484C6.56001 21.2102 6.14382 21.4324 6.15317 21.4417C6.17889 21.4627 13.0064 24.9162 13.626 25.2179L13.806 25.3067L14.0819 25.1711C14.4467 24.9911 21.218 21.5726 21.4378 21.4581C21.4939 21.4277 21.6249 21.4955 17.9399 19.639C16.3032 18.8113 14.7086 18.0069 14.3999 17.8479C14.0889 17.6889 13.82 17.558 13.8037 17.558C13.785 17.5603 13.5862 17.6539 13.3618 17.7708Z" fill="#0A0E27"/>
                                <path d="M5.69263 25.9707V29.845L6.2608 30.1326C6.57178 30.2893 7.41586 30.7148 8.13602 31.0796C10.7969 32.424 13.3548 33.717 13.3922 33.7334C13.4016 33.7381 13.4063 31.9938 13.4039 29.8567L13.3969 25.973L12.0408 25.2879C10.7595 24.6426 9.52724 24.0206 6.86873 22.6762C6.23742 22.3559 5.71367 22.094 5.70666 22.094C5.69964 22.094 5.69263 23.8383 5.69263 25.9707Z" fill="#0A0E27"/>
                                <path d="M21.2771 22.4051C20.6224 22.7394 17.8797 24.126 15.6187 25.2646L14.2158 25.9731L14.2088 29.8545C14.2064 31.9916 14.2111 33.7382 14.2228 33.7382C14.2322 33.7382 14.2602 33.7242 14.2859 33.7078C14.3117 33.6891 15.3217 33.177 16.5306 32.5691C17.7394 31.9612 18.7822 31.4351 18.8454 31.4C18.9108 31.3649 19.6287 31.0025 20.4424 30.5933L21.9201 29.8498V25.9708C21.9201 23.8384 21.9131 22.0941 21.9037 22.0941C21.892 22.0964 21.6114 22.2344 21.2771 22.4051Z" fill="#0A0E27"/>
                                <path d="M35.409 11.6519H42.1316C44.4264 11.6519 46.1003 12.1919 47.1532 13.2718C48.2062 14.3247 48.7326 15.9581 48.7326 18.172V19.3059C48.7326 20.7638 48.4897 21.9517 48.0037 22.8697C47.5447 23.7876 46.8293 24.449 45.8573 24.854V24.935C48.0712 25.691 49.1781 27.6618 49.1781 30.8476V33.2775C49.1781 35.4643 48.5976 37.1382 47.4367 38.2991C46.3028 39.433 44.6289 40 42.4151 40H35.409V11.6519ZM41.6051 23.1936C42.4961 23.1936 43.1575 22.9642 43.5895 22.5052C44.0485 22.0462 44.2779 21.2768 44.2779 20.1968V18.6174C44.2779 17.5915 44.089 16.8491 43.711 16.3901C43.36 15.9311 42.793 15.7016 42.0101 15.7016H39.8637V23.1936H41.6051ZM42.4151 35.9503C43.198 35.9503 43.7785 35.7478 44.1565 35.3428C44.5344 34.9108 44.7234 34.1819 44.7234 33.156V30.6856C44.7234 29.3897 44.4939 28.4988 44.035 28.0128C43.603 27.4998 42.874 27.2434 41.8481 27.2434H39.8637V35.9503H42.4151ZM57.1681 40C56.2772 40 55.4537 39.784 54.6978 39.352C53.9688 38.9201 53.3883 38.3396 52.9564 37.6107C52.5244 36.8547 52.3084 36.0313 52.3084 35.1403V15.7016C52.3084 14.8107 52.5244 14.0008 52.9564 13.2718C53.3883 12.5159 53.9688 11.9219 54.6978 11.4899C55.4537 11.058 56.2772 10.842 57.1681 10.842H76.6068C77.4977 10.842 78.3077 11.058 79.0366 11.4899C79.7926 11.9219 80.3865 12.5159 80.8185 13.2718C81.2505 14.0008 81.4664 14.8107 81.4664 15.7016V35.1403C81.4664 36.0313 81.2505 36.8547 80.8185 37.6107C80.3865 38.3396 79.7926 38.9201 79.0366 39.352C78.3077 39.784 77.4977 40 76.6068 40H57.1681ZM57.1681 36.7197H76.6068C77.0387 36.7197 77.4032 36.5712 77.7002 36.2742C78.0242 35.9503 78.1862 35.5723 78.1862 35.1403V15.7016C78.1862 15.2697 78.0242 14.9052 77.7002 14.6082C77.4032 14.2842 77.0387 14.1222 76.6068 14.1222H57.1681C56.7361 14.1222 56.3581 14.2842 56.0342 14.6082C55.7372 14.9052 55.5887 15.2697 55.5887 15.7016V35.1403C55.5887 35.5723 55.7372 35.9503 56.0342 36.2742C56.3581 36.5712 56.7361 36.7197 57.1681 36.7197ZM89.247 25.502L84.3468 11.6519H89.0445L92.0413 20.8043H92.1223L95.2001 11.6519H99.4118L94.5116 25.502L99.6548 40H94.9571L91.7173 30.1187H91.6363L88.3155 40H84.1038L89.247 25.502ZM101.771 11.6519H106.225V40H101.771V11.6519ZM113.044 15.7016H108.387V11.6519H122.156V15.7016H117.499V40H113.044V15.7016Z" fill="#0A0E27"/>
                            </svg>
                        </div>
                        <h1 style={{ fontFamily: 'Bebas Neue', color: '#000131', fontSize: '32px', letterSpacing: '0.04em', lineHeight: 1.15 }}>
                            BON RETOUR !
                        </h1>
                        <p className="mt-1 text-sm" style={{ fontFamily: 'Outfit', color: '#888' }}>
                            Connectez-vous à votre espace BOXIT
                        </p>
                    </div>

                    {/* Alertes */}
                    {error && (
                        <div className="mb-5 px-4 py-3 rounded-lg text-sm"
                             style={{ backgroundColor: '#FEE2E2', color: '#DC2626', fontFamily: 'Outfit', border: '1px solid #FECACA' }}>
                            {error}
                        </div>
                    )}
                    {resetSent && (
                        <div className="mb-5 px-4 py-3 rounded-lg text-sm"
                             style={{ backgroundColor: '#D1FAE5', color: '#059669', fontFamily: 'Outfit', border: '1px solid #A7F3D0' }}>
                            Email de réinitialisation envoyé ! Vérifiez votre boîte mail.
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleLogin} className="space-y-5">
                        <div className="field-anim d2">
                            <label className="block text-sm font-semibold mb-1.5" style={{ fontFamily: 'Outfit', color: '#000131' }}>Email</label>
                            <input
                                type="email"
                                placeholder="prenom.nom@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="auth-input"
                                required
                            />
                        </div>

                        <div className="field-anim d3">
                            <div className="flex justify-between items-center mb-1.5">
                                <label className="block text-sm font-semibold" style={{ fontFamily: 'Outfit', color: '#000131' }}>Mot de passe</label>
                                <span onClick={handleForgotPassword} className="text-xs cursor-pointer" style={{ fontFamily: 'Outfit', color: '#FFC709', fontWeight: 600 }}>Mot de passe oublié ?</span>
                            </div>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="auth-input"
                                required
                            />
                        </div>

                        <div className="field-anim d4 pt-2">
                            <button type="submit" disabled={loading} className="submit-btn">
                                {loading ? <><span className="spinner" />Connexion en cours…</> : 'Se connecter'}
                            </button>
                        </div>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-3 my-6 field-anim d5">
                        <div className="flex-1 h-px bg-gray-200" />
                        <span className="text-xs text-gray-400" style={{ fontFamily: 'Outfit' }}>ou</span>
                        <div className="flex-1 h-px bg-gray-200" />
                    </div>

                    {/* Sign up link */}
                    <p className="text-center text-sm field-anim d6" style={{ fontFamily: 'Outfit', color: '#888' }}>
                        Pas encore de compte ?{' '}
                        <Link to="/register" className="font-bold" style={{ color: '#FFC709' }}>
                            Créer un compte
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}