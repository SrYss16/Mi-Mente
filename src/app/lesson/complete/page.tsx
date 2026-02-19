"use client";
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trophy, Home, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import confetti from 'canvas-confetti';

export default function LessonComplete() {
    useEffect(() => {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#58cc02', '#ce82ff', '#1cb0f6', '#ff9600']
        });
    }, []);

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center font-sans">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
                <div className="relative inline-block mb-8">
                    <Trophy size={120} className="text-[#ff9600]" strokeWidth={2.5} />
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 -z-10 text-[#d7ffb8]"
                    >
                        <Sparkles size={140} className="opacity-20" />
                    </motion.div>
                </div>
            </motion.div>

            <h1 className="text-4xl font-black text-[#3c3c3c] mb-2 text-balance leading-tight">
                ¡Excelente trabajo!
            </h1>
            <p className="text-xl font-bold text-gray-400 mb-12">
                Has dado otro paso hacia tu mejor versión.
            </p>

            <div className="w-full max-w-sm flex flex-col gap-4">
                <Link href="/" className="w-full">
                    <button className="w-full bg-[#58cc02] text-white py-5 rounded-bubble font-black text-xl shadow-[0_6px_0_0_#46a302] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3">
                        <Home size={24} strokeWidth={3} /> VOLVER AL INICIO
                    </button>
                </Link>
                <button className="w-full bg-white text-[#58cc02] py-4 rounded-bubble font-black border-2 border-gray-100 hover:bg-gray-50 transition-colors">
                    COMPARTIR LOGRO
                </button>
            </div>
        </div>
    );
}
