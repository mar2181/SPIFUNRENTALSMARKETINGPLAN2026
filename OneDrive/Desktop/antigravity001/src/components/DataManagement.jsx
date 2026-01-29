import React, { useRef, useState } from 'react';
import { getTransactions, saveTransactions, clearAllData } from '../utils/storage';
import { parseStatementText } from '../utils/pdf';
import { motion, AnimatePresence } from 'framer-motion';
import { FaDownload, FaUpload, FaTrashAlt, FaDatabase, FaPaste, FaTerminal } from 'react-icons/fa';
import './DataManagement.css';

const DataManagement = () => {
    const fileInputRef = useRef(null);

    const [bulkText, setBulkText] = React.useState('');
    const [showBulkImport, setShowBulkImport] = React.useState(false);

    const handleExport = () => {
        const data = {
            transactions: getTransactions(),
            exportDate: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `mes-budget-export-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const handleImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                if (data.transactions && Array.isArray(data.transactions)) {
                    saveTransactions(data.transactions);
                    alert('Data imported successfully! Refreshing page...');
                    window.location.reload();
                } else {
                    alert('Invalid file format. Please use a valid MES export file.');
                }
            } catch (err) {
                console.error('Import error:', err);
                alert('Error parsing file. Ensure it is a valid JSON.');
            }
        };
        reader.readAsText(file);
    };

    const handleBulkImport = () => {
        if (!bulkText.trim()) return;

        const newTransactions = parseStatementText(bulkText);
        if (newTransactions.length > 0) {
            const currentTransactions = getTransactions();
            const updated = [...currentTransactions, ...newTransactions.map(t => ({
                ...t,
                id: Date.now() + Math.random(),
                billing: 'Today',
                plan: 'Bulk Import',
                status: 'completed',
                logo: t.type === 'income' ? '💰' : '💸'
            }))];

            saveTransactions(updated);
            alert(`TACTICAL SUCCESS: Ingested ${newTransactions.length} transactions into the database!`);
            setBulkText('');
            setShowBulkImport(false);
            window.location.reload();
        } else {
            alert('REJECTED: No valid data found. Use formats like: "McDonald\'s -$12.34 Today"');
        }
    };

    const handleClearData = () => {
        if (window.confirm('Are you sure you want to clear ALL data? This cannot be undone.')) {
            clearAllData();
            window.location.reload();
        }
    };

    return (
        <motion.div
            className="data-management card-dark"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
        >
            <div className="management-header">
                <FaDatabase className="header-icon" />
                <h3>Data Systems</h3>
            </div>
            <p className="management-info">Manage your financial backups locally. For PDF statements, use the "Add Transaction" button.</p>

            <div className="management-actions">
                <button className="btn btn-outline" onClick={handleExport} title="Export app data as JSON backup">
                    <FaDownload /> Backup JSON
                </button>

                <button className="btn btn-outline" onClick={() => fileInputRef.current.click()} title="Restore from JSON backup">
                    <FaUpload /> Restore JSON
                </button>
                <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    accept=".json"
                    onChange={handleImport}
                />

                <button className="btn btn-primary-outline" onClick={() => setShowBulkImport(!showBulkImport)}>
                    <FaPaste /> Bulk Text Import
                </button>

                <button className="btn btn-danger-outline" onClick={handleClearData}>
                    <FaTrashAlt /> Reset App
                </button>
            </div>

            <AnimatePresence>
                {showBulkImport && (
                    <motion.div
                        className="bulk-import-section fade-in"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        <div className="section-header">
                            <FaTerminal className="header-icon" />
                            <h4>Intelligence Ingestion Terminal</h4>
                        </div>
                        <p className="text-sm">Paste lines from Cash App, Bank Apps, or CSVs. Example: <code>McDonald's -$12.34 Today</code></p>
                        <textarea
                            className="bulk-textarea"
                            placeholder="Paste transaction data here..."
                            value={bulkText}
                            onChange={(e) => setBulkText(e.target.value)}
                        />
                        <div className="bulk-actions">
                            <button className="btn btn-primary" onClick={handleBulkImport}>
                                Process Intelligence
                            </button>
                            <button className="btn btn-outline" onClick={() => setShowBulkImport(false)}>
                                Abort
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default DataManagement;
