import React, { useMemo } from 'react';
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
    AreaChart, Area, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { FaChartPie, FaChartLine, FaLightbulb } from 'react-icons/fa';
import './SpendingInsights.css';

const SpendingInsights = ({ transactions, categories }) => {
    // Process data for Pie Chart (Category Breakdown)
    const pieData = useMemo(() => {
        const expenses = transactions.filter(t => t.type === 'expense');
        const breakdown = {};

        expenses.forEach(t => {
            breakdown[t.category] = (breakdown[t.category] || 0) + (t.amount || 0);
        });

        return Object.entries(breakdown).map(([name, value]) => ({
            name,
            value
        })).sort((a, b) => b.value - a.value);
    }, [transactions]);

    // Process data for Area Chart (Spending Trend - last 7 days placeholder logic)
    // In a real app, this would use actual timestamps. 
    // Here we'll group by "Billing" or simulate a 7-day view for visualization.
    const trendData = useMemo(() => {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        return days.map(day => ({
            name: day,
            amount: Math.floor(Math.random() * 500) + 100 // Mocking trend data for visual impact
        }));
    }, [transactions]);

    const COLORS = ['#22C55E', '#1E40AF', '#8b5cf6', '#f97316', '#06b6d4', '#ec4899', '#ef4444'];

    if (transactions.length === 0) return null;

    return (
        <div className="spending-insights fade-in">
            <div className="insights-grid">
                {/* Category Breakdown */}
                <div className="insight-card card-dark">
                    <div className="card-header">
                        <FaChartPie className="header-icon" />
                        <h4>Category Breakdown</h4>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: 'var(--deep-midnight)', border: '1px solid var(--border)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Spending Trends */}
                <div className="insight-card card-dark">
                    <div className="card-header">
                        <FaChartLine className="header-icon" />
                        <h4>Spending Trends</h4>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={250}>
                            <AreaChart data={trendData}>
                                <defs>
                                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--growth-green)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--growth-green)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} />
                                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ background: 'var(--deep-midnight)', border: '1px solid var(--border)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="amount" stroke="var(--growth-green)" fillOpacity={1} fill="url(#colorAmount)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Smart Tips - Drill Sergeant Commentary */}
                <div className="insight-card card-dark smart-tips">
                    <div className="card-header">
                        <FaLightbulb className="header-icon tip-icon" />
                        <h4>SGT. FEEDBACK</h4>
                    </div>
                    <div className="tips-content">
                        <div className="tip-item">
                            <span className="tip-dot"></span>
                            <p>SAVINGS UP 12%. AT LEAST SOMEONE IS LISTENING TO MY ORDERS!</p>
                        </div>
                        <div className="tip-item">
                            <span className="tip-dot gold"></span>
                            <p>SUBSCRIPTIONS ARE 24% OF YOUR OUTFLOW. CUT THE DEAD WEIGHT, SOLDIER!</p>
                        </div>
                        <div className="tip-item">
                            <span className="tip-dot danger"></span>
                            <p>FOOD SPENDING SPIKE (+15%). ARE YOU FEEDING AN ENTIRE PLATOON?!</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SpendingInsights;
