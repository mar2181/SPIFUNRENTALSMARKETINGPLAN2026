import React from 'react';
import { Home, MapPin, Plus, BookOpen, User } from 'lucide-react';
import { motion } from 'framer-motion';

interface BottomNavProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const tabs = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'spots', icon: MapPin, label: 'Spots' },
    { id: 'add', icon: Plus, label: 'Add', isFab: true },
    { id: 'logbook', icon: BookOpen, label: 'Logbook' },
    { id: 'settings', icon: User, label: 'Profile' },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-8 pt-4 pointer-events-none">
            <div className="glass-dark mx-auto flex max-w-lg items-center justify-around rounded-3xl py-3 shadow-2xl pointer-events-auto border border-white/5">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;

                    if (tab.isFab) {
                        return (
                            <motion.button
                                key={tab.id}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setActiveTab(tab.id)}
                                className="relative -top-8 flex h-16 w-16 items-center justify-center rounded-2xl shadow-[0_0_20px_rgba(229,193,0,0.4)] bg-primary-gold text-black"
                            >
                                <Plus size={32} />
                            </motion.button>
                        );
                    }

                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className="relative flex flex-col items-center gap-1 transition-all duration-300 px-2"
                        >
                            <motion.div
                                animate={isActive ? { scale: 1.2, y: -2 } : { scale: 1, y: 0 }}
                                className={`${isActive ? 'text-primary-gold' : 'text-slate-500'}`}
                            >
                                <Icon size={22} className={isActive ? 'drop-shadow-[0_0_8px_rgba(229,193,0,0.8)]' : ''} />
                            </motion.div>
                            <span className={`text-[10px] font-bold uppercase tracking-tighter ${isActive ? 'text-white' : 'text-slate-600'}`}>
                                {tab.label}
                            </span>
                            {isActive && (
                                <motion.div
                                    layoutId="activeTabGlow"
                                    className="absolute -bottom-1 h-1 w-1 rounded-full bg-primary-gold shadow-[0_0_8px_rgba(229,193,0,0.8)]"
                                />
                            )}
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};
