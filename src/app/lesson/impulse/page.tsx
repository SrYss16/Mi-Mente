"use client";
import React, { useState } from 'react';
import { useGame } from '@/context/GameContext';
import { X, Heart, Wind, Zap, AlertCircle, TrendingUp, Hand } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ImpulseLesson() {
    const { hearts, addCoins, addXp, completeSession } = useGame();
    const [step, setStep] = useState(0);
    const [intensity, setIntensity] = useState(5);
    const [isResisting, setIsResisting] = useState(false);
    const router = useRouter();

    const nextStep = () => {
        if (step < 2) setStep(s => s + 1);
        else finish();
    };

    const finish = () => {
        addCoins(10);
        addXp(15);
        completeSession('impulse');
        router.push('/lesson/complete');
    };

    return (
        <div className="min-h-screen bg-white font-sans flex flex-col select-none">
            {/* HEADER */}
            <header className="p-6 flex items-center gap-4 max-w-2xl mx-auto w-full">
                <Link href="/">
                    <X size={28} className="text-gray-400" />
                </Link>
                <div className="flex-1 h-4 bg-gray-100 rounded-full overflow-hidden border-b-2 border-gray-200">
                    <motion.div
                        animate={{ width: `${(step / 3) * 100}%` }}
                        className="h-full bg-[#58cc02]"
                    />
                </div>
                <div className="flex items-center gap-1.5 text-[#ff4b4b] font-black italic">
                    <Heart className="fill-current" size={24} /> {hearts}
                </div>
            </header>

            {/* CONTENT */}
            <main className="flex-1 flex flex-col items-center justify-center p-6 max-w-2xl mx-auto w-full">
                <AnimatePresence mode="wait">
                    {step === 0 && (
                        <motion.div
                            key="i0"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1 }}
                            className="text-center"
                        >
                            <Zap size={80} className="text-[#ff9600] mx-auto mb-6 shadow-sm" />
                            <h1 className="text-3xl font-black text-[#3c3c3c] mb-4">El Guardián del Impulso</h1>
                            <p className="text-lg font-bold text-gray-400 mb-8 leading-relaxed">
                                Cuando el deseo aprieta, la respiración libera.
                                Evalúa tu nivel de ansiedad ahora mismo.
                            </p>

                            <div className="w-full max-w-sm mx-auto bg-[#fff3d6] p-8 rounded-3xl border-2 border-[#ff9600]/20">
                                <div className="flex justify-between text-[#cc7a00] font-black uppercase text-xs mb-4 tracking-videst">
                                    <span>Tranquilo</span>
                                    <span>Intenso</span>
                                </div>
                                <input
                                    type="range"
                                    min="1"
                                    max="10"
                                    value={intensity}
                                    onChange={(e) => setIntensity(parseInt(e.target.value))}
                                    className="w-full h-8 accent-[#ff9600] cursor-pointer"
                                />
                                <div className="text-4xl font-black text-[#ff9600] mt-4">{intensity}</div>
                            </div>
                        </motion.div>
                    )}

                    {step === 1 && (
                        <motion.div
                            key="i1"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center w-full"
                        >
                            <div className="w-48 h-48 bg-[#ddf4ff] rounded-full mx-auto mb-8 flex items-center justify-center relative border-4 border-[#1cb0f6]">
                                <motion.div
                                    animate={{ scale: [1, 1.4, 1] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute inset-0 bg-[#1cb0f6]/20 rounded-full"
                                />
                                <Wind size={64} className="text-[#1cb0f6] relative z-10" strokeWidth={3} />
                            </div>
                            <h2 className="text-2xl font-black text-[#3c3c3c] mb-4 italic">"Inhala... Exhala..."</h2>
                            <p className="text-lg font-bold text-gray-400 mb-8">
                                Observa el círculo y sincroniza tu respiración por 30 segundos.
                            </p>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="i2"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center"
                        >
                            <div className="bg-[#d7ffb8] p-10 rounded-full border-4 border-[#58cc02] inline-block mb-6 shadow-lg">
                                <Hand size={64} className="text-[#58cc02]" strokeWidth={3} />
                            </div>
                            <h2 className="text-3xl font-black text-[#3c3c3c] mb-4">¡Impulso Superado!</h2>
                            <p className="text-lg font-bold text-gray-400">
                                Has demostrado que tienes el control sobre tus deseos automáticos.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            {/* FOOTER */}
            <footer className="p-8 border-t-2 border-gray-100 flex justify-center bg-white">
                <button
                    onClick={nextStep}
                    className="max-w-md w-full py-4 rounded-bubble font-black text-lg bg-[#ff9600] text-white shadow-[0_6px_0_0_#cc7a00] active:translate-y-1 active:shadow-none hover:bg-[#cc7a00] transition-all"
                >
                    {step === 2 ? 'RECIBIR RECOMPENSA' : 'CONTINUAR'}
                </button>
            </footer>
        </div>
    );
}
