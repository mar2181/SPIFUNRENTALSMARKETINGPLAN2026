import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Book, Filter, Search, MoreHorizontal, MapPin, Calendar, Scale, Ruler, CloudRain, Wind, BarChart2 } from 'lucide-react';
import { db, type Catch } from '../lib/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { format } from 'date-fns';

export const Logbook: React.FC<{ onNavigate?: (tab: string) => void }> = ({ onNavigate }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const catches = useLiveQuery(() =>
        db.catches.orderBy('timestamp').reverse().toArray()
    ) || [];

    const filteredCatches = catches.filter((c: Catch) =>
        c.species.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.location.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-8 pb-32 pt-6 px-6">
            {/* Header */}
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">Logbook</h1>
                    <p className="text-slate-400 text-sm">Review your premium successes</p>
                </div>
                <button
                    onClick={() => onNavigate?.('analytics')}
                    className="glass flex h-12 w-12 items-center justify-center rounded-2xl border-white/5 text-primary-gold"
                >
                    <BarChart2 size={24} />
                </button>
            </header>

            {/* Filter Bar */}
            <div className="flex items-center gap-3">
                <div className="glass flex flex-1 items-center p-2 rounded-2xl border-white/5">
                    <Search size={16} className="text-slate-500 ml-2" />
                    <input
                        type="text"
                        placeholder="Search by species or spot..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-1 bg-transparent px-3 py-1 outline-none text-sm placeholder:text-slate-600"
                    />
                </div>
                <button className="glass p-3 rounded-2xl border-white/5 text-slate-400">
                    <Filter size={20} />
                </button>
            </div>

            {/* Stats Summary (Simplified) */}
            <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-4 border-l-4 border-l-primary-gold">
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Total Catches</span>
                    <p className="text-2xl font-bold text-white mt-1">{catches.length}</p>
                </div>
                <div className="glass-card p-4 border-l-4 border-l-primary-blue">
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Best Weight</span>
                    <p className="text-2xl font-bold text-white mt-1">
                        {catches.length > 0 ? `${Math.max(...catches.map((c: Catch) => c.weight))} lbs` : '0 lbs'}
                    </p>
                </div>
            </div>

            {/* Timeline Section */}
            <div className="flex flex-col gap-6">
                {filteredCatches.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
                        <div className="h-16 w-16 glass flex items-center justify-center rounded-full mb-4">
                            <Book size={32} />
                        </div>
                        <p className="text-slate-400">No catches found.<br />Time to hit the water!</p>
                    </div>
                ) : (
                    filteredCatches.map((catchItem: Catch, index: number) => (
                        <motion.div
                            key={catchItem.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass-card group hover:bg-white/5"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex gap-4">
                                    {catchItem.photos.length > 0 ? (
                                        <img
                                            src={catchItem.photos[0]}
                                            className="h-16 w-16 rounded-xl object-cover border border-white/5"
                                        />
                                    ) : (
                                        <div className="h-16 w-16 rounded-xl bg-slate-800 flex items-center justify-center border border-white/5">
                                            <Scale className="text-slate-600" size={24} />
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="font-bold text-gold text-lg">{catchItem.species}</h3>
                                        <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                                            <Calendar size={12} />
                                            <span>{format(catchItem.timestamp, 'MMM d, yyyy • h:mm a')}</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="p-2 text-slate-600 hover:text-white transition-colors">
                                    <MoreHorizontal size={20} />
                                </button>
                            </div>

                            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/5">
                                <div className="flex flex-col items-center">
                                    <span className="text-[10px] text-slate-600 uppercase font-bold mb-1">Length</span>
                                    <div className="flex items-center gap-1 text-sm font-semibold">
                                        <Ruler size={12} className="text-primary-blue" />
                                        <span>{catchItem.size} in</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center border-x border-white/5">
                                    <span className="text-[10px] text-slate-600 uppercase font-bold mb-1">Weight</span>
                                    <div className="flex items-center gap-1 text-sm font-semibold">
                                        <Scale size={12} className="text-primary-gold" />
                                        <span>{catchItem.weight} lb</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center">
                                    <span className="text-[10px] text-slate-600 uppercase font-bold mb-1">Spot</span>
                                    <div className="flex items-center gap-1 text-sm font-semibold max-w-full overflow-hidden">
                                        <MapPin size={12} className="text-primary-blue" />
                                        <span className="truncate">{catchItem.location.name.split(',')[0]}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 mt-4 px-2 py-1.5 bg-white/[0.02] rounded-lg">
                                <div className="flex items-center gap-1 text-[10px] text-slate-500">
                                    <CloudRain size={10} className="text-slate-600" />
                                    <span>{catchItem.weather.conditions}</span>
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-slate-500">
                                    <Wind size={10} className="text-slate-600" />
                                    <span>{catchItem.weather.wind}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};
