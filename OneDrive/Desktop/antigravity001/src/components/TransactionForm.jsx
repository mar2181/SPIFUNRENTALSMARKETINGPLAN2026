import React, { useState } from 'react';
import { FaTimes, FaPlus, FaCamera, FaSpinner, FaMicrophone, FaFilePdf, FaPaste } from 'react-icons/fa';
import { getCategories, saveCategories, getRecurringTransactions, saveRecurringTransactions } from '../utils/storage';
import { processReceipt } from '../utils/ocr';
import { startVoiceRecognition } from '../utils/voice';
import { processStatementFile, parseIngestionText } from '../utils/ingestion';
import { motion, AnimatePresence } from 'framer-motion';
import './TransactionForm.css';

const TransactionForm = ({ isOpen, onClose, onAdd }) => {
    const [categories, setCategories] = useState(() => getCategories());
    const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isImporting, setIsImporting] = useState(false);
    const [showQuickPaste, setShowQuickPaste] = useState(false);
    const [quickPasteText, setQuickPasteText] = useState('');
    const [transcript, setTranscript] = useState('');
    const [isRecurring, setIsRecurring] = useState(false);
    const [frequency, setFrequency] = useState('Monthly');
    const fileInputRef = React.useRef(null);
    const pdfInputRef = React.useRef(null);
    const recognitionRef = React.useRef(null);

    const [formData, setFormData] = useState({
        merchant: '',
        logo: '💼',
        billing: 'Today',
        amount: '',
        payingFor: '1 month',
        plan: 'Basic',
        category: 'Subscriptions',
        status: 'completed',
        type: 'expense'
    });

    if (!isOpen) return null;

    const handleScanReceipt = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsScanning(true);
        try {
            const result = await processReceipt(file);
            setFormData(prev => ({
                ...prev,
                merchant: result.company, // result from OCR utility might still use .company
                amount: result.amount.toString(),
                category: result.category,
                type: 'expense' // Receipts are usually expenses
            }));

            // If category changed, update logo
            const cat = categories.expense.find(c => c.label === result.category);
            if (cat) {
                setFormData(prev => ({ ...prev, logo: cat.icon }));
            }

        } catch (err) {
            alert('Could not scan receipt. Please enter manually.');
        } finally {
            setIsScanning(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const handleVoiceCommand = () => {
        if (isListening) {
            recognitionRef.current?.stop();
            setIsListening(false);
            return;
        }

        setIsListening(true);
        recognitionRef.current = startVoiceRecognition(
            (result) => {
                setTranscript(result.transcript);
                setFormData(prev => ({
                    ...prev,
                    merchant: result.company,
                    amount: result.amount > 0 ? result.amount.toString() : prev.amount,
                    category: result.category
                }));

                // Update logo if category found
                const cat = categories.expense.find(c => c.label === result.category) ||
                    categories.income.find(c => c.label === result.category);
                if (cat) {
                    setFormData(prev => ({ ...prev, logo: cat.icon }));
                }

                setIsListening(false);
                setTimeout(() => setTranscript(''), 3000);
            },
            (err) => {
                console.error('Voice error:', err);
                setIsListening(false);
                alert('Voice recognition failed. Please try again.');
            }
        );
    };

    const handleImportFile = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsImporting(true);
        try {
            const transactions = await processStatementFile(file);
            if (transactions.length > 0) {
                transactions.forEach(t => onAdd({ ...t, id: Date.now() + Math.random() }));
                alert(`MISSION ACCOMPLISHED: Imported ${transactions.length} transactions from ${file.name}!`);
                onClose();
            } else {
                alert('No transactions found in this file. Try Copy & Paste instead.');
            }
        } catch (err) {
            console.error('Import error:', err);
            alert('Failed to parse file. Make sure it is a valid PDF, TXT, or CSV.');
        } finally {
            setIsImporting(false);
            if (pdfInputRef.current) pdfInputRef.current.value = '';
        }
    };

    const handleQuickPaste = () => {
        if (!quickPasteText.trim()) return;

        const transactions = parseIngestionText(quickPasteText);

        if (transactions.length > 0) {
            transactions.forEach(t => {
                onAdd({
                    ...t,
                    id: Date.now() + Math.random(),
                    billing: 'Today',
                    plan: 'Imported',
                    status: 'completed',
                    logo: '📋'
                });
            });
            alert(`SITREP: Extracted ${transactions.length} entries from your intel!`);
            setQuickPasteText('');
            setShowQuickPaste(false);
            onClose();
        } else {
            alert('REJECTED: No valid entries found. Format: "Date Vendor Amount" or Cash App text.');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.merchant || !formData.amount) return;

        // Ensure Salary is always logged as income for safety
        const finalType = formData.category === 'Salary' ? 'income' : formData.type;

        onAdd({
            ...formData,
            type: finalType,
            id: Date.now(),
            amount: parseFloat(formData.amount)
        });

        if (isRecurring) {
            const recurringTemplates = getRecurringTransactions();
            const newTemplate = {
                ...formData,
                type: finalType,
                id: Date.now() + 1, // Ensure unique ID for template
                amount: parseFloat(formData.amount),
                isRecurring: true,
                frequency: frequency,
                startDate: new Date().toISOString(),
                lastProcessed: new Date().toISOString()
            };
            saveRecurringTransactions([...recurringTemplates, newTemplate]);
            alert('Recurring transaction template saved!');
        }

        // Reset form and close
        setFormData({
            merchant: '',
            logo: '💼',
            billing: 'Today',
            amount: '',
            payingFor: '1 month',
            plan: 'Basic',
            category: 'Subscriptions',
            status: 'completed',
            type: 'expense'
        });
        setShowNewCategoryInput(false);
        setNewCategoryName('');
        onClose();
    };

    const handleAddCustomCategory = () => {
        if (!newCategoryName.trim()) return;

        const newCat = {
            label: newCategoryName.trim(),
            icon: formData.type === 'income' ? '💰' : '🛠️',
            color: formData.type === 'income' ? 'var(--growth-green)' : 'var(--royal-blue)'
        };

        const updatedCategories = {
            ...categories,
            [formData.type]: [...categories[formData.type], newCat]
        };

        setCategories(updatedCategories);
        saveCategories(updatedCategories);
        setFormData(prev => ({
            ...prev,
            category: newCat.label,
            logo: newCat.icon
        }));
        setNewCategoryName('');
        setShowNewCategoryInput(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'type') {
            const currentCategories = categories[value];
            const defaultCat = currentCategories[0];
            setFormData(prev => ({
                ...prev,
                type: value,
                category: defaultCat.label,
                logo: defaultCat.icon
            }));
            setShowNewCategoryInput(false);
        } else if (name === 'category') {
            if (value === 'ADD_NEW') {
                setShowNewCategoryInput(true);
            } else {
                const cat = categories[formData.type].find(c => c.label === value);
                setFormData(prev => ({
                    ...prev,
                    category: value,
                    logo: cat ? cat.icon : prev.logo,
                    // If user selects Salary, force type to income
                    type: value === 'Salary' ? 'income' : prev.type
                }));
                setShowNewCategoryInput(false);
            }
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="modal-overlay">
                    <motion.div
                        className="transaction-modal card"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        <div className="modal-header">
                            <div className="header-title-group">
                                <h3>Add New Transaction</h3>
                                <button
                                    type="button"
                                    className={`btn-scan ${isScanning ? 'scanning' : ''}`}
                                    onClick={() => fileInputRef.current.click()}
                                    disabled={isScanning}
                                >
                                    {isScanning ? <FaSpinner className="spin" /> : <FaCamera />}
                                    {isScanning ? '...' : 'Scan'}
                                </button>
                                <button
                                    type="button"
                                    className={`btn-voice ${isListening ? 'listening' : ''}`}
                                    onClick={handleVoiceCommand}
                                    disabled={isScanning}
                                    title="Voice Command"
                                >
                                    <FaMicrophone />
                                    Voice
                                </button>
                                <button
                                    type="button"
                                    className={`btn-pdf ${isImporting ? 'importing' : ''}`}
                                    onClick={() => pdfInputRef.current.click()}
                                    disabled={isImporting}
                                    title="Import Bank, Cash App, or CSV Statements"
                                >
                                    {isImporting ? <FaSpinner className="spin" /> : <FaFilePdf />}
                                    {isImporting ? '...' : 'Import File'}
                                </button>
                                <button
                                    type="button"
                                    className={`btn-paste ${showQuickPaste ? 'active' : ''}`}
                                    onClick={() => setShowQuickPaste(!showQuickPaste)}
                                >
                                    <FaPaste />
                                    Paste
                                </button>
                                <input
                                    type="file"
                                    ref={pdfInputRef}
                                    style={{ display: 'none' }}
                                    accept=".pdf,.csv,.txt"
                                    onChange={handleImportFile}
                                />
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    style={{ display: 'none' }}
                                    accept="image/*"
                                    onChange={handleScanReceipt}
                                />
                            </div>
                            {transcript && (
                                <div className="voice-transcript fade-in">
                                    <span className="transcript-label">Heard:</span> "{transcript}"
                                </div>
                            )}
                            <button className="btn-close" onClick={onClose}>
                                <FaTimes />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="transaction-form">
                            {!showQuickPaste && (
                                <div className="import-hint text-sm">
                                    <h4>📥 INTELLIGENCE INGESTION</h4>
                                    <ul>
                                        <li><strong>Camera:</strong> Scan physical receipts.</li>
                                        <li><strong>Import File:</strong> Upload PDF, CSV, or TXT bank statements.</li>
                                        <li><strong>Paste:</strong> Copy/paste text from Cash App or Bank apps.</li>
                                    </ul>
                                </div>
                            )}
                            {showQuickPaste && (
                                <div className="quick-paste-zone fade-in">
                                    <textarea
                                        placeholder="Paste transactions here... e.g. Amazon 12.34&#10;Starbucks 5.50"
                                        value={quickPasteText}
                                        onChange={(e) => setQuickPasteText(e.target.value)}
                                    />
                                    <button type="button" className="btn btn-primary btn-sm" onClick={handleQuickPaste}>
                                        Extract All
                                    </button>
                                </div>
                            )}
                            <div className="form-group">
                                <label>Merchant / Source</label>
                                <input
                                    type="text"
                                    name="merchant"
                                    value={formData.merchant}
                                    onChange={handleChange}
                                    placeholder="e.g. Netflix, Rent, Salary"
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Amount ($)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleChange}
                                        placeholder="0.00"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Type</label>
                                    <select name="type" value={formData.type} onChange={handleChange}>
                                        <option value="expense">Expense</option>
                                        <option value="income">Income</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Category</label>
                                    <div className="category-select-wrapper">
                                        <select name="category" value={formData.category} onChange={handleChange}>
                                            {categories[formData.type].map(cat => (
                                                <option key={cat.label} value={cat.label}>{cat.icon} {cat.label}</option>
                                            ))}
                                            <option value="ADD_NEW">+ Add New Category...</option>
                                        </select>
                                    </div>
                                    {showNewCategoryInput && (
                                        <div className="new-category-input fade-in">
                                            <input
                                                type="text"
                                                placeholder="Category Name"
                                                value={newCategoryName}
                                                onChange={(e) => setNewCategoryName(e.target.value)}
                                                autoFocus
                                            />
                                            <button type="button" className="btn btn-primary btn-sm" onClick={handleAddCustomCategory}>
                                                <FaPlus />
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className="form-group">
                                    <label>Billing / Frequency</label>
                                    <select name="billing" value={formData.billing} onChange={handleChange}>
                                        <option value="Today">Today</option>
                                        <option value="Weekly">Weekly</option>
                                        <option value="Monthly">Monthly</option>
                                        <option value="Annually">Annually</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Plan / Detail</label>
                                    <input
                                        type="text"
                                        name="plan"
                                        value={formData.plan}
                                        onChange={handleChange}
                                        placeholder="e.g. Premium, Rent, Food"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Status</label>
                                    <select name="status" value={formData.status} onChange={handleChange}>
                                        <option value="completed">Completed</option>
                                        <option value="processing">Processing</option>
                                        <option value="queued">Queued</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group checkbox-group">
                                    <label className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={isRecurring}
                                            onChange={(e) => setIsRecurring(e.target.checked)}
                                        />
                                        Schedule as Recurring
                                    </label>
                                </div>
                                {isRecurring && (
                                    <div className="form-group">
                                        <label>Frequency</label>
                                        <select
                                            value={frequency}
                                            onChange={(e) => setFrequency(e.target.value)}
                                        >
                                            <option value="Daily">Daily</option>
                                            <option value="Weekly">Weekly</option>
                                            <option value="Monthly">Monthly</option>
                                            <option value="Yearly">Yearly</option>
                                        </select>
                                    </div>
                                )}
                            </div>

                            <div className="form-actions">
                                <button type="button" className="btn btn-outline" onClick={onClose}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    <FaPlus /> Add Transaction
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default TransactionForm;
