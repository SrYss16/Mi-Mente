"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '@/context/GameContext';
import { X, Heart, Camera, Sparkles, CheckCircle2, Scan, Zap, Activity, Brain, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function MirrorLesson() {
    const { hearts, addCoins, addXp, completeSession } = useGame();
    const [step, setStep] = useState(0);
    const [progress, setProgress] = useState(0);
    const [isCameraActive, setIsCameraActive] = useState(false);
    const [congruence, setCongruence] = useState(0);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const router = useRouter();

    const tasks = [
        { label: "Calibración Inicial", target: "Neutralidad", icon: ShieldCheck, color: "text-menta-blue" },
        { label: "Sintonía de Sonrisa", target: "Alegría", icon: Sparkles, color: "text-[#58cc02]" },
        { label: "Apertura Cognitiva", target: "Sorpresa", icon: Brain, color: "text-[#ce82ff]" }
    ];

    const totalSteps = tasks.length + 2;

    const nextStep = () => {
        if (step < totalSteps - 1) {
            setStep(s => s + 1);
            setProgress(((step + 1) / totalSteps) * 100);
            setIsAnalyzing(false);
            setCongruence(0);
        } else {
            finishLesson();
        }
    };

    const finishLesson = () => {
        addCoins(30);
        addXp(50);
        completeSession('mirror');
        router.push('/lesson/complete');
    };

    // Camera initialization
    useEffect(() => {
        if (isCameraActive && videoRef.current) {
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    if (videoRef.current) videoRef.current.srcObject = stream;
                })
                .catch(err => console.error("Error accessing camera:", err));
        }
    }, [isCameraActive]);

    // Landmark Drawing Simulation
    useEffect(() => {
        if (isCameraActive && canvasRef.current) {
            const ctx = canvasRef.current.getContext('2d');
            if (!ctx) return;

            let animationId: number;
            const points = Array.from({ length: 15 }, () => ({
                x: Math.random() * 320,
                y: Math.random() * 320,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2
            }));

            const draw = () => {
                ctx.clearRect(0, 0, 320, 320);
                ctx.strokeStyle = '#58cc02';
                ctx.fillStyle = '#58cc02';
                ctx.lineWidth = 1;

                points.forEach((p, i) => {
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.x < 50 || p.x > 270) p.vx *= -1;
                    if (p.y < 50 || p.y > 270) p.vy *= -1;

                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
                    ctx.fill();

                    // Draw connections
                    points.forEach((p2, j) => {
                        if (i !== j) {
                            const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                            if (dist < 60) {
                                ctx.globalAlpha = 1 - dist / 60;
                                ctx.beginPath();
                                ctx.moveTo(p.x, p.y);
                                ctx.lineTo(p2.x, p2.y);
                                ctx.stroke();
                            }
                        }
                    });
                });

                animationId = requestAnimationFrame(draw);
            };

            draw();
            return () => cancelAnimationFrame(animationId);
        }
    }, [isCameraActive]);

    // AI Analysis Simulation
    useEffect(() => {
        if (isCameraActive && step > 0 && step <= tasks.length && !isAnalyzing) {
            const timer = setInterval(() => {
                setCongruence(prev => {
                    const next = Math.min(100, prev + Math.floor(Math.random() * 12) + 3);
                    if (next >= 100) {
                        setIsAnalyzing(true);
                        clearInterval(timer);
                    }
                    return next;
                });
            }, 350);
            return () => clearInterval(timer);
        }
    }, [isCameraActive, step, isAnalyzing]);

    return (
        <div className="min-h-screen bg-white font-sans flex flex-col select-none overflow-hidden text-[#3c3c3c]">
            {/* MODERN MULTI-SEGMENT PROGRESS */}
            <header className="p-6 bg-white border-b-2 border-gray-100 sticky top-0 z-30 shadow-sm">
                <div className="max-w-xl mx-auto flex items-center gap-4">
                    <Link href="/">
                        <X size={28} className="text-gray-400 hover:text-menta-red transition-colors" />
                    </Link>
                    <div className="flex-1 flex gap-1.5 h-3">
                        {[...Array(totalSteps)].map((_, i) => (
                            <div key={i} className="flex-1 bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: i < step ? "100%" : i === step ? "100%" : "0%" }}
                                    className={`h-full ${i <= step ? 'bg-[#58cc02]' : ''}`}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center gap-1.5 text-[#ff4b4b] font-black">
                        <Heart className="fill-current" size={24} /> {hearts}
                    </div>
                </div>
            </header>

            {/* CONTENT */}
            <main className="flex-1 flex flex-col items-center justify-center p-6 relative">
                <AnimatePresence mode="wait">
                    {step === 0 && (
                        <motion.div
                            key="intro"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1 }}
                            className="text-center max-w-sm"
                        >
                            <div className="w-28 h-28 bg-menta-greenLight rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_6px_0_0_#b8e694] rotate-3">
                                <Camera size={56} className="text-[#58cc02]" strokeWidth={2.5} />
                            </div>
                            <h1 className="text-4xl font-black mb-4 leading-tight">Espejo Neuronal</h1>
                            <p className="text-lg font-bold text-gray-400 leading-relaxed mb-10">
                                Sincroniza tus micro-expresiones con tu foco emocional para fortalecer tu coherencia interna.
                            </p>
                        </motion.div>
                    )}

                    {step > 0 && step <= tasks.length && (
                        <motion.div
                            key={`task-${step}`}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            className="w-full max-w-md text-center"
                        >
                            <div className="mb-10 inline-flex items-center gap-3 bg-gray-50 px-6 py-2 rounded-full border-2 border-gray-100 shadow-sm">
                                <div className={`${tasks[step - 1].color}`}>
                                    {(() => {
                                        const Icon = tasks[step - 1].icon;
                                        return <Icon size={20} />;
                                    })()}
                                </div>
                                <span className="font-black uppercase tracking-widest text-xs">{tasks[step - 1].label}</span>
                            </div>

                            {/* CAMERA INTERFACE PRO */}
                            <div className="relative w-[320px] h-[320px] mx-auto mb-10">
                                {/* Outer Glow */}
                                <div className={`absolute inset-0 rounded-full blur-2xl transition-all duration-1000 ${isAnalyzing ? 'bg-[#58cc02]/20 opacity-100' : 'bg-transparent opacity-0'}`} />

                                {/* Video/Canvas Container */}
                                <div className="absolute inset-x-0 inset-y-0 rounded-full border-[10px] border-white shadow-2xl overflow-hidden bg-black z-10 flex items-center justify-center">
                                    {!isCameraActive ? (
                                        <Zap size={64} className="text-white/10 animate-pulse" />
                                    ) : (
                                        <>
                                            <video
                                                ref={videoRef}
                                                autoPlay
                                                playsInline
                                                muted
                                                className="absolute inset-0 w-full h-full object-cover scale-x-[-1] opacity-70"
                                            />
                                            <canvas
                                                ref={canvasRef}
                                                width={320}
                                                height={320}
                                                className="absolute inset-0 w-full h-full z-10"
                                            />
                                        </>
                                    )}

                                    {/* SCANNING EYE OVERLAY */}
                                    {isCameraActive && (
                                        <motion.div
                                            animate={{ top: [0, 320, 0] }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                            className="absolute left-0 right-0 h-[2px] bg-[#58cc02] shadow-[0_0_15px_#58cc02] z-20"
                                        />
                                    )}
                                </div>

                                {/* HUD OVERLAYS */}
                                {isCameraActive && (
                                    <>
                                        <div className="absolute -left-12 top-0 bg-white border-2 border-gray-100 px-4 py-2 rounded-2xl shadow-lg z-20">
                                            <Activity size={18} className="text-menta-red mb-1" />
                                            <span className="block text-[8px] font-black text-gray-400 uppercase">Pulso Est.</span>
                                            <span className="block text-sm font-black italic">±72 bpm</span>
                                        </div>
                                        <div className="absolute -right-12 bottom-10 bg-white border-2 border-gray-100 px-4 py-2 rounded-2xl shadow-lg z-20">
                                            <div className="h-10 w-1 bg-gray-100 rounded-full mb-1 relative overflow-hidden">
                                                <motion.div
                                                    animate={{ height: `${congruence}%` }}
                                                    className="absolute bottom-0 left-0 right-0 bg-[#58cc02]"
                                                />
                                            </div>
                                            <span className="block text-[8px] font-black text-gray-400 uppercase">Filtro</span>
                                            <span className="block text-sm font-black">FACS</span>
                                        </div>
                                    </>
                                )}
                            </div>

                            {!isCameraActive ? (
                                <button
                                    onClick={() => setIsCameraActive(true)}
                                    className="bg-[#58cc02] text-white px-12 py-5 rounded-3xl font-black shadow-[0_8px_0_0_#46a302] active:translate-y-1 active:shadow-none transition-all text-lg uppercase tracking-widest flex items-center gap-3 mx-auto"
                                >
                                    <Camera /> CALIBRAR ESPEJO
                                </button>
                            ) : (
                                <div className="h-20 flex flex-col items-center justify-center gap-3">
                                    {isAnalyzing ? (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="bg-[#d7ffb8] text-[#46a302] px-8 py-4 rounded-[40px] font-black border-2 border-[#58cc02] flex items-center gap-3 shadow-sm"
                                        >
                                            <CheckCircle2 size={24} /> {tasks[step - 1].target} Verificada
                                        </motion.div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="flex items-center gap-2 text-gray-400 font-bold tracking-tight">
                                                <Scan size={20} className="animate-spin" /> Analizando coherencia...
                                            </div>
                                            <div className="w-48 h-1 bg-gray-100 rounded-full overflow-hidden">
                                                <motion.div
                                                    animate={{ width: `${congruence}%` }}
                                                    className="h-full bg-[#58cc02]"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    )}

                    {step === totalSteps - 1 && (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center"
                        >
                            <div className="relative inline-block mb-10">
                                <div className="absolute inset-0 bg-[#ce82ff] rounded-full blur-3xl opacity-30 animate-pulse" />
                                <Trophy size={100} className="text-[#ce82ff] relative z-10 drop-shadow-lg" strokeWidth={2.5} />
                            </div>
                            <h2 className="text-4xl font-black text-[#3c3c3c] mb-4">¡Mente y Cuerpo en Uno!</h2>
                            <p className="text-xl font-bold text-gray-400 mb-10 text-balance">Tu calibración emocional es sobresaliente. Has fortalecido tus redes neuronales de empatía propia.</p>

                            <div className="flex justify-center gap-4">
                                <StatPill icon="💎" val="+30" color="bg-menta-blue" />
                                <StatPill icon="⭐" val="+50" color="bg-menta-green" />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            {/* FOOTER */}
            <footer className="p-10 border-t-2 border-gray-100 flex justify-center bg-white z-40">
                <button
                    onClick={nextStep}
                    disabled={step > 0 && step <= tasks.length && !isAnalyzing}
                    className={`max-w-md w-full py-5 rounded-[24px] font-black text-xl transition-all 
            ${(step > 0 && step <= tasks.length && !isAnalyzing)
                            ? 'bg-gray-100 text-gray-400'
                            : 'bg-[#58cc02] text-white shadow-[0_8px_0_0_#46a302] active:translate-y-1 active:shadow-none hover:bg-[#46a302]'}`}
                >
                    {step === totalSteps - 1 ? 'RECOGER RECOMPENSA' : 'Siguiente Paso'}
                </button>
            </footer>
        </div>
    );
}

function Trophy(props: any) {
    return (
        <svg {...props} width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.45.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
    );
}

function StatPill({ icon, val, color }: any) {
    return (
        <div className={`flex items-center gap-3 bg-white border-2 border-gray-100 px-6 py-4 rounded-[32px] shadow-[0_6px_0_0_#f0f0f0]`}>
            <span className="text-2xl">{icon}</span>
            <span className={`text-2xl font-black ${color === 'bg-menta-blue' ? 'text-[#1cb0f6]' : 'text-[#58cc02]'}`}>{val}</span>
        </div>
    );
}
