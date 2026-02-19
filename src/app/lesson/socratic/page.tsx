"use client";
/**
 * Socratic Lesson - Temple of Reason
 * Interactive chat-based therapy session with voice support.
 */
import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '@/context/GameContext';
import { X, Heart, Brain, Send, Sparkles, Quote, Mic, MicOff, Waves, ArrowRight, User, ScrollText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SocraticLesson() {
    const { hearts, addCoins, addXp, completeSession } = useGame();
    const [messages, setMessages] = useState([
        { role: 'ai', content: 'Bienvenido al santuario de la razón. Observo que hay un pensamiento que ocupa tu espacio mental hoy. ¿De qué se trata, buscador?' }
    ]);
    const [input, setInput] = useState('');
    const [step, setStep] = useState(0);
    const [isThinking, setIsThinking] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    // Speech Recognition Setup
    const [recognition, setRecognition] = useState<any>(null);

    useEffect(() => {
        if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            const recog = new SpeechRecognition();
            recog.continuous = false;
            recog.interimResults = false;
            recog.lang = 'es-ES';

            recog.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setInput(transcript);
                setIsListening(false);
            };

            recog.onerror = () => setIsListening(false);
            recog.onend = () => setIsListening(false);

            setRecognition(recog);
        }
    }, []);

    const toggleListening = () => {
        if (isListening) {
            recognition?.stop();
        } else {
            setInput('');
            recognition?.start();
            setIsListening(true);
        }
    };

    const script = [
        {
            trigger: 0,
            response: "Interesante. Si esa idea fuera una verdad absoluta e inamovible, ¿quién serías tú en relación a ella?"
        },
        {
            trigger: 1,
            response: "Entiendo. ¿Y qué evidencia tienes, en este preciso momento, de que la realidad es exactamente como ese pensamiento la pinta?"
        },
        {
            trigger: 2,
            response: "Brillante. Hemos pelado una capa más de la cebolla. ¿Cómo se siente tu cuerpo ahora que has cuestionado esa 'certeza'?"
        }
    ];

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isThinking]);

    const handleSend = () => {
        if (!input.trim() || isThinking) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput('');

        if (step < script.length) {
            setIsThinking(true);
            setTimeout(() => {
                setMessages(prev => [...prev, {
                    role: 'ai',
                    content: script[step].response
                }]);
                setStep(s => s + 1);
                setIsThinking(false);
            }, 2000);
        }
    };

    const finish = () => {
        addCoins(25);
        addXp(40);
        completeSession('socratic');
        router.push('/lesson/complete');
    };

    return (
        <div className="min-h-screen bg-white font-sans flex flex-col select-none overflow-hidden text-[#3c3c3c]">
            {/* ATMOSPHERIC BACKGROUND */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#f3e5ff] blur-[120px] rounded-full opacity-60" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#ddf4ff] blur-[120px] rounded-full opacity-60" />
            </div>

            {/* ELITE HEADER */}
            <header className="p-6 bg-white/70 backdrop-blur-md border-b-2 border-gray-100 flex items-center gap-4 sticky top-0 z-50">
                <Link href="/">
                    <X size={28} className="text-gray-400 hover:text-menta-red transition-all hover:scale-110" />
                </Link>
                <div className="flex-1 flex flex-col items-center">
                    <div className="flex items-center gap-2 text-[#ce82ff]">
                        <Brain size={22} strokeWidth={3} className="animate-pulse" />
                        <span className="font-black uppercase tracking-[0.25em] text-[10px]">Templo de la Razón</span>
                    </div>
                    <div className="w-full max-w-[120px] h-2 bg-gray-100 rounded-full mt-2 overflow-hidden border border-gray-50">
                        <motion.div
                            animate={{ width: `${(step / script.length) * 100}%` }}
                            className="h-full bg-gradient-to-r from-[#ce82ff] to-[#a568cc]"
                        />
                    </div>
                </div>
                <div className="flex items-center gap-2 bg-[#fff1f1] px-4 py-2 rounded-2xl border border-[#ffcfcf]">
                    <Heart className="fill-[#ff4b4b] text-[#ff4b4b]" size={20} />
                    <span className="font-black text-[#ff4b4b] italic text-lg">{hearts}</span>
                </div>
            </header>

            {/* CHAT JOURNEY AREA */}
            <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 max-w-2xl mx-auto w-full scrollbar-none pb-48 z-10 relative">
                <AnimatePresence initial={false}>
                    {messages.map((msg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30, scale: 0.9, rotate: i % 2 === 0 ? -1 : 1 }}
                            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                            className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'} items-end gap-3`}
                        >
                            {msg.role === 'ai' && (
                                <div className="w-10 h-10 bg-gradient-to-tr from-[#ce82ff] to-[#e5baff] rounded-2xl flex items-center justify-center text-white shadow-lg flex-shrink-0 animate-bounce-slow">
                                    <Quote size={20} strokeWidth={3} />
                                </div>
                            )}

                            <div className="flex flex-col gap-1.5 max-w-[85%]">
                                <span className={`text-[9px] font-black uppercase tracking-widest opacity-40 px-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                                    {msg.role === 'ai' ? 'Sabiduría Antigua' : 'Tu Reflexión'}
                                </span>
                                <div className={`p-6 rounded-[32px] font-bold text-lg leading-relaxed shadow-xl border-t-2
                  ${msg.role === 'ai'
                                        ? 'bg-white text-[#3c3c3c] border-white rounded-bl-none shadow-gray-200/50'
                                        : 'bg-gradient-to-br from-[#ce82ff] to-[#a568cc] text-white border-white/20 rounded-br-none shadow-[#ce82ff]/20'}`}
                                >
                                    {msg.content}
                                </div>
                            </div>

                            {msg.role === 'user' && (
                                <div className="w-10 h-10 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 shadow-md flex-shrink-0 border-2 border-white">
                                    <User size={20} />
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {isThinking && (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex justify-start items-center gap-4 ml-14"
                        >
                            <div className="flex gap-1.5">
                                {[0, 1, 2].map(d => (
                                    <motion.div
                                        key={d}
                                        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                                        transition={{ duration: 0.8, delay: d * 0.15, repeat: Infinity }}
                                        className="w-2.5 h-2.5 bg-[#ce82ff] rounded-full"
                                    />
                                ))}
                            </div>
                            <span className="text-[10px] font-black text-[#ce82ff] uppercase tracking-widest italic">Sócrates está examinando la verdad...</span>
                        </motion.div>
                    )}
                </AnimatePresence>
                <div ref={chatEndRef} />
            </main>

            {/* FLOATING ACTION INTERFACE */}
            <footer className="px-6 py-10 bg-gradient-to-t from-white via-white to-transparent fixed bottom-0 left-0 right-0 z-50">
                <div className="max-w-2xl mx-auto flex flex-col gap-6">
                    <AnimatePresence>
                        {isListening && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="flex flex-col items-center gap-4 mb-4"
                            >
                                <div className="flex items-center gap-1">
                                    {[...Array(6)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            animate={{ height: [12, 40, 12] }}
                                            transition={{ duration: 0.5, delay: i * 0.1, repeat: Infinity }}
                                            className="w-1.5 bg-[#ce82ff] rounded-full"
                                        />
                                    ))}
                                </div>
                                <span className="text-[#ce82ff] font-black text-xs tracking-widest uppercase">Escuchando la frecuencia de tu voz</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {step < script.length ? (
                        <div className="flex gap-4 items-center bg-white p-2 rounded-[40px] shadow-2xl border-2 border-gray-50">
                            {/* Voice Toggle Button */}
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={toggleListening}
                                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg
                  ${isListening
                                        ? 'bg-[#ff4b4b] text-white ring-4 ring-[#ff4b4b]/20'
                                        : 'bg-[#f7f7f7] text-[#ce82ff] hover:bg-white border-2 border-gray-100'}`}
                            >
                                {isListening ? <MicOff size={24} strokeWidth={3} /> : <Mic size={24} strokeWidth={3} />}
                            </motion.button>

                            <div className="flex-1 relative">
                                <input
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder={isListening ? "Dilo libremente..." : "Escribe tu pensamiento..."}
                                    className="w-full bg-transparent px-4 py-4 font-black text-xl text-[#3c3c3c] focus:outline-none placeholder:text-gray-200 placeholder:font-bold"
                                />
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleSend}
                                disabled={!input.trim() || isThinking}
                                className="w-14 h-14 bg-[#ce82ff] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#ce82ff]/30 disabled:opacity-20 transition-all active:translate-y-1"
                            >
                                <Send size={24} strokeWidth={3} />
                            </motion.button>
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col gap-6 items-center"
                        >
                            <div className="flex items-center gap-3 bg-[#f3e5ff] px-6 py-3 rounded-full border border-[#ce82ff]/30">
                                <Sparkles size={18} className="text-[#ce82ff]" />
                                <span className="font-black text-[#ce82ff] uppercase text-xs tracking-widest">Comprensión Superior Alcanzada</span>
                            </div>
                            <button
                                onClick={finish}
                                className="w-full bg-[#58cc02] text-white py-6 rounded-[32px] font-black text-2xl shadow-[0_10px_0_0_#46a302] hover:bg-[#4caf02] transition-all flex items-center justify-center gap-4 tracking-tight group"
                            >
                                RECLAMAR SABIDURÍA <div className="group-hover:translate-x-2 transition-transform"><ArrowRight size={28} strokeWidth={4} /></div>
                            </button>
                        </motion.div>
                    )}
                </div>
            </footer>
        </div>
    );
}
