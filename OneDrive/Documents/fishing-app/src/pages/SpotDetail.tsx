import React from 'react';
import { ChevronLeft, MapPin, Star, Navigation, Fish, Clock, Thermometer, Wind, Layers, Camera, MoreHorizontal } from 'lucide-react';
import type { Spot } from '../lib/db';

interface SpotDetailProps {
    spot: Spot;
    onBack: () => void;
}

export const SpotDetail: React.FC<SpotDetailProps> = ({ spot, onBack }) => {
    return (
        <div className="flex flex-col min-h-screen bg-transparent pb-32">
            {/* Hero Section */}
            <div className="relative h-72 w-full overflow-hidden">
                {spot.photos.length > 0 ? (
                    <img src={spot.photos[0]} alt={spot.name} className="h-full w-full object-cover" />
                ) : (
                    <div className="h-full w-full bg-slate-900 flex items-center justify-center">
                        <MapPin size={64} className="text-slate-800" />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-deep via-transparent to-black/40" />

                {/* Navigation Actions */}
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
                    <button
                        onClick={onBack}
                        className="h-10 w-10 glass-dark rounded-xl flex items-center justify-center text-white active:scale-95 transition-all"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button className="h-10 w-10 glass-dark rounded-xl flex items-center justify-center text-white active:scale-95 transition-all">
                        <MoreHorizontal size={20} />
                    </button>
                </div>

                {/* Spot Info Header */}
                <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="bg-primary-gold text-black text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                            {spot.type}
                        </span>
                        <div className="flex items-center gap-0.5 text-primary-gold">
                            <Star size={10} fill="currentColor" />
                            <span className="text-[10px] font-bold">{spot.rating}.0</span>
                        </div>
                    </div>
                    <h1 className="text-3xl font-black text-white tracking-tight uppercase leading-none drop-shadow-xl">
                        {spot.name}
                    </h1>
                    <div className="flex items-center gap-1 mt-2 text-slate-300 text-xs font-medium">
                        <MapPin size={12} className="text-primary-blue" />
                        <span>{spot.location.lat.toFixed(4)}, {spot.location.lng.toFixed(4)}</span>
                    </div>
                </div>
            </div>

            <div className="px-6 -mt-4 relative z-10 flex flex-col gap-6">
                {/* Quick Stats Grid */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="glass-card flex flex-col items-center justify-center py-4 bg-white/[0.03]">
                        <Fish size={18} className="text-primary-gold mb-1" />
                        <span className="text-lg font-bold text-white leading-none">12</span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Catches</span>
                    </div>
                    <div className="glass-card flex flex-col items-center justify-center py-4 bg-white/[0.03]">
                        <Clock size={18} className="text-primary-blue mb-1" />
                        <span className="text-lg font-bold text-white leading-none">4h</span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Avg Time</span>
                    </div>
                    <div className="glass-card flex flex-col items-center justify-center py-4 bg-white/[0.03]">
                        <Layers size={18} className="text-primary-mist mb-1" />
                        <span className="text-lg font-bold text-white leading-none">Lake</span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Type</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                    <button className="btn-accent flex-1 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(229,193,0,0.3)]">
                        <Navigation size={18} />
                        <span>GET DIRECTIONS</span>
                    </button>
                    <button className="glass h-12 w-12 rounded-xl flex items-center justify-center text-primary-gold border-primary-gold/20">
                        <Star size={20} className={spot.isFavorite ? 'fill-primary-gold' : ''} />
                    </button>
                </div>

                {/* Spot Details */}
                <section>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[2px] mb-3 ml-1">About this Spot</h3>
                    <div className="glass rounded-2xl p-5 border-white/5 bg-white/[0.02]">
                        <p className="text-sm text-slate-400 leading-relaxed italic">
                            "{spot.notes || 'No description provided for this premium fishing location. Ideal for morning sessions and light tackle exploration.'}"
                        </p>
                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary-blue/10">
                                    <Thermometer size={14} className="text-primary-blue" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase">Best Temp</p>
                                    <p className="text-sm font-bold text-white">65°F - 72°F</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary-gold/10">
                                    <Wind size={14} className="text-primary-gold" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase">Wind Pref</p>
                                    <p className="text-sm font-bold text-white">W/NW</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Species Breakdown */}
                <section>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[2px] mb-3 ml-1">Target Species</h3>
                    <div className="flex flex-wrap gap-2">
                        {spot.species.map(s => (
                            <div key={s} className="glass px-3 py-1.5 rounded-full border-white/10 flex items-center gap-2">
                                <div className="h-1.5 w-1.5 rounded-full bg-primary-gold" />
                                <span className="text-[10px] font-bold text-white uppercase tracking-wider">{s}</span>
                            </div>
                        ))}
                        <button className="glass h-7 w-7 rounded-full flex items-center justify-center text-slate-500 border-dashed border-white/20">
                            <span className="text-xs font-bold">+</span>
                        </button>
                    </div>
                </section>

                {/* Recent Activity Gallery */}
                <section>
                    <div className="flex items-center justify-between mb-3 px-1">
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[2px]">Recent Catches</h3>
                        <button className="text-[10px] font-bold text-primary-gold uppercase tracking-widest">View All</button>
                    </div>
                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="glass-card min-w-[140px] p-2 bg-white/[0.01]">
                                <div className="h-24 w-full rounded-xl bg-slate-800 mb-2 overflow-hidden flex items-center justify-center">
                                    <Camera size={20} className="text-slate-700" />
                                </div>
                                <p className="text-[10px] font-bold text-white truncate px-1 uppercase tracking-tight">Largemouth Bass</p>
                                <p className="text-[9px] text-slate-500 font-medium px-1 italic">2.4 lbs • 2 days ago</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};
