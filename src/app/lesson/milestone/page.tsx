"use client";
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useGame } from '@/context/GameContext';
import { X, Heart, Zap, Sparkles, Brain, Trophy, Timer, Star, Flame, Bomb, Target, MousePointer2, Hand, Hammer, Ghost, Diamond, Circle, Square } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Tipos de burbujas con efectos especiales
type BubbleType = 'normal' | 'gold' | 'freeze' | 'bomb' | 'time' | 'curse';
type ShapeType = 'circle' | 'square' | 'diamond' | 'hexagon';

interface Bubble {
    id: number;
    x: number;
    y: number;
    size: number;
    color: string;
    value: number;
    type: BubbleType;
    shape: ShapeType;
    speed: number;
    rotation: number;
}

export default function MentalMilestone() {
    const { hearts, loseHeart, addCoins, addXp } = useGame();
    const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');
    const [bubbles, setBubbles] = useState<Bubble[]>([]);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(40);
    const [combo, setCombo] = useState(0);
    const [multiplier, setMultiplier] = useState(1);
    const [isFrozen, setIsFrozen] = useState(false);
    const [particles, setParticles] = useState<{ id: number, x: number, y: number, color: string }[]>([]);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHitting, setIsHitting] = useState(false);
    const router = useRouter();

    // Seguimiento del mouse para el martillo
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const spawnBubble = useCallback(() => {
        const id = Date.now() + Math.random();
        const rand = Math.random();

        let type: BubbleType = 'normal';
        let color = 'bg-[#58cc02]';
        let value = 10;
        let size = Math.floor(Math.random() * 40) + 90;

        const shapes: ShapeType[] = ['circle', 'square', 'diamond', 'hexagon'];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];

        if (rand > 0.94) {
            type = 'gold';
            color = 'bg-gradient-to-tr from-yellow-300 to-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.5)]';
            value = 100;
        } else if (rand > 0.88) {
            type = 'freeze';
            color = 'bg-[#1cb0f6] shadow-[0_0_15px_rgba(28,176,246,0.4)]';
            value = 20;
        } else if (rand > 0.82) {
            type = 'bomb';
            color = 'bg-gradient-to-tr from-[#ff4b4b] to-red-600 shadow-[0_0_15px_rgba(255,75,75,0.4)]';
            value = 5;
        } else if (rand > 0.76) {
            type = 'time';
            color = 'bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.4)]';
            value = 15;
        } else if (rand > 0.96) {
            type = 'curse';
            color = 'bg-gray-800 shadow-[0_0_15px_rgba(0,0,0,0.5)]';
            value = -50;
        }

        const x = Math.random() * (typeof window !== 'undefined' ? window.innerWidth - 180 : 200) + 40;
        const speed = (isFrozen ? 0.3 : 1) * (0.8 + (40 - timeLeft) / 30);
        const rotation = (Math.random() - 0.5) * 30;

        const newBubble: Bubble = { id, x, y: 1000, size, color, value, type, shape, speed, rotation };
        setBubbles((prev) => [...prev, newBubble]);

        setTimeout(() => {
            setBubbles(prev => prev.filter(b => b.id !== id));
        }, 8000 / speed);
    }, [timeLeft, isFrozen]);

    useEffect(() => {
        if (gameState === 'playing') {
            const spawnRate = Math.max(300, 700 - (40 - timeLeft) * 10);
            const bubbleInterval = setInterval(spawnBubble, spawnRate);

            const timerInterval = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        setGameState('result');
                        clearInterval(timerInterval);
                        clearInterval(bubbleInterval);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);

            return () => {
                clearInterval(bubbleInterval);
                clearInterval(timerInterval);
            };
        }
    }, [gameState, spawnBubble, timeLeft]);

    useEffect(() => {
        setMultiplier(Math.floor(combo / 3) + 1);
    }, [combo]);

    const popBubble = (b: Bubble) => {
        setIsHitting(true);
        setTimeout(() => setIsHitting(false), 150);

        const newParticle = { id: Date.now(), x: b.x + b.size / 2, y: 400, color: b.color };
        setParticles(prev => [...prev, newParticle]);
        setTimeout(() => setParticles(prev => prev.filter(p => p.id !== newParticle.id)), 600);

        if (b.type === 'freeze') {
            setIsFrozen(true);
            setTimeout(() => setIsFrozen(false), 6000);
        } else if (b.type === 'bomb') {
            setScore(s => s + bubbles.length * 20);
            setBubbles([]);
        } else if (b.type === 'time') {
            setTimeLeft(t => Math.min(60, t + 10));
        } else if (b.type === 'curse') {
            setCombo(0);
            loseHeart();
        }

        setScore(s => Math.max(0, s + (b.value * multiplier)));
        if (b.type !== 'curse') setCombo(c => c + 1);

        setBubbles(prev => prev.filter(bubble => bubble.id !== b.id));

        if (typeof window !== 'undefined' && window.navigator.vibrate) {
            window.navigator.vibrate(b.type === 'curse' ? [50, 50, 50] : 30);
        }
    };

    const finish = () => {
        addCoins(Math.floor(score / 3));
        addXp(Math.floor(score / 2));
        router.push('/lesson/complete');
    };

    const getShapeClasses = (shape: ShapeType) => {
        switch (shape) {
            case 'square': return 'rounded-2xl';
            case 'diamond': return 'rounded-lg rotate-45';
            case 'hexagon': return 'rounded-3xl rotate-12';
            default: return 'rounded-full';
        }
    }

    return (
        <div className={`min-h-screen font-sans flex flex-col select-none overflow-hidden transition-all duration-700 ${isFrozen ? 'bg-cyan-100' : 'bg-[#f0f9ff]'} cursor-none`}>

            {/* CUSTOM HAMMER CURSOR */}
            {gameState === 'playing' && (
                <motion.div
                    className="fixed pointer-events-none z-[100] text-[#3c3c3c]"
                    animate={{
                        x: mousePos.x - 20,
                        y: mousePos.y - 40,
                        rotate: isHitting ? -45 : 0
                    }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300, mass: 0.5 }}
                >
                    <Hammer size={48} className="drop-shadow-lg fill-gray-400" />
                </motion.div>
            )}

            {/* HUD PREMIUM */}
            <header className="p-6 flex items-center justify-between z-50 relative">
                <Link href="/">
                    <X size={28} className="text-gray-400 hover:rotate-90 transition-transform duration-300" />
                </Link>
                <div className="flex gap-4">
                    <motion.div
                        animate={combo > 0 ? { scale: [1, 1.05, 1] } : {}}
                        className="bg-white/90 backdrop-blur-md px-5 py-3 rounded-3xl shadow-xl border-2 border-white flex items-center gap-3"
                    >
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Puntos</span>
                            <span className="text-[#3c3c3c] font-black text-2xl leading-none">{score.toLocaleString()}</span>
                        </div>
                        <div className="w-1.5 h-10 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                                animate={{ height: `${(combo % 3) * 33}%` }}
                                className="w-full bg-[#ce82ff] absolute bottom-0"
                            />
                        </div>
                        <div className="flex flex-col items-center min-w-[50px]">
                            <span className="text-[10px] font-black text-[#ce82ff] leading-none mb-1">COMBO</span>
                            <span className="text-3xl font-black text-[#ce82ff] leading-none italic block">x{multiplier}</span>
                        </div>
                    </motion.div>

                    <div className={`px-6 py-3 rounded-3xl shadow-xl border-2 flex items-center gap-3 transition-all duration-300 bg-white/90 backdrop-blur-md ${timeLeft < 10 ? 'border-red-200 text-[#ff4b4b]' : 'border-white text-[#1cb0f6]'}`}>
                        <Timer size={24} className={timeLeft < 10 ? 'animate-bounce' : ''} />
                        <span className="font-black text-2xl tabular-nums">{timeLeft}s</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-5 py-3 rounded-3xl border-2 border-white shadow-xl">
                    <Heart className={`fill-[#ff4b4b] text-[#ff4b4b] ${hearts < 2 ? 'animate-pulse' : ''}`} size={24} />
                    <span className="font-black text-2xl text-[#3c3c3c] italic">{hearts}</span>
                </div>
            </header>

            <main className="flex-1 relative">
                {/* PARTICLES OVERLAY */}
                <AnimatePresence>
                    {particles.map(p => (
                        <motion.div
                            key={p.id}
                            initial={{ opacity: 1, scale: 0.5 }}
                            animate={{ opacity: 0, scale: 3 }}
                            className={`absolute w-24 h-24 rounded-full blur-2xl pointer-events-none z-20 ${p.color}`}
                            style={{ left: p.x - 48, top: p.y - 48 }}
                        />
                    ))}
                </AnimatePresence>

                <AnimatePresence>
                    {gameState === 'intro' && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ scale: 2, opacity: 0, filter: 'blur(10px)' }}
                            className="absolute inset-0 flex flex-col items-center justify-center text-center z-50 px-8 cursor-default"
                        >
                            <div className="relative mb-12">
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                    className="w-40 h-40 bg-gradient-to-br from-[#ce82ff] to-[#a568cc] rounded-[50px] shadow-[0_15px_0_0_#8e59af] flex items-center justify-center relative z-10"
                                >
                                    <Hammer size={80} className="text-white drop-shadow-lg" strokeWidth={3} />
                                </motion.div>
                                <Sparkles className="absolute -top-6 -right-6 text-[#ff9600] animate-pulse" size={48} />
                            </div>
                            <h1 className="text-6xl font-black mb-6 tracking-tighter text-[#3c3c3c]">MEGABURST</h1>
                            <p className="text-2xl font-bold text-gray-400 mb-12 max-w-sm leading-tight text-center">
                                ¡Aplasta las figuras con tu <span className="text-[#ce82ff]">Martillo Mental</span>! <br />
                                Es el momento de <span className="text-[#1cb0f6]">relajarse y ganar</span>
                            </p>
                            <button
                                onClick={() => setGameState('playing')}
                                className="group relative bg-[#58cc02] text-white px-20 py-7 rounded-[35px] font-black text-4xl shadow-[0_12px_0_0_#46a302] hover:bg-[#4caf02] hover:shadow-[0_8px_0_0_#3d8d02] active:translate-y-2 active:shadow-none transition-all uppercase tracking-tight"
                            >
                                <span className="relative z-10">¡EMPEZAR!</span>
                            </button>
                        </motion.div>
                    )}

                    {gameState === 'playing' && (
                        <div className="absolute inset-0 z-10">
                            <AnimatePresence>
                                {bubbles.map((bubble) => (
                                    <motion.button
                                        key={bubble.id}
                                        initial={{ y: 900, x: bubble.x, scale: 0, rotate: bubble.rotation }}
                                        animate={{ y: -350, scale: 1, rotate: bubble.rotation + 180 }}
                                        exit={{ scale: 0.5, opacity: 0 }}
                                        transition={{ duration: 8 / bubble.speed, ease: "linear" }}
                                        onClick={() => popBubble(bubble)}
                                        style={{ width: bubble.size, height: bubble.size }}
                                        className={`absolute shadow-[inset_-8px_-8px_25px_rgba(0,0,0,0.1),0_12px_24px_-4px_rgba(0,0,0,0.15)] border-white/30 flex flex-col items-center justify-center text-white font-black active:scale-90 transition-transform ${bubble.color} ${getShapeClasses(bubble.shape)}`}
                                    >
                                        {bubble.type === 'normal' && <Hand size={bubble.size / 2} className="text-white/80" />}
                                        {bubble.type === 'gold' && <Star size={bubble.size / 1.8} className="fill-[#fffbeb] animate-spin-slow" />}
                                        {bubble.type === 'freeze' && <Flame size={bubble.size / 1.8} className="fill-white animate-pulse" />}
                                        {bubble.type === 'bomb' && <Bomb size={bubble.size / 1.8} className="animate-bounce" />}
                                        {bubble.type === 'time' && <Timer size={bubble.size / 1.8} strokeWidth={3} />}
                                        {bubble.type === 'curse' && <Ghost size={bubble.size / 1.8} className="fill-red-500 text-red-500" />}
                                    </motion.button>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}

                    {gameState === 'result' && (
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="absolute inset-0 flex flex-col items-center justify-center text-center z-50 px-8 bg-white/95 backdrop-blur-2xl cursor-default"
                        >
                            <Trophy size={140} className="text-yellow-400 mb-10 drop-shadow-xl" strokeWidth={2.5} />
                            <h1 className="text-7xl font-black mb-4 tracking-tighter text-[#3c3c3c]">¡EXCELENTE!</h1>

                            <div className="bg-gray-50 border-4 border-gray-100 px-12 py-6 rounded-[45px] mb-12 shadow-sm">
                                <span className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] block mb-2">Total Recogido</span>
                                <div className="text-7xl font-black text-[#1cb0f6]">{score}</div>
                            </div>

                            <div className="flex gap-8 w-full max-w-md mb-16">
                                <div className="flex-1 bg-white p-8 rounded-[40px] shadow-[0_12px_0_0_#f0f0f0] border-2 border-gray-100">
                                    <span className="text-4xl mb-2 block">💎</span>
                                    <div className="font-black text-4xl text-[#1cb0f6]">+{Math.floor(score / 3)}</div>
                                </div>
                                <div className="flex-1 bg-white p-8 rounded-[40px] shadow-[0_12px_0_0_#f0f0f0] border-2 border-gray-100">
                                    <span className="text-4xl mb-2 block">⭐</span>
                                    <div className="font-black text-4xl text-[#58cc02]">+{Math.floor(score / 2)}</div>
                                </div>
                            </div>

                            <button
                                onClick={finish}
                                className="w-full max-w-sm bg-[#58cc02] text-white py-7 rounded-[35px] font-black text-3xl shadow-[0_12px_0_0_#46a302] active:translate-y-2 transition-all flex items-center justify-center gap-5"
                            >
                                GUARDAR <ArrowRight size={36} strokeWidth={4} />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
}

function ArrowRight(props: any) {
    return (
        <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
        </svg>
    );
}
