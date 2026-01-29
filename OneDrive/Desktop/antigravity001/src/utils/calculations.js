/**
 * Financial calculation engine for Phase 7
 */

export const calculateFinancialHealth = (transactions, budgetLimit, goals) => {
    const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);

    // 1. Budget Adherence Score (40%)
    const budgetUtilization = Math.min(100, (expenses / budgetLimit) * 100);
    const budgetScore = Math.max(0, 100 - budgetUtilization);

    // 2. Savings Rate Score (40%)
    const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
    const savingsScore = Math.min(100, Math.max(0, savingsRate * 3)); // 33% savings rate is a perfect score

    // 3. Goal Progress Score (20%)
    const goalScore = goals.length > 0
        ? goals.reduce((acc, g) => acc + (Math.min(100, (income - expenses) / g.target * 100)), 0) / goals.length
        : 100;

    const weightedScore = (budgetScore * 0.4) + (savingsScore * 0.4) + (goalScore * 0.2);

    return {
        score: Math.round(weightedScore),
        status: weightedScore > 80 ? 'Excellent' : weightedScore > 60 ? 'Good' : weightedScore > 40 ? 'Fair' : 'Critical',
        details: { budgetUtilization, savingsRate, goalScore }
    };
};

export const getPredictiveInsights = (transactions, budgetLimit) => {
    const today = new Date();
    const dayOfMonth = today.getDate();
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();

    // Expenses so far this month (mock filtering logic for "this month")
    const currentMonthExpenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

    const dailyAverage = currentMonthExpenses / dayOfMonth;
    const projection = dailyAverage * daysInMonth;
    const variance = projection - budgetLimit;

    return {
        dailyAverage,
        projection,
        variance,
        isOverBudget: projection > budgetLimit,
        recommendation: projection > budgetLimit
            ? `Reduce daily spending by $${((projection - budgetLimit) / (daysInMonth - dayOfMonth)).toFixed(2)} to stay within limit.`
            : "You're on track to stay under budget. Any extra surplus can be allocated to goals."
    };
};
