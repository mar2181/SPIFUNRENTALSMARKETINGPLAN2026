import React from 'react';
import { motion } from 'framer-motion';
import { Target, Award, BarChart as BarChartIcon } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';

const COLORS = ['#E5C100', '#1A73E8', '#0A47A8', '#F899FA', '#FF6B35'];

export const Analytics: React.FC = () => {
    const catches = useLiveQuery(() => db.catches.toArray()) || [];

    // Data processing for charts
    const speciesData = catches.reduce((acc: any[], curr) => {
        const existing = acc.find(a => a.name === curr.species);
        if (existing) existing.value++;
        else acc.push({ name: curr.species, value: 1 });
        return acc;
    }, []);

    const monthlyData = [
        { name: 'Aug', catches: 4 },
        { name: 'Sep', catches: 7 },
        { name: 'Oct', catches: 5 },
        { name: 'Nov', catches: 8 },
        { name: 'Dec', catches: 3 },
        { name: 'Jan', catches: catches.length },
    ];

    const stats = [
        { label: 'Avg Weight', value: catches.length ? (catches.reduce((a, b) => a + b.weight, 0) / catches.length).toFixed(1) + ' lbs' : '0 lbs', icon: Target, color: 'text-primary-blue' },
        { label: 'Success Rate', value: '78%', icon: Award, color: 'text-primary-gold' },
    ];

    return (
        <div className="flex flex-col gap-8 pb-32 pt-6 px-6">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">Analytics</h1>
                    <p className="text-slate-400 text-sm">Deep insights into your performance</p>
                </div>
                <div className="glass flex h-12 w-12 items-center justify-center rounded-2xl border-white/5">
                    <BarChartIcon className="text-primary-gold" />
                </div>
            </header>

            {/* KPI Tiles */}
            <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-4 flex flex-col gap-2"
                    >
                        <div className={`p-2 w-fit rounded-lg bg-white/5 ${stat.color}`}>
                            <stat.icon size={18} />
                        </div>
                        <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
                        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider font-inter">{stat.label}</span>
                    </motion.div>
                ))}
            </div>

            {/* Monthly Trend Chart */}
            <section className="flex flex-col gap-4">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Catch Trends</h3>
                <div className="glass-card h-64 p-4 pr-6">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={monthlyData}>
                            <defs>
                                <linearGradient id="colorCatches" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#1A73E8" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#1A73E8" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#64748b', fontSize: 10 }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#64748b', fontSize: 10 }}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(5, 46, 61, 0.9)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '12px',
                                    backdropFilter: 'blur(10px)'
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="catches"
                                stroke="#1A73E8"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorCatches)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </section>

            {/* Species Distribution Chart */}
            <section className="flex flex-col gap-4">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Species Diversity</h3>
                <div className="glass-card h-72 flex flex-col items-center justify-center p-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={speciesData.length > 0 ? speciesData : [{ name: 'No data', value: 1 }]}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {speciesData.map((_entry: any, index: number) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(255,255,255,0.1)" />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(5, 46, 61, 0.9)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '12px'
                                }}
                            />
                            <Legend verticalAlign="bottom" height={36} wrapperStyle={{ paddingTop: '20px', fontSize: '10px' }} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </section>

            {/* Success Metrics */}
            <section className="flex flex-col gap-3">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Performance Benchmarks</h3>
                <div className="flex flex-col gap-2">
                    {[
                        { label: 'Cloudy Success', value: 85, color: 'bg-primary-gold' },
                        { label: 'Morning Peak', value: 92, color: 'bg-primary-blue' },
                    ].map((item) => (
                        <div key={item.label} className="glass p-4 rounded-2xl border-white/5">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs font-bold text-slate-200">{item.label}</span>
                                <span className="text-xs font-bold text-gold">{item.value}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${item.value}%` }}
                                    transition={{ duration: 1, ease: 'easeOut' }}
                                    className={`h-full ${item.color} shadow-[0_0_8px_rgba(229,193,0,0.5)]`}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};
