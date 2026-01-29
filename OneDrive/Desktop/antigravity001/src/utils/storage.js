/**
 * Simple storage utility for the MES Budget APP
 */

const STORAGE_KEYS = {
    TRANSACTIONS: 'mes_transactions_v1',
    USER_SETTINGS: 'mes_user_settings_v1',
    CATEGORIES: 'mes_categories_v1',
    GOALS: 'mes_goals_v1',
    RECURRING: 'mes_recurring_v1'
};

const DEFAULT_CATEGORIES = {
    expense: [
        { label: 'Subscriptions', icon: '💼', color: 'var(--royal-blue)' },
        { label: 'Food & Dining', icon: '🍽️', color: '#f97316' },
        { label: 'Transport', icon: '🚗', color: '#06b6d4' },
        { label: 'Housing', icon: '🏠', color: '#8b5cf6' },
        { label: 'Utilities', icon: '⚡', color: '#eab308' },
        { label: 'Shopping', icon: '🛍️', color: '#ec4899' },
        { label: 'Healthcare', icon: '🏥', color: '#ef4444' },
    ],
    income: [
        { label: 'Salary', icon: '💰', color: 'var(--growth-green)' },
        { label: 'Freelance', icon: '💻', color: '#10b981' },
        { label: 'Investments', icon: '📈', color: '#3b82f6' },
        { label: 'Gifts', icon: '🎁', color: '#f43f5e' },
    ]
};

export const getTransactions = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
        return data ? JSON.parse(data) : [];
    } catch (err) {
        console.error('Error reading transactions from storage:', err);
        return [];
    }
};

export const saveTransactions = (transactions) => {
    try {
        localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    } catch (err) {
        console.error('Error saving transactions to storage:', err);
    }
};

export const getCategories = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
        return data ? JSON.parse(data) : DEFAULT_CATEGORIES;
    } catch (err) {
        console.error('Error reading categories from storage:', err);
        return DEFAULT_CATEGORIES;
    }
};

export const saveCategories = (categories) => {
    try {
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    } catch (err) {
        console.error('Error saving categories to storage:', err);
    }
};

export const getGoals = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.GOALS);
        return data ? JSON.parse(data) : [];
    } catch (err) {
        console.error('Error reading goals from storage:', err);
        return [];
    }
};

export const saveGoals = (goals) => {
    try {
        localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
    } catch (err) {
        console.error('Error saving goals to storage:', err);
    }
};

export const getRecurringTransactions = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.RECURRING);
        return data ? JSON.parse(data) : [];
    } catch (err) {
        console.error('Error reading recurring from storage:', err);
        return [];
    }
};

export const saveRecurringTransactions = (recurring) => {
    try {
        localStorage.setItem(STORAGE_KEYS.RECURRING, JSON.stringify(recurring));
    } catch (err) {
        console.error('Error saving recurring to storage:', err);
    }
};

export const clearAllData = () => {
    localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
    localStorage.removeItem(STORAGE_KEYS.USER_SETTINGS);
    localStorage.removeItem(STORAGE_KEYS.CATEGORIES);
    localStorage.removeItem(STORAGE_KEYS.GOALS);
    localStorage.removeItem(STORAGE_KEYS.RECURRING);
};
