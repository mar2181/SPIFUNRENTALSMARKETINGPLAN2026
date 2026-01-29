/**
 * Multi-Modal Ingestion Utility
 * Consolidates parsing logic for OCR/PDF text, manual commands, and voice-to-text.
 */

export const parseIngestionText = (text) => {
    const transactions = [];
    const now = new Date();

    // 1. Natural Language Patterns
    // e.g. "Spent $12.50 at Starbucks today"
    // e.g. "I paid $40 for gas yesterday"
    const naturalRegex = /(?:spent|paid|bought|cost|at)\s+([\$]?\s*\d+[.,]\d{2})\s+(?:at|for|from|to)\s+([A-Za-z0-9\s'&#.\-]{3,30})(?:\s+(today|yesterday|on\s+[A-Z][a-z]{2}\s+\d{1,2}))?/gi;

    // 2. Standard Transaction Patterns (from pdf.js)
    const standardRegex = /(\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?|[A-Z]{3,9}\s+\d{1,2},?\s*(?:\d{4})?)\s+([A-Za-z0-9\s'&#.\-]{3,50})\s+([\-]?\$?\s*\d+[.,]\d{2})/gi;

    // 3. Cash App / Venmo Patterns
    const mobileAppRegex = /([A-Z][a-z]{2}\s+\d{1,2},?\s+\d{4}|Today|Yesterday).*?(?:Card Purchase|Payment from|Payment to|Received|Sent|Cash Out).*?([A-Za-z0-9\s'&#.\-]{3,40})\s+([\-]?\$?\s*\d+[.,]\d{2})/gi;

    let match;

    // Process Natural Language
    while ((match = naturalRegex.exec(text)) !== null) {
        addTransaction(transactions, match[3] || 'today', match[2], match[1]);
    }

    // Process Standard
    while ((match = standardRegex.exec(text)) !== null) {
        addTransaction(transactions, match[1], match[2], match[3]);
    }

    // Process Mobile Apps
    while ((match = mobileAppRegex.exec(text)) !== null) {
        addTransaction(transactions, match[1], match[2], match[3]);
    }

    // Deduplicate
    const seen = new Set();
    return transactions.filter(t => {
        const key = `${t.date}-${t.merchant}-${t.amount}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
};

const addTransaction = (list, dateStr, merchant, amountStr) => {
    const rawAmount = amountStr.replace(/[$\s,]/g, (match) => match === ',' ? '.' : '');
    const amount = Math.abs(parseFloat(rawAmount));
    const isExpense = parseFloat(rawAmount) < 0 || amountStr.includes('-');

    let merchantClean = merchant.trim().replace(/^at\s+/i, '').replace(/^for\s+/i, '');
    let finalDate = dateStr.trim();

    // Handle relative dates
    if (finalDate.toLowerCase().includes('today')) {
        const d = new Date();
        finalDate = `${d.toLocaleString('default', { month: 'short' })} ${d.getDate()}, ${d.getFullYear()}`;
    } else if (finalDate.toLowerCase().includes('yesterday')) {
        const d = new Date();
        d.setDate(d.getDate() - 1);
        finalDate = `${d.toLocaleString('default', { month: 'short' })} ${d.getDate()}, ${d.getFullYear()}`;
    } else if (finalDate.match(/^[A-Z][a-z]{2}\s+\d{1,2}$/i)) {
        finalDate = `${finalDate}, ${new Date().getFullYear()}`;
    }

    if (merchantClean && !isNaN(amount)) {
        list.push({
            date: finalDate,
            merchant: capitalize(merchantClean),
            amount: amount,
            type: isExpense ? 'expense' : 'income',
            category: detectCategory(merchantClean)
        });
    }
};

const capitalize = (str) => {
    return str.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

const detectCategory = (merchant) => {
    const m = merchant.toLowerCase();
    if (m.includes('mcdonald') || m.includes('starbucks') || m.includes('burger') || m.includes('taco') || m.includes('food') || m.includes('eat')) return 'Food & Dining';
    if (m.includes('uber') || m.includes('lyft') || m.includes('gas') || m.includes('fuel') || m.includes('shell')) return 'Transport';
    if (m.includes('netflix') || m.includes('amazon') || m.includes('apple') || m.includes('store') || m.includes('shop')) return 'Shopping & Subs';
    if (m.includes('salary') || m.includes('payroll') || m.includes('deposit')) return 'Income';
    return 'Other';
};
