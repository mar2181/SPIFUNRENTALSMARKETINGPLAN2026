import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Anchor, Plus, Search, Filter, ShoppingBag, BarChart3, Star, ChevronRight } from 'lucide-react';
import { db, type Tackle } from '../lib/db';
import { useLiveQuery } from 'dexie-react-hooks';

export const TackleBox: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const tackle = useLiveQuery(() => db.tackle.toArray()) || [];

    const categories = ['all', 'lure', 'bait', 'rig', 'other'];

    const filteredTackle = tackle.filter((item: Tackle) => {
        const matchesCategory = activeCategory === 'all' || item.type === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.brand.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Mock initial tackle if empty
    React.useEffect(() => {
        const seedTackle = async () => {
            if (tackle.length === 0) {
                await db.tackle.bulkAdd([
                    {
                        name: 'White Spinnerbait',
                        type: 'lure',
                        brand: 'Strike King',
                        color: 'Chartreuse/White',
                        photo: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=200',
                        notes: 'Killer for bass in murky water.',
                        catchIds: [1, 2, 3],
                        createdAt: Date.now()
                    },
                    {
                        name: 'Senko Worm',
                        type: 'bait',
                        brand: 'Yamamoto',
                        color: 'Watermelon Red',
                        photo: 'https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?auto=format&fit=crop&q=80&w=200',
                        notes: 'Texas rig or wacky rig. Consistently catches.',
                        catchIds: [4, 5],
                        createdAt: Date.now()
                    }
                ]);
            }
        };
        seedTackle();
    }, [tackle]);

    return (
        <div className="flex flex-col gap-8 pb-32 pt-6 px-6">
            {/* Header */}
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">Tackle Box</h1>
                    <p className="text-slate-400 text-sm">Organize your premium arsenal</p>
                </div>
                <div className="glass flex h-12 w-12 items-center justify-center rounded-2xl border-white/5">
                    <Anchor className="text-primary-gold" />
                </div>
            </header>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-4 relative overflow-hidden group hover:border-primary-gold/40">
                    <div className="absolute top-0 right-0 p-2 opacity-10">
                        <BarChart3 size={40} className="text-primary-gold" />
                    </div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Top Lure</span>
                    <p className="text-lg font-bold text-gold mt-1 truncate">Spinnerbait</p>
                    <div className="flex items-center gap-1 text-[10px] text-green-500 mt-1">
                        <Star size={10} fill="currentColor" />
                        <span>82% SUCCESS RATE</span>
                    </div>
                </div>
                <div className="glass-card p-4 relative overflow-hidden group hover:border-primary-blue/40">
                    <div className="absolute top-0 right-0 p-2 opacity-10">
                        <ShoppingBag size={40} className="text-primary-blue" />
                    </div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Needs Refill</span>
                    <p className="text-lg font-bold text-white mt-1">2 Items</p>
                    <button className="text-[10px] text-primary-blue font-bold mt-1 hover:underline">VIEW LIST</button>
                </div>
            </div>

            {/* Search and Category Filter */}
            <div className="flex flex-col gap-4">
                <div className="glass flex items-center p-2 rounded-2xl border-white/5">
                    <Search size={16} className="text-slate-500 ml-2" />
                    <input
                        type="text"
                        placeholder="Search arsenal..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-1 bg-transparent px-3 py-1 outline-none text-sm placeholder:text-slate-600"
                    />
                    <button className="p-2 text-slate-400 bg-white/5 rounded-xl">
                        <Filter size={16} />
                    </button>
                </div>

                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${activeCategory === cat
                                ? 'bg-primary-gold text-black shadow-lg shadow-primary-gold/30'
                                : 'glass text-slate-400 hover:text-white'
                                }`}
                        >
                            {cat.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid View */}
            <div className="grid grid-cols-2 gap-4">
                {filteredTackle.map((item: Tackle, index: number) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="glass-card p-2 relative group hover:border-primary-gold/20"
                    >
                        <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-slate-900 border border-white/5">
                            <img
                                src={item.photo}
                                className="h-full w-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                                alt={item.name}
                            />
                            <div className="absolute top-2 right-2">
                                <div className="bg-black/60 backdrop-blur-md rounded-full px-2 py-0.5 text-[8px] font-bold text-gold uppercase border border-primary-gold/30">
                                    {item.type}
                                </div>
                            </div>
                        </div>

                        <div className="px-1 pb-1">
                            <h4 className="font-bold text-sm text-slate-200 truncate">{item.name}</h4>
                            <p className="text-[10px] text-slate-500 mb-2 truncate">{item.brand}</p>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1 text-[10px] font-bold text-slate-300">
                                    <BarChart3 size={10} className="text-primary-blue" />
                                    <span>{item.catchIds.length} Catches</span>
                                </div>
                                <ChevronRight size={14} className="text-slate-700 group-hover:text-primary-gold transition-colors" />
                            </div>
                        </div>

                        {/* Success Level Indicator */}
                        <div className="absolute top-0 right-0 h-full w-1 overflow-hidden rounded-r-2xl">
                            <div className="h-full bg-primary-gold opacity-40 shadow-[0_0_8px_var(--color-primary-gold)]" />
                        </div>
                    </motion.div>
                ))}

                <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="aspect-square border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-3 text-slate-600 hover:border-primary-gold/40 hover:text-primary-gold transition-all"
                >
                    <div className="p-3 bg-white/5 rounded-full">
                        <Plus size={24} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Add Item</span>
                </motion.button>
            </div>
        </div>
    );
};
