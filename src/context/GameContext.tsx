"use client";
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface GameState {
    coins: number;
    streak: number;
    level: number;
    xp: number;
    xpToNext: number;
    hearts: number;
    unlocked: string[];
    completedSessions: string[];
}

interface GameContextType extends GameState {
    addCoins: (amount: number) => void;
    addXp: (amount: number) => void;
    loseHeart: () => void;
    gainHeart: () => void;
    unlock: (feature: string, cost: number) => boolean;
    completeSession: (sessionId: string) => void;
    isUnlocked: (feature: string) => boolean;
    isCompleted: (sessionId: string) => boolean;
}

const GameContext = createContext<GameContextType | null>(null);

export const GameProvider = ({ children }: { children: ReactNode }) => {
    const [state, setState] = useState<GameState>({
        coins: 120,
        streak: 5,
        level: 1,
        xp: 35,
        xpToNext: 100,
        hearts: 5,
        unlocked: ['socratic', 'impulse'],
        completedSessions: [],
    });

    const addCoins = useCallback((amount: number) => {
        setState(s => ({ ...s, coins: s.coins + amount }));
    }, []);

    const addXp = useCallback((amount: number) => {
        setState(s => {
            const newXp = s.xp + amount;
            if (newXp >= s.xpToNext) {
                return {
                    ...s,
                    xp: newXp - s.xpToNext,
                    level: s.level + 1,
                    xpToNext: Math.floor(s.xpToNext * 1.5),
                    coins: s.coins + 25,
                };
            }
            return { ...s, xp: newXp };
        });
    }, []);

    const loseHeart = useCallback(() => {
        setState(s => ({ ...s, hearts: Math.max(0, s.hearts - 1) }));
    }, []);

    const gainHeart = useCallback(() => {
        setState(s => ({ ...s, hearts: Math.min(5, s.hearts + 1) }));
    }, []);

    const unlock = useCallback((feature: string, cost: number): boolean => {
        let success = false;
        setState(s => {
            if (s.coins >= cost && !s.unlocked.includes(feature)) {
                success = true;
                return {
                    ...s,
                    coins: s.coins - cost,
                    unlocked: [...s.unlocked, feature],
                };
            }
            return s;
        });
        return success;
    }, []);

    const completeSession = useCallback((sessionId: string) => {
        setState(s => {
            if (s.completedSessions.includes(sessionId)) return s;
            return {
                ...s,
                completedSessions: [...s.completedSessions, sessionId],
            };
        });
    }, []);

    const isUnlocked = useCallback((feature: string): boolean => {
        return state.unlocked.includes(feature);
    }, [state.unlocked]);

    const isCompleted = useCallback((sessionId: string): boolean => {
        return state.completedSessions.includes(sessionId);
    }, [state.completedSessions]);

    return (
        <GameContext.Provider value={{
            ...state,
            addCoins,
            addXp,
            loseHeart,
            gainHeart,
            unlock,
            completeSession,
            isUnlocked,
            isCompleted,
        }}>
            {children}
        </GameContext.Provider>
    );
};

export const useGame = () => {
    const context = useContext(GameContext);
    if (!context) throw new Error('useGame must be used within GameProvider');
    return context;
};
