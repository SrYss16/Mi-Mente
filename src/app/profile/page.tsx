"use client";
import React from 'react';
import { useGame } from '@/context/GameContext';
import { User, Home, ShoppingBag, Brain, Settings, Trophy, Zap, Calendar } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ProfilePage() {
    const { streak, coins, level, xp, xpToNext } = useGame();

    const achievements = [
        { name: 'Primer Paso', desc: 'Completa tu primera sesión.', icon: Trophy, color: 'text-[#58cc02]', bg: 'bg-[#d7ffb8]' },
        { name: 'Racha de 5', desc: 'Mantén tu racha por 5 días.', icon: Zap, color: 'text-[#ff9600]', bg: 'bg-[#fff3d6]' },
        { name: 'Inversionista', desc: 'Compra tu primer item.', icon: ShoppingBag, color: 'text-[#1cb0f6]', bg: 'bg-[#ddf4ff]' },
    ];

    return (
        <div className="min-h-screen bg-white pb-32 font-sans select-none">
            {/* PROFILE HEADER */}
            <header className="fixed top-0 left-0 right-0 bg-white border-b-2 border-gray-100 p-6 flex justify-between items-center z-50 max-w-lg mx-auto">
                <h1 className="text-2xl font-black text-[#3c3c3c]">Perfil</h1>
                <button className="text-gray-400 hover:text-[#3c3c3c] transition-colors">
                    <Settings size={28} strokeWidth={3} />
                </button>
            </header>

            <main className="max-w-md mx-auto pt-24 px-6 flex flex-col items-center">
                {/* AVATAR */}
                <div className="flex flex-col items-center mb-10 w-full relative">
                    <div className="w-32 h-32 bg-gray-50 rounded-full border-4 border-gray-100 shadow-sm overflow-hidden mb-4 flex items-center justify-center text-6xl">
                        👤
                    </div>
                    <h2 className="text-2xl font-black text-[#3c3c3c]">Explorador Espiritual</h2>
                    <p className="text-gray-400 font-extrabold uppercase text-xs tracking-widest mt-1">Nivel {level} • Miembro Pro</p>

                    <div className="mt-8 w-full bg-white border-2 border-gray-100 rounded-[32px] p-6 shadow-sm">
                        <div className="flex justify-between items-center mb-4 font-black uppercase text-[10px] tracking-widest text-gray-400">
                            <span>PROGRESO DE NIVEL</span>
                            <span className="text-[#58cc02]">{xp} / {xpToNext} XP</span>
                        </div>
                        <div className="h-4 bg-gray-100 rounded-full overflow-hidden border-b-2 border-gray-200">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(xp / xpToNext) * 100}%` }}
                                className="h-full bg-[#58cc02]"
                            />
                        </div>
                    </div>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-2 gap-4 w-full mb-10">
                    <StatCard icon={Zap} label="Racha" value={streak} color="text-[#ff9600]" />
                    <StatCard icon={Trophy} label="XP Total" value={1450} color="text-[#ce82ff]" />
                    <StatCard icon={Calendar} label="Días" value={12} color="text-[#1cb0f6]" />
                    <StatCard icon={ShoppingBag} label="Gemas" value={coins} color="text-[#1cb0f6]" />
                </div>

                {/* ACHIEVEMENTS */}
                <div className="w-full">
                    <h3 className="text-xl font-black text-[#3c3c3c] mb-6">Logros</h3>
                    <div className="flex flex-col gap-4">
                        {achievements.map((a, i) => (
                            <div key={i} className="flex items-center gap-4 bg-white border-2 border-gray-100 p-4 rounded-[28px] shadow-sm transform transition-transform hover:scale-[1.02]">
                                <div className={`${a.bg} p-4 rounded-2xl`}>
                                    <a.icon size={28} className={a.color} strokeWidth={3} />
                                </div>
                                <div>
                                    <h4 className="font-black text-[#3c3c3c] leading-tight">{a.name}</h4>
                                    <p className="text-xs font-bold text-gray-400 leading-tight mt-0.5">{a.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* NAVEGACIÓN INFERIOR */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 h-24 flex justify-around items-center px-4 max-w-lg mx-auto rounded-t-[40px] shadow-[0_-10px_25px_rgba(0,0,0,0.05)]">
                <Link href="/" className="h-full flex-1">
                    <NavIcon icon={Home} label="Inicio" />
                </Link>
                <Link href="/shop" className="h-full flex-1">
                    <NavIcon icon={ShoppingBag} label="Tienda" />
                </Link>
                <Link href="/" className="h-full flex-1">
                    <NavIcon icon={Brain} label="Práctica" />
                </Link>
                <Link href="/profile" className="h-full flex-1">
                    <NavIcon icon={User} label="Perfil" active />
                </Link>
            </nav>
        </div>
    );
}

function StatCard({ icon: Icon, label, value, color }: any) {
    return (
        <div className="bg-white border-2 border-gray-100 p-5 rounded-[32px] flex flex-col items-center shadow-sm">
            <Icon className={color} size={28} strokeWidth={3} />
            <span className="font-black text-2xl text-[#3c3c3c] mt-2 leading-none">{value}</span>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{label}</span>
        </div>
    );
}

function NavIcon({ icon: Icon, label, active }: any) {
    return (
        <div className={`h-full w-full flex flex-col items-center justify-center gap-1 transition-all ${active ? 'text-[#1cb0f6]' : 'text-gray-400 hover:text-gray-600'}`}>
            <div className={`p-2.5 rounded-2xl transition-all ${active ? 'bg-[#ddf4ff] shadow-[0_4px_0_0_#1cb0f6] border-2 border-[#1cb0f6]' : ''}`}>
                <Icon size={28} strokeWidth={active ? 3 : 2} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
        </div>
    );
}
