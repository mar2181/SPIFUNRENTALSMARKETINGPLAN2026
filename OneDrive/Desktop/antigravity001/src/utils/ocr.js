import { createWorker } from 'tesseract.js';

/**
 * OCR Utility for extracting financial data from images
 */
export const processReceipt = async (imageFile) => {
    const worker = await createWorker('eng');

    try {
        const { data: { text } } = await worker.recognize(imageFile);
        await worker.terminate();

        return parseReceiptText(text);
    } catch (err) {
        console.error('OCR Error:', err);
        await worker.terminate();
        throw err;
    }
};

/**
 * Basic parsing logic to extract amounts and vendors from raw text
 */
const parseReceiptText = (text) => {
    const lines = text.split('\n');
    let amount = 0;
    let company = '';

    // 1. Extract Amount (Looking for things like $12.34 or Total: 12.34)
    const amountRegex = /(?:total|amount|sum|net|gross)[\s:]*[$€£]?\s*(\d+[.,]\d{2})/i;
    const fallbackAmountRegex = /[$€£]\s*(\d+[.,]\d{2})/;

    const amountMatch = text.match(amountRegex) || text.match(fallbackAmountRegex);
    if (amountMatch) {
        amount = parseFloat(amountMatch[1].replace(',', '.'));
    }

    // 2. Extract Company (Usually the first non-empty line)
    const filteredLines = lines.map(l => l.trim()).filter(l => l.length > 2 && !/\d/.test(l[0]));
    if (filteredLines.length > 0) {
        company = filteredLines[0];
    }

    // 3. Extract Category (Heuristic-based)
    let category = 'Shopping';
    const lowerText = text.toLowerCase();
    if (lowerText.includes('restaurant') || lowerText.includes('cafe') || lowerText.includes('food') || lowerText.includes('dine')) {
        category = 'Food & Dining';
    } else if (lowerText.includes('taxi') || lowerText.includes('uber') || lowerText.includes('fuel') || lowerText.includes('gas')) {
        category = 'Transport';
    } else if (lowerText.includes('rent') || lowerText.includes('utility') || lowerText.includes('electric')) {
        category = 'Housing';
    }

    return {
        company: company || 'New Entry',
        amount: amount || 0,
        category,
        rawText: text // Useful for debugging
    };
};
