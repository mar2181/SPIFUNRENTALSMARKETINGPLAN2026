/**
 * Voice processing utility using Web Speech API
 */

export const startVoiceRecognition = (onResult, onError) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        onError('Speech recognition not supported in this browser.');
        return null;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const parsedData = parseVoiceTranscript(transcript);
        onResult({ transcript, ...parsedData });
    };

    recognition.onerror = (event) => {
        onError(event.error);
    };

    recognition.start();
    return recognition;
};

/**
 * Parses natural language transcript into transaction data
 * Example: "Spent 45 dollars at McDonalds for Food"
 */
const parseVoiceTranscript = (transcript) => {
    const text = transcript.toLowerCase();
    let amount = 0;
    let company = '';
    let category = 'Shopping';

    // 1. Extract Amount
    const amountMatch = text.match(/(\d+(?:\.\d{2})?)\s*(?:dollars|bucks|usd|euro)?/);
    if (amountMatch) {
        amount = parseFloat(amountMatch[1]);
    }

    // 2. Extract Company
    // Pattern: "at [Company]" or "[Company] for"
    const companyMatch = text.match(/(?:at|for|from)\s+([a-z0-9\s]+?)(?:\s+(?:for|on|at|today|yesterday|tomorrow)|$)/);
    if (companyMatch) {
        company = companyMatch[1].trim();
    }

    // 3. Extract Category
    const categories = [
        { name: 'Food & Dining', keywords: ['food', 'lunch', 'dinner', 'mcdonalds', 'restaurant', 'cafe', 'coffee'] },
        { name: 'Transport', keywords: ['taxi', 'uber', 'fuel', 'gas', 'bus', 'train', 'flight'] },
        { name: 'Housing', keywords: ['rent', 'electric', 'utility', 'water', 'internet'] },
        { name: 'Subscriptions', keywords: ['netflix', 'spotify', 'subscription', 'monthly bill'] },
        { name: 'Healthcare', keywords: ['doctor', 'pharmacy', 'medicine', 'hospital'] }
    ];

    for (const cat of categories) {
        if (cat.keywords.some(k => text.includes(k))) {
            category = cat.name;
            break;
        }
    }

    return {
        amount,
        company: company || 'Voice Entry',
        category
    };
};
