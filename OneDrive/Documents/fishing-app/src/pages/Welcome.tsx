import React from 'react';
import { motion } from 'framer-motion';
import { Anchor, ChevronRight } from 'lucide-react';

interface WelcomeProps {
    onEnter: () => void;
}

export const Welcome: React.FC<WelcomeProps> = ({ onEnter }) => {
    return (
        <div className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center p-8">
            {/* Immersive Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src="file:///C:/Users/mario/.gemini/antigravity/brain/548c8b3a-3068-466a-a53d-d0c569c195fe/pelagic_heaven_dashboard_mockup_1769422103194.png"
                    alt="Luxury Fishing Background"
                    className="h-full w-full object-cover scale-110 blur-[2px] opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-deep via-deep/80 to-black" />
            </div>

            {/* Logo & Branding */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 flex flex-col items-center gap-6"
            >
                <div className="h-24 w-24 glass flex items-center justify-center rounded-3xl border-primary-gold/20 shadow-[0_0_30px_rgba(229,193,0,0.2)]">
                    <Anchor size={48} className="text-primary-gold select-none" />
                </div>
                <div className="text-center">
                    <h1 className="text-5xl font-black text-white tracking-[-0.05em] uppercase leading-none drop-shadow-2xl">
                        Pelagic<br /><span className="text-primary-gold">Heaven</span>
                    </h1>
                    <p className="mt-4 text-xs font-bold text-slate-500 uppercase tracking-[4px] ml-1">
                        Luxury Fishing Companion
                    </p>
                </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="absolute bottom-20 z-10 w-full max-w-xs px-8"
            >
                <button
                    onClick={onEnter}
                    className="w-full btn-accent flex items-center justify-between pl-8 pr-4 py-4 rounded-2xl shadow-[0_0_40px_rgba(229,193,0,0.3)] group"
                >
                    <span className="font-black text-sm uppercase tracking-widest">Enter Experience</span>
                    <div className="h-10 w-10 bg-black/10 rounded-xl flex items-center justify-center group-hover:bg-black/20 transition-all">
                        <ChevronRight size={20} />
                    </div>
                </button>
                <p className="mt-6 text-center text-[10px] font-bold text-slate-600 uppercase tracking-widest italic">
                    Precision Logging • Solunar Intelligence • Marine Overlays
                </p>
            </motion.div>

            {/* Footer Credits */}
            <div className="absolute bottom-8 text-[9px] font-bold text-slate-800 uppercase tracking-widest z-10">
                PRO Angler Series • v1.0.4
            </div>
        </div>
    );
};
