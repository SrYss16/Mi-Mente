"use client";
import React from 'react';
import { useGame } from '@/context/GameContext';
import { ShoppingBag, ArrowLeft, Home, Brain, User, Zap, Sparkles, Map, Camera } from 'lucide-react';
import Link from 'next/link';

export default function ShopPage() {
    const { coins, unlock, isUnlocked } = useGame();

    const items = [
        { id: 'atlas', name: 'Atlas Relacional', desc: 'Visualiza tus vínculos en 3D.', cost: 50, icon: Map, color: 'text-[#ce82ff]', bg: 'bg-[#f3e5ff]' },
        { id: 'mirror_pro', name: 'Espejo Premium', desc: 'Análisis facial avanzado.', cost: 100, icon: Camera, color: 'text-[#58cc02]', bg: 'bg-[#d7ffb8]' },
        { id: 'streak_freeze', name: 'Protector de Racha', desc: 'Mantén tu racha pase lo que pase.', cost: 200, icon: Zap, color: 'text-[#ff9600]', bg: 'bg-[#fff3d6]' },
    ];

    return (
        <div className="min-h-screen bg-[#f7f7f7] pb-32 font-sans text-[#3c3c3c] select-none">
            {/* HEADER DE TIENDA */}
            <div className="bg-white border-b-2 border-gray-200 p-6 sticky top-0 z-50 rounded-b-2xl shadow-sm max-w-lg mx-auto">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-2 text-gray-400 font-black hover:text-[#3c3c3c] transition-colors">
                        <ArrowLeft size={24} strokeWidth={3} /> <span className="text-sm">VOLVER</span>
                    </Link>
                    <div className="flex items-center gap-2 text-[#1cb0f6] font-black text-xl">
                        <span className="text-2xl">💎</span> {coins}
                    </div>
                </div>
            </div>

            <main className="max-w-md mx-auto p-6 flex flex-col gap-8 text-center pt-10">
                <h1 className="text-3xl font-black text-[#3c3c3c]">Tienda</h1>

                <div className="flex flex-col gap-4 text-left">
                    {items.map((item) => (
                        <div key={item.id} className="bg-white rounded-[32px] p-6 shadow-[0_4px_0_0_rgba(0,0,0,0.05)] border-2 border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`${item.bg} p-4 rounded-2xl border-b-4 border-black/5`}>
                                    <item.icon className={item.color} size={32} strokeWidth={3} />
                                </div>
                                <div>
                                    <h3 className="font-black text-lg leading-tight">{item.name}</h3>
                                    <p className="text-xs font-bold text-gray-400 leading-tight mt-0.5">{item.desc}</p>
                                </div>
                            </div>

                            <button
                                onClick={() => !isUnlocked(item.id) && unlock(item.id, item.cost)}
                                disabled={isUnlocked(item.id) || coins < item.cost}
                                className={`px-4 py-2 rounded-xl font-black text-sm transition-all min-w-[100px]
                  ${isUnlocked(item.id)
                                        ? 'bg-gray-100 text-gray-300'
                                        : 'bg-[#1cb0f6] text-white shadow-[0_4px_0_0_#1480b3] active:translate-y-1 active:shadow-none'}
                  disabled:opacity-50 disabled:cursor-not-allowed`}
                            >
                                {isUnlocked(item.id) ? 'LISTO' : `💎 ${item.cost}`}
                            </button>
                        </div>
                    ))}
                </div>

                {/* CARTA DE SUSCRIPCIÓN */}
                <div className="mt-4 bg-[#1cb0f6] p-8 rounded-[32px] text-white text-center shadow-[0_8px_0_0_#1480b3] relative overflow-hidden border-b-4 border-white/20">
                    <Sparkles className="absolute -top-4 -left-4 opacity-20" size={100} />
                    <h2 className="text-2xl font-black mb-2 leading-tight">Super MindBridge</h2>
                    <p className="text-sm font-bold opacity-90 mb-6">Accede a todas las lecciones y temas exclusivos.</p>
                    <button className="bg-white text-[#1cb0f6] px-8 py-3 rounded-2xl font-black shadow-[0_4px_0_0_#ddf4ff] active:translate-y-1 active:shadow-none transition-all w-full text-xs uppercase tracking-widest">
                        PRUEBA GRATIS
                    </button>
                </div>
            </main>

            {/* NAVEGACIÓN INFERIOR */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 h-24 flex justify-around items-center px-4 max-w-lg mx-auto rounded-t-[40px] shadow-[0_-10px_25px_rgba(0,0,0,0.05)]">
                <Link href="/" className="h-full flex-1">
                    <NavIcon icon={Home} label="Inicio" />
                </Link>
                <Link href="/shop" className="h-full flex-1">
                    <NavIcon icon={ShoppingBag} label="Tienda" active />
                </Link>
                <Link href="/" className="h-full flex-1">
                    <NavIcon icon={Brain} label="Práctica" />
                </Link>
                <Link href="/profile" className="h-full flex-1">
                    <NavIcon icon={User} label="Perfil" />
                </Link>
            </nav>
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
