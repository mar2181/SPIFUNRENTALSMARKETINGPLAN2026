import { getTransactions, saveTransactions, getRecurringTransactions, saveRecurringTransactions } from './storage';

/**
 * Logic for processing recurring transactions
 */
export const processRecurring = () => {
    const transactions = getTransactions();
    const recurringTemplates = getRecurringTransactions();
    const now = new Date();
    let newTransactions = [];
    let templatesUpdated = false;

    const updatedTemplates = recurringTemplates.map(template => {
        const lastProcessed = new Date(template.lastProcessed || template.startDate);
        let nextDate = calculateNextDate(lastProcessed, template.frequency);

        while (nextDate <= now) {
            const newTx = {
                ...template,
                id: Date.now() + Math.random(),
                billing: 'Automated',
                status: 'completed', // Automated bills are usually marked as completed/scheduled
                date: nextDate.toISOString(),
                isRecurringInstance: true,
                templateId: template.id
            };

            // Avoid duplicates if already generated for this exact date/template (basic check)
            const exists = transactions.some(t =>
                t.templateId === template.id &&
                new Date(t.date).toDateString() === nextDate.toDateString()
            );

            if (!exists) {
                newTransactions.push(newTx);
            }

            template.lastProcessed = nextDate.toISOString();
            nextDate = calculateNextDate(nextDate, template.frequency);
            templatesUpdated = true;
        }

        return template;
    });

    if (newTransactions.length > 0) {
        saveTransactions([...newTransactions, ...transactions]);
    }

    if (templatesUpdated) {
        saveRecurringTransactions(updatedTemplates);
    }

    return newTransactions.length;
};

const calculateNextDate = (date, frequency) => {
    const next = new Date(date);
    if (frequency === 'Daily') next.setDate(next.getDate() + 1);
    else if (frequency === 'Weekly') next.setDate(next.getDate() + 7);
    else if (frequency === 'Monthly') next.setMonth(next.getMonth() + 1);
    else if (frequency === 'Yearly') next.setFullYear(next.getFullYear() + 1);
    return next;
};
