import React, { useState, useEffect, useMemo } from 'react';
import { FaShieldAlt, FaDollarSign, FaExclamationTriangle, FaPlus, FaTimes, FaFilter } from 'react-icons/fa';
import FinancialCard from '../components/FinancialCard';
import TransactionForm from '../components/TransactionForm';
import CategoryPill from '../components/CategoryPill';
import BudgetShield from '../components/BudgetShield';
import { initDB, query, saveDB } from '../utils/db';
import SpendingInsights from '../components/SpendingInsights';
import GoalTracker from '../components/GoalTracker';
import PredictiveAnalytics from '../components/PredictiveAnalytics';
import DataManagement from '../components/DataManagement';
import IntelligenceCenter from '../components/IntelligenceCenter';
import { processRecurring } from '../utils/recurring';
import { motion, AnimatePresence } from 'framer-motion';
import { notifyDrillSergeant } from '../components/DrillSergeantToasts';
import './Dashboard.css';



const BUDGET_LIMIT = 2000;

const Dashboard = () => {
    const [transactions, setTransactions] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [categories, setCategories] = useState({ expense: [], income: [] });
    const [showInsights, setShowInsights] = useState(true);
    const [metrics, setMetrics] = useState({
        safeToSpend: 0,
        monthlyPay: 0,
        totalIncome: 0,
        shieldStatus: 'active',
        shieldPercentage: 0
    });

    // Load initial data from SQLite
    useEffect(() => {
        const loadData = async () => {
            try {
                const db = await initDB();
                const txs = query('SELECT * FROM transactions WHERE is_deleted = 0 ORDER BY date DESC');
                const cats = query('SELECT * FROM categories');

                setTransactions(txs.map(t => ({
                    ...t,
                    company: t.merchant, // map DB field to UI field
                    amount: parseFloat(t.amount)
                })));

                setCategories({
                    expense: cats.filter(c => c.type === 'EXPENSE').map(c => ({ label: c.name, icon: c.icon })),
                    income: cats.filter(c => c.type === 'INCOME').map(c => ({ label: c.name, icon: c.icon }))
                });
            } catch (err) {
                console.error('Failed to load dashboard data:', err);
            }
        };
        loadData();
    }, []);

    // Recalculate metrics
    useEffect(() => {
        const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
        const expenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

        const safeToSpend = income - expenses; // Simplified for now
        const shieldPercentage = Math.min(100, Math.round((expenses / BUDGET_LIMIT) * 100));

        let status = 'active';
        if (shieldPercentage > 90) status = 'critical';
        else if (shieldPercentage > 70) status = 'warning';

        setMetrics({
            safeToSpend,
            monthlyPay: expenses,
            totalIncome: income,
            shieldStatus: status,
            shieldPercentage
        });

        saveDB(); // Persist changes
    }, [transactions]);

    const filteredTransactions = useMemo(() => {
        if (selectedCategory === 'All') return transactions;
        return transactions.filter(t => t.category === selectedCategory);
    }, [transactions, selectedCategory]);

    const dashboardCategories = useMemo(() => {
        const all = { label: 'All', icon: <FaFilter />, type: 'all' };
        const combined = [...categories.expense, ...categories.income];
        // Remove duplicates if any
        const unique = combined.filter((cat, index, self) =>
            index === self.findIndex((c) => c.label === cat.label)
        );
        return [all, ...unique];
    }, [categories]);

    const handleAddTransaction = (newTransaction) => {
        setTransactions(prev => [newTransaction, ...prev]);
        notifyDrillSergeant(newTransaction.type, `${newTransaction.company}: $${newTransaction.amount}`);
    };

    const deleteTransaction = (id) => {
        const deleted = transactions.find(t => t.id === id);
        setTransactions(prev => prev.filter(t => t.id !== id));
        if (deleted) {
            notifyDrillSergeant('warning', `DELETED ${deleted.company}. COVERING YOUR TRACKS?`);
        }
    };

    const getCurrentDate = () => {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const months = ['January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'];
        const now = new Date();
        return {
            day: days[now.getDay()],
            date: now.getDate(),
            month: months[now.getMonth()],
            year: now.getFullYear()
        };
    };

    const dateInfo = getCurrentDate();

    return (
        <motion.div
            className="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Header Widget */}
            <div className="dashboard-header">
                <div className="header-widget card-dark">
                    <div className="header-date">
                        <div className="date-day">{dateInfo.day}</div>
                        <div className="date-number">{dateInfo.date}</div>
                        <div className="date-alert" style={{ background: 'rgba(34, 197, 94, 0.1)', borderLeft: '3px solid var(--growth-green)' }}>
                            <FaShieldAlt className="alert-icon" style={{ color: 'var(--growth-green)' }} />
                            <div>
                                <div className="alert-title">MES Budget Shield</div>
                                <div className="alert-subtitle">Automated wealth protection active</div>
                            </div>
                        </div>
                    </div>

                    <div className="header-center">
                        <BudgetShield
                            status={metrics.shieldStatus}
                            percentage={metrics.shieldPercentage}
                            label="Monthly Budget Used"
                        />
                    </div>

                    <div className="header-calendar">
                        <div className="calendar-header">
                            <span>{dateInfo.year}</span>
                            <span>{dateInfo.month}</span>
                        </div>
                        <div className="calendar-grid">
                            <div className="calendar-day-header">Mo</div>
                            <div className="calendar-day-header">Tu</div>
                            <div className="calendar-day-header">We</div>
                            <div className="calendar-day-header">Th</div>
                            <div className="calendar-day-header">Fr</div>
                            <div className="calendar-day-header">Sa</div>
                            <div className="calendar-day-header">Su</div>

                            {[...Array(31)].map((_, i) => (
                                <div
                                    key={i}
                                    className={`calendar-day ${i + 1 === dateInfo.date ? 'today' : ''} ${[1, 8, 20, 28].includes(i + 1) ? 'has-event' : ''}`}
                                >
                                    {i + 1}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Financial Summary Cards */}
            <motion.div
                className="dashboard-summary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, staggerChildren: 0.1 }}
            >
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                    <FinancialCard
                        title="Safe-to-Spend"
                        amount={metrics.safeToSpend}
                        subtitle="What you can spend right now"
                        icon={<FaShieldAlt />}
                        variant="green"
                        actionLabel="Add Entry"
                        onAction={() => setIsModalOpen(true)}
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
                    <FinancialCard
                        title="Monthly Expenses"
                        amount={metrics.monthlyPay}
                        subtitle="Total outflows"
                        icon={<FaDollarSign />}
                        variant="default"
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
                    <FinancialCard
                        title="Total Income"
                        amount={metrics.totalIncome}
                        subtitle="Confirmed inflows"
                        icon={<FaDollarSign style={{ color: 'var(--accent-mint-deep)' }} />}
                        variant="default"
                    />
                </motion.div>
            </motion.div>

            {/* Intelligence Command Center - Feature Prominently */}
            <IntelligenceCenter onDataRefresh={() => setTransactions(getTransactions())} />

            {/* Spending Insights Section */}
            {showInsights && (
                <>
                    <SpendingInsights
                        transactions={transactions}
                        categories={categories}
                    />
                    <PredictiveAnalytics
                        transactions={transactions}
                        budgetLimit={BUDGET_LIMIT}
                    />
                    <GoalTracker
                        transactions={transactions}
                    />
                </>
            )}

            {/* Transaction Table */}
            <div className="dashboard-transactions">
                <div className="transactions-header-row">
                    <div className="transactions-header">
                        <h3>Recent Transactions</h3>
                        <div className="header-controls">
                            <label className="automate-toggle">
                                <span>Automate Insights</span>
                                <input
                                    type="checkbox"
                                    checked={showInsights}
                                    onChange={(e) => setShowInsights(e.target.checked)}
                                />
                            </label>
                            <button className="btn btn-primary btn-sm" onClick={() => setIsModalOpen(true)}>
                                <FaPlus /> Add
                            </button>
                        </div>
                    </div>

                    <div className="category-filters">
                        {dashboardCategories.map(cat => (
                            <CategoryPill
                                key={cat.label}
                                label={cat.label}
                                icon={cat.icon}
                                type={cat.type || (categories.income.some(c => c.label === cat.label) ? 'income' : 'expense')}
                                active={selectedCategory === cat.label}
                                onClick={() => setSelectedCategory(cat.label)}
                            />
                        ))}
                    </div>
                </div>

                <div className="transactions-table">
                    <div className="table-header">
                        <div className="table-col">Company</div>
                        <div className="table-col">Billing</div>
                        <div className="table-col">Amount</div>
                        <div className="table-col">Category</div>
                        <div className="table-col">Plan</div>
                        <div className="table-col">Status</div>
                        <div className="table-col"></div>
                    </div>

                    <div className="table-body">
                        <AnimatePresence mode="popLayout">
                            {filteredTransactions.length === 0 ? (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="empty-state"
                                >
                                    No transactions match the selected filter.
                                </motion.div>
                            ) : (
                                filteredTransactions.map(transaction => (
                                    <motion.div
                                        key={transaction.id}
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="table-row"
                                    >
                                        <div className="table-col company">
                                            <span className="company-logo">{transaction.logo || '💼'}</span>
                                            <span className="company-name">{transaction.company}</span>
                                        </div>
                                        <div className="table-col">{transaction.billing}</div>
                                        <div className="table-col amount" style={{ color: transaction.type === 'income' ? 'var(--growth-green)' : 'var(--text-primary)' }}>
                                            {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                        </div>
                                        <div className="table-col">{transaction.category || 'Other'}</div>
                                        <div className="table-col">{transaction.plan}</div>
                                        <div className="table-col">
                                            <span className={`badge badge-${transaction.status}`}>
                                                {transaction.status}
                                            </span>
                                        </div>
                                        <div className="table-col">
                                            <button className="btn-menu" onClick={() => deleteTransaction(transaction.id)} title="Delete">
                                                <FaTimes />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Data Systems Section */}
            <DataManagement />

            <TransactionForm
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddTransaction}
            />
        </motion.div>
    );
};

export default Dashboard;
