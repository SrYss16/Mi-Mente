"use client";
import React from 'react';
import { useGame } from '@/context/GameContext';
import {
  Heart, Zap, Brain, ShoppingBag, Home, User,
  Sparkles, AlertCircle, Lock, Star, ChevronDown,
  Target, Flame, Award, MessageCircle, Map
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function JourneyPage() {
  const { coins, streak, hearts, level, xp, xpToNext } = useGame();

  return (
    <div className="min-h-screen bg-[#f7f7f7] pb-32 select-none font-sans overflow-x-hidden">
      {/* BACKGROUND PATTERN */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      {/* MODERN STICKY HEADER */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b-2 border-gray-200 px-4 py-3 flex justify-between items-center z-50 max-w-lg mx-auto rounded-b-[32px] shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#58cc02] rounded-xl flex items-center justify-center text-white font-black shadow-[0_3px_0_0_#46a302]">
            {level}
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-gray-400 uppercase leading-none">Tu Progreso</span>
            <div className="w-24 h-2.5 bg-gray-100 rounded-full mt-1 border border-gray-100 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(xp / xpToNext) * 100}%` }}
                className="h-full bg-[#58cc02]"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 font-black bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-1 text-[#ff9600]">
            <Flame className="fill-current" size={18} /> <span>{streak}</span>
          </div>
          <div className="flex items-center gap-1 text-[#1cb0f6]">
            <span>💎</span> <span>{coins}</span>
          </div>
          <div className="flex items-center gap-1 text-[#ff4b4b]">
            <Heart className="fill-current" size={18} /> <span>{hearts}</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="max-w-md mx-auto pt-28 px-6 relative z-10">

        {/* DAILY QUEST WIDGET */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 bg-white border-2 border-gray-100 p-5 rounded-[32px] shadow-sm flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="bg-[#fff3d6] p-3 rounded-2xl text-[#ff9600]">
              <Target size={24} strokeWidth={3} />
            </div>
            <div>
              <h4 className="font-black text-[#3c3c3c] text-sm">Desafío Diario</h4>
              <p className="text-[11px] font-bold text-gray-400">Completa 2 sesiones de "Sócrates"</p>
            </div>
          </div>
          <div className="text-[#ff9600] font-black text-xs bg-[#fff3d6] px-3 py-1.5 rounded-full border border-[#ff9600]/20">
            +10 💎
          </div>
        </motion.div>

        {/* UNIT BANNER PREMIUM */}
        <section className="relative mb-16">
          <div className="w-full bg-[#58cc02] rounded-[40px] p-8 shadow-[0_8px_0_0_#46a302] text-white border-b-2 border-white/20 overflow-hidden">
            <div className="relative z-10">
              <h2 className="font-black text-white/70 uppercase tracking-widest text-xs mb-1">Sección 1: El Despertar</h2>
              <h1 className="text-3xl font-black leading-tight">Sintonía Emocional</h1>
              <div className="mt-6 flex gap-2">
                <button className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl font-black text-xs uppercase flex items-center gap-2 hover:bg-white/30 transition-all">
                  <Award size={14} /> Guía
                </button>
              </div>
            </div>
            <Sparkles className="absolute -bottom-4 -right-4 opacity-20 w-32 h-32" />
          </div>
        </section>

        {/* JOURNEY PATH WITH DOTTED CONNECTORS */}
        <div className="flex flex-col items-center gap-4 py-4 w-full relative">

          <NodeWithConnector
            href="/lesson/mirror"
            icon={Sparkles}
            label="Espejo"
            color="bg-[#58cc02]"
            shadow="shadow-[0_8px_0_0_#46a302]"
            pos="center"
            progress={60}
          />

          <DottedLine curve="right" />

          <NodeWithConnector
            href="/lesson/socratic"
            icon={Brain}
            label="Sócrates"
            color="bg-[#ce82ff]"
            shadow="shadow-[0_8px_0_0_#a568cc]"
            pos="right"
          />

          <DottedLine curve="left" />

          <NodeWithConnector
            href="/lesson/impulse"
            icon={Zap}
            label="Impulsos"
            color="bg-[#ff9600]"
            shadow="shadow-[0_8px_0_0_#cc7a00]"
            pos="center"
          />

          <DottedLine curve="center" />

          <div className="w-full my-4">
            <Link href="/lesson/milestone">
              <PathCard label="Hito Emocional" />
            </Link>
          </div>

          <DottedLine curve="center" />

          <NodeWithConnector
            icon={User}
            label="Social"
            color="bg-gray-200"
            shadow="shadow-[0_8px_0_0_#d4d4d4]"
            pos="left"
            locked
          />

          <DottedLine curve="center" />

          <div className="w-full h-24 flex items-center justify-center">
            <button className="bg-[#1cb0f6] text-white px-8 py-3 rounded-2xl font-black shadow-[0_5px_0_0_#1480b3] active:translate-y-1 active:shadow-none flex items-center gap-2 text-sm uppercase tracking-widest">
              <Map size={18} /> Ver Siguiente Unidad
            </button>
          </div>
        </div>

        {/* FLOATING SOS BUTTON */}
        <div className="fixed bottom-32 right-6 z-40">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-16 h-16 bg-[#ff4b4b] rounded-full shadow-[0_6px_0_0_#cc3b3b] border-2 border-white flex items-center justify-center text-white"
          >
            <AlertCircle size={32} strokeWidth={3} />
          </motion.button>
        </div>
      </main>

      {/* MODERN BOTTOM NAVIGATION */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t-2 border-gray-100 h-24 flex justify-around items-center px-4 max-w-lg mx-auto rounded-t-[40px] shadow-[0_-10px_30px_rgba(0,0,0,0.08)] z-50">
        <Link href="/" className="flex-1 h-full"><NavIcon icon={Home} label="Inicio" active /></Link>
        <Link href="/shop" className="flex-1 h-full"><NavIcon icon={ShoppingBag} label="Tienda" /></Link>
        <div className="flex-1 h-full relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-[#1cb0f6] rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform">
            <Brain size={32} strokeWidth={3} />
          </div>
          <NavIcon icon={null} label="Práctica" />
        </div>
        <Link href="/profile" className="flex-1 h-full"><NavIcon icon={User} label="Perfil" /></Link>
        <Link href="/chat" className="flex-1 h-full"><NavIcon icon={MessageCircle} label="IA Chat" /></Link>
      </nav>
    </div>
  );
}

function NodeWithConnector({ href, icon: Icon, label, color, shadow, pos, locked, progress }: any) {
  const alignment = pos === 'right' ? 'translate-x-[60px]' : pos === 'left' ? '-translate-x-[60px]' : '';

  const content = (
    <div className={`flex flex-col items-center group cursor-pointer ${alignment}`}>
      <div className={`w-28 h-28 ${color} ${shadow} rounded-full flex items-center justify-center relative transition-all border-b-2 border-white/20 active:translate-y-1 active:shadow-none`}>
        {locked ? (
          <Lock size={36} color="#afafaf" />
        ) : (
          <>
            <Icon size={48} color="white" strokeWidth={3} />
            {progress !== undefined && (
              <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                <circle
                  cx="56" cy="56" r="50"
                  fill="transparent"
                  stroke="white"
                  strokeWidth="6"
                  strokeDasharray="314"
                  strokeDashoffset={314 - (314 * progress) / 100}
                  className="opacity-40"
                />
              </svg>
            )}
          </>
        )}
      </div>
      <span className={`mt-3 font-black uppercase text-xs tracking-tight ${locked ? 'text-gray-400' : 'text-[#3c3c3c]'}`}>
        {label}
      </span>
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}

function DottedLine({ curve }: { curve: 'right' | 'left' | 'center' }) {
  return (
    <div className={`w-full flex justify-center py-2 ${curve === 'right' ? 'translate-x-8' : curve === 'left' ? '-translate-x-8' : ''}`}>
      <div className="flex flex-col gap-2 opacity-20">
        {[1, 2, 3].map(i => <div key={i} className="w-2.5 h-2.5 bg-gray-600 rounded-full" />)}
      </div>
    </div>
  );
}

function PathCard({ label }: { label: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-[#ce82ff] text-white p-8 rounded-[40px] shadow-[0_8px_0_0_#a568cc] text-center border-b-2 border-white/20 relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
      <div className="text-5xl mb-3 group-hover:scale-125 transition-transform duration-500">🎁</div>
      <h3 className="font-black text-2xl mb-1">{label}</h3>
      <p className="text-xs font-bold opacity-80 uppercase tracking-widest">Ganas un cofre legendario</p>
    </motion.div>
  );
}

function NavIcon({ icon: Icon, label, active }: any) {
  return (
    <div className={`h-full w-full flex flex-col items-center justify-center gap-1 transition-all ${active ? 'text-[#1cb0f6]' : 'text-gray-400 hover:text-gray-600'}`}>
      <div className={`p-2.5 rounded-2xl transition-all ${active ? 'bg-[#ddf4ff] shadow-[0_4px_0_0_#1cb0f6] border-2 border-[#1cb0f6]' : ''}`}>
        {Icon && <Icon size={26} strokeWidth={active ? 3 : 2} />}
      </div>
      <span className="text-[9px] font-black uppercase tracking-widest leading-none mt-1">{label}</span>
    </div>
  );
}
