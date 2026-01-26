import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Wind, Thermometer, Moon, Sun, TrendingUp, MapPin } from 'lucide-react';
import logo from '../assets/logo.png';
import { fetchWeather, calculateFishingScore, type WeatherData } from '../services/weather';
import { getSolunarData, type SolunarData } from '../services/solunar';

export const Dashboard: React.FC<{ onNavigate?: (tab: string) => void }> = ({ onNavigate }) => {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [solunar, setSolunar] = useState<SolunarData | null>(null);
    const [score, setScore] = useState(0);

    useEffect(() => {
        const initData = async () => {
            // Default to Austin coords for demo
            const lat = 30.2672;
            const lng = -97.7431;

            const wData = await fetchWeather(lat, lng);
            const sData = getSolunarData(lat, lng);

            setWeather(wData);
            setSolunar(sData);
            setScore(calculateFishingScore(wData));
        };
        initData();
    }, []);

    return (
        <div className="flex flex-col gap-8 pb-32 pt-6">
            {/* Header */}
            <header className="flex items-center justify-between px-6">
                <div className="flex items-center gap-4">
                    <img src={logo} alt="Pelagic Heaven Logo" className="h-14 w-14 object-contain" />
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-gold">Pelagic Heaven</h1>
                        <p className="text-slate-400 text-xs">{weather?.city || 'Premium Engine'} • {new Date().toLocaleDateString([], { month: 'short', day: 'numeric' })}</p>
                    </div>
                </div>
                <button
                    onClick={() => onNavigate?.('analytics')}
                    className="glass flex h-12 w-12 items-center justify-center rounded-2xl border-primary-gold/20 text-primary-gold hover:bg-gold/10 transition-colors"
                >
                    <TrendingUp size={20} />
                </button>
            </header>

            {/* Fishing Score Widget */}
            <section className="px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card flex flex-col gap-6 bg-white/[0.03]"
                >
                    <div className="flex items-center justify-between">
                        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-[2px]">Daily Success Index</h2>
                        <span className={`rounded-full px-3 py-1 text-[10px] font-black tracking-widest ${score > 7 ? 'bg-primary-gold/20 text-primary-gold' : 'bg-slate-500/20 text-slate-400'
                            }`}>
                            {score > 8 ? 'EXCELLENT' : score > 6 ? 'GOOD' : 'FAIR'}
                        </span>
                    </div>
                    #
                    <div className="flex items-center gap-10">
                        <div className="relative flex h-28 w-28 items-center justify-center">
                            <svg className="h-full w-full rotate-[-90deg]">
                                <circle
                                    cx="56"
                                    cy="56"
                                    r="48"
                                    fill="none"
                                    stroke="rgba(255,255,255,0.03)"
                                    strokeWidth="10"
                                />
                                <motion.circle
                                    cx="56"
                                    cy="56"
                                    r="48"
                                    fill="none"
                                    stroke="var(--color-primary-gold)"
                                    strokeWidth="10"
                                    strokeDasharray="301.6"
                                    initial={{ strokeDashoffset: 301.6 }}
                                    animate={{ strokeDashoffset: 301.6 - (301.6 * (score / 10)) }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    strokeLinecap="round"
                                    className="drop-shadow-[0_0_12px_rgba(229,193,0,0.6)]"
                                />
                            </svg>
                            <div className="absolute flex flex-col items-center">
                                <span className="text-3xl font-black text-white tracking-tighter leading-none">{score.toFixed(1)}</span>
                                <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest mt-1">INDEX</span>
                            </div>
                        </div>

                        <div className="grid flex-1 grid-cols-2 gap-y-4 gap-x-6">
                            <div className="flex items-center gap-3">
                                <Thermometer size={16} className="text-primary-blue" />
                                <div className="flex flex-col">
                                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Air Temp</span>
                                    <span className="text-sm font-black text-white">{weather?.temp.toFixed(0)}°F</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Wind size={16} className="text-primary-blue" />
                                <div className="flex flex-col">
                                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Wind VEL</span>
                                    <span className="text-sm font-black text-white">{weather?.windSpeed.toFixed(0)} mph</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Cloud size={16} className="text-primary-blue" />
                                <div className="flex flex-col">
                                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Sky COND</span>
                                    <span className="text-sm font-black text-white">Prly Cldy</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <TrendingUp size={16} className="text-primary-blue" />
                                <div className="flex flex-col">
                                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Pressure</span>
                                    <span className="text-sm font-black text-white">{weather?.pressure.toFixed(0)} mb</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Solunar Widget */}
            <section className="px-6">
                <h3 className="mb-3 text-xs font-bold text-slate-500 uppercase tracking-[2px] ml-1">Solunar Intelligence</h3>
                <div className="grid grid-cols-2 gap-4">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass rounded-2xl p-5 border-white/5 bg-white/[0.02]"
                    >
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Major Peak</span>
                            <Sun size={14} className="text-primary-gold" />
                        </div>
                        <p className="text-xl font-black text-white tracking-tight">{solunar?.majorPeak || '--:--'}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Duration: 2h</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass rounded-2xl p-5 border-white/5 bg-white/[0.02]"
                    >
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Moon Phase</span>
                            <Moon size={14} className="text-primary-blue" />
                        </div>
                        <p className="text-xl font-black text-white tracking-tight truncate">{solunar?.moonPhase || '---'}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">{solunar?.moonIllumination}% Illumination</p>
                    </motion.div>
                </div>
            </section>

            {/* Recent Catches */}
            <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between px-6">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[2px]">Recent Catches</h3>
                    <button className="text-primary-gold text-[10px] font-bold uppercase tracking-widest">VIEW ALL</button>
                </div>
                <div className="flex gap-4 overflow-x-auto px-6 pb-4 no-scrollbar">
                    {[
                        {
                            id: 1,
                            species: 'Largemouth Bass',
                            location: 'Lake Travis',
                            time: 'Golden Hour',
                            size: '22.5"',
                            weight: '6.4 lbs',
                            img: 'file:///C:/Users/mario/.gemini/antigravity/brain/548c8b3a-3068-466a-a53d-d0c569c195fe/largemouth_bass_catch_1769424713223.png'
                        },
                        {
                            id: 2,
                            species: 'Rainbow Trout',
                            location: 'Guadalupe River',
                            time: 'Morning Mist',
                            size: '18.2"',
                            weight: '3.1 lbs',
                            img: 'file:///C:/Users/mario/.gemini/antigravity/brain/548c8b3a-3068-466a-a53d-d0c569c195fe/rainbow_trout_catch_1769424725679.png'
                        },
                        {
                            id: 3,
                            species: 'Red Drum',
                            location: 'Port Aransas',
                            time: 'High Tide',
                            size: '34.0"',
                            weight: '18.5 lbs',
                            img: 'file:///C:/Users/mario/.gemini/antigravity/brain/548c8b3a-3068-466a-a53d-d0c569c195fe/redfish_catch_ocean_1769424741309.png'
                        }
                    ].map((catchItem) => (
                        <motion.div
                            key={catchItem.id}
                            whileTap={{ scale: 0.98 }}
                            className="glass-card min-w-[300px] p-2 bg-white/[0.02]"
                        >
                            <div className="relative mb-3 h-40 w-full overflow-hidden rounded-xl bg-slate-800">
                                <img
                                    src={catchItem.img}
                                    alt={catchItem.species}
                                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                                    <span className="bg-primary-gold text-black rounded-lg px-2.5 py-1 text-[10px] font-black uppercase tracking-tighter">
                                        {catchItem.size}
                                    </span>
                                    <span className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-lg px-2.5 py-1 text-[10px] font-black uppercase tracking-tighter text-white">
                                        {catchItem.weight}
                                    </span>
                                </div>
                            </div>
                            <div className="px-3 pb-2">
                                <div className="flex items-center justify-between mb-0.5">
                                    <h4 className="font-black text-white text-lg uppercase tracking-tight leading-none">
                                        {catchItem.species}
                                    </h4>
                                    <span className="text-[10px] text-primary-gold font-bold uppercase">{catchItem.time}</span>
                                </div>
                                <p className="text-xs text-slate-500 font-medium flex items-center gap-1 uppercase tracking-widest italic">
                                    <MapPin size={10} className="text-primary-blue not-italic" />
                                    {catchItem.location}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};
