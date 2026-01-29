import * as pdfjs from 'pdfjs-dist';

// Set worker src for pdfjs
pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

/**
 * PDF/File Utility for extracting transactions from bank statements
 */
export const processStatementFile = async (file) => {
    const fileName = file.name.toLowerCase();

    if (fileName.endsWith('.pdf')) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;

        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + '\n';
        }
        return parseStatementText(fullText);
    } else {
        // Handle .txt, .csv, and other plain text formats
        const text = await file.text();
        return parseStatementText(text);
    }
};

/**
 * Parses bank statement text for transaction patterns
 * Looking for: [Date] [Description] [Amount]
 */
export const parseStatementText = (text) => {
    const transactions = [];
    const now = new Date();
    const currentYear = now.getFullYear();

    // Standard Pattern: 01/21/2026 MCDONALDS 45.00 or JAN 21 AMAZON -12.99
    const standardRegex = /(\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?|[A-Z]{3,9}\s+\d{1,2},?\s*(?:\d{4})?)\s+([A-Za-z0-9\s'&#.\-]{3,50})\s+([\-]?\$?\s*\d+[.,]\d{2})/gi;

    // Cash App specific multi-line or single-line pattern
    // e.g. "Jan 21, 2026 at 4:32 PM Card Purchase McDonald's -$12.34"
    const cashAppRegex = /([A-Z][a-z]{2}\s+\d{1,2},?\s+\d{4}|Today|Yesterday).*?(?:Card Purchase|Payment from|Payment to|Received|Sent|Cash Out).*?([A-Za-z0-9\s'&#.\-]{3,40})\s+([\-]?\$?\s*\d+[.,]\d{2})/gi;

    // Flexible Cash App Pattern (often seen in quick mobile copy)
    // Vendor -$12.34 Jan 20
    const flexibleRegex = /([A-Za-z0-9\s'&#.\-]{3,30})\s+([\-]\$?\s*\d+[.,]\d{2})\s+([A-Z][a-z]{2}\s+\d{1,2}|Today|Yesterday)/gi;

    // CSV Line Pattern: "2026-01-21","Starbucks","-5.50"
    const csvRegex = /(?:^|\n)(?:"?([^",\n]+)"?)[,\t](?:"?([^",\n]+)"?)[,\t](?:"?([\-]?\$?\s*\d+[.,]\d{2})"?)/gm;

    let match;

    // Try Cash App patterns first (more specific)
    while ((match = cashAppRegex.exec(text)) !== null) {
        addTransaction(transactions, match[1], match[2], match[3]);
    }

    // Try Flexible patterns
    while ((match = flexibleRegex.exec(text)) !== null) {
        addTransaction(transactions, match[3], match[1], match[2]);
    }

    // Try standard patterns
    while ((match = standardRegex.exec(text)) !== null) {
        addTransaction(transactions, match[1], match[2], match[3]);
    }

    // Try CSV patterns
    while ((match = csvRegex.exec(text)) !== null) {
        addTransaction(transactions, match[1], match[2], match[3]);
    }

    // Filter duplicates (simple check by date, company, amount)
    const seen = new Set();
    return transactions.filter(t => {
        const key = `${t.date}-${t.company}-${t.amount}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
};

const addTransaction = (list, dateStr, company, amountStr) => {
    const amount = parseFloat(amountStr.replace(/[$\s,]/g, (match) => match === ',' ? '.' : ''));
    let companyClean = company.trim().replace(/^at\s+/i, '');
    let finalDate = dateStr.trim();

    // Handle relative dates
    if (finalDate.toLowerCase() === 'today') {
        const d = new Date();
        finalDate = `${d.toLocaleString('default', { month: 'short' })} ${d.getDate()}, ${d.getFullYear()}`;
    } else if (finalDate.toLowerCase() === 'yesterday') {
        const d = new Date();
        d.setDate(d.getDate() - 1);
        finalDate = `${d.toLocaleString('default', { month: 'short' })} ${d.getDate()}, ${d.getFullYear()}`;
    } else if (finalDate.match(/^[A-Z][a-z]{2}\s+\d{1,2}$/i)) {
        // Handle "Jan 21" format by adding current year
        finalDate = `${finalDate}, ${new Date().getFullYear()}`;
    }

    // Skip obviously wrong matches (like "at 4:32 PM")
    if (companyClean.toLowerCase().includes(' pm') || companyClean.toLowerCase().includes(' am')) return;

    if (companyClean && !isNaN(amount)) {
        list.push({
            date: finalDate,
            company: capitalize(companyClean),
            amount: Math.abs(amount),
            type: amount < 0 || amountStr.includes('-') ? 'expense' : 'income',
            category: detectCategory(companyClean)
        });
    }
};

const capitalize = (str) => {
    return str.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

const detectCategory = (company) => {
    const co = company.toLowerCase();
    if (co.includes('mcdonald') || co.includes('starbucks') || co.includes('uber eats') || co.includes('doordash')) return 'Food & Dining';
    if (co.includes('uber') || co.includes('lyft') || co.includes('shell') || co.includes('gas') || co.includes('chevron')) return 'Transport';
    if (co.includes('rent') || co.includes('landlord') || co.includes('mortgage')) return 'Housing';
    if (co.includes('netflix') || co.includes('spotify') || co.includes('apple') || co.includes('cloud') || co.includes('disney')) return 'Subscriptions';
    if (co.includes('salary') || co.includes('payroll') || co.includes('venmo') || co.includes('cash app')) return 'Income';
    return 'Other';
};
