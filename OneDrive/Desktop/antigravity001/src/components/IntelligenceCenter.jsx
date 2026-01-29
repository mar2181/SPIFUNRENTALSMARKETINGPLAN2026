import React, { useState, useRef, useEffect } from 'react';
import { FaTerminal, FaUserShield, FaPaperPlane, FaMicrophone, FaStop, FaHistory, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { parseIngestionText } from '../utils/ingestion';
import { saveDB, query } from '../utils/db';
import { notifyDrillSergeant } from './DrillSergeantToasts';
import './IntelligenceCenter.css';

const IntelligenceCenter = ({ onDataRefresh }) => {
    const [input, setInput] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [logs, setLogs] = useState([
        { id: 0, type: 'sergeant', text: "INTELLIGENCE CENTER ONLINE. STAND BY FOR INTEL INGESTION.", timestamp: new Date() }
    ]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const scrollRef = useRef(null);
    const recognitionRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    const handleSend = async (textOverride) => {
        const textToSend = typeof textOverride === 'string' ? textOverride : input;
        if (!textToSend.trim()) return;

        const userMsg = { id: Date.now(), type: 'user', text: textToSend, timestamp: new Date() };
        setLogs(prev => [...prev, userMsg]);
        setInput('');
        setIsAnalyzing(true);

        // Simulate analysis delay
        setTimeout(() => {
            analyzeIntel(textToSend);
            setIsAnalyzing(false);
        }, 1200);
    };

    const toggleVoice = () => {
        if (isRecording) {
            recognitionRef.current?.stop();
            setIsRecording(false);
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            notifyDrillSergeant('error', "VOICE RECOGNITION NOT SUPPORTED ON THIS TERMINAL!");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setIsRecording(true);
            notifyDrillSergeant('info', "LISTENING FOR INTEL...");
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            handleSend(transcript);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            setIsRecording(false);
        };

        recognition.onend = () => {
            setIsRecording(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
    };

    const analyzeIntel = (text) => {
        // 1. Try to extract transactions
        const extracted = parseIngestionText(text);

        // 2. Persona Logic
        let response = "";
        let foundTransactions = [];

        if (extracted.length > 0) {
            foundTransactions = extracted.map(t => ({
                ...t,
                id: Date.now() + Math.random(),
                billing: 'Verified',
                plan: 'Multi-Modal Scan',
                status: 'pending'
            }));

            response = `INTEL IDENTIFIED! FOUND ${foundTransactions.length} TARGETS IN YOUR DATA. 🎯`;

            // Add a "Commit" log
            setLogs(prev => [...prev, {
                id: Date.now() + 1,
                type: 'sergeant',
                text: response,
                data: foundTransactions,
                timestamp: new Date()
            }]);

        } else if (text.toLowerCase().includes('report') || text.toLowerCase().includes('status')) {
            // Generate a summary report if they asked for it
            const transactions = query('SELECT * FROM transactions WHERE is_deleted = 0');
            const expenses = transactions.filter(t => t.type === 'expense');
            const total = expenses.reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

            response = `SITREP REPORT: YOU'VE SPENT $${total.toFixed(2)} TOTAL. ${total > 1500 ? 'YOU ARE BLEEDING CASH! REGROUP!' : 'STEADY HOLD ON THE LINE.'}`;

            setLogs(prev => [...prev, {
                id: Date.now(),
                type: 'sergeant',
                text: response,
                timestamp: new Date()
            }]);
        } else {
            response = "NO CLEAR TARGETS FOUND IN YOUR INTEL. ARE YOU TRYING TO CONFUSE ME, PRIVATE? USE '01/21 McDonald's -$12.34' FORMAT!";
            setLogs(prev => [...prev, {
                id: Date.now(),
                type: 'sergeant',
                text: response,
                timestamp: new Date()
            }]);
        }
    };

    const commitTransactions = (data) => {
        try {
            data.forEach(t => {
                const id = `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
                execute(
                    `INSERT INTO transactions (id, date, merchant, amount, type, category, status, is_manual) 
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                    [id, t.date, t.merchant, t.amount, t.type, t.category, 'completed', 0]
                );
            });

            notifyDrillSergeant('income', `COMMITTED ${data.length} TRANSACTIONS. GOOD WORK!`);
            setLogs(prev => [...prev, {
                id: Date.now(),
                type: 'system',
                text: `✅ ${data.length} transactions deployed to the dashboard.`,
                timestamp: new Date()
            }]);
            if (onDataRefresh) onDataRefresh();
        } catch (err) {
            console.error('Failed to commit transactions:', err);
            notifyDrillSergeant('error', 'DEPLOYMENT FAILED. CHECK LOGS.');
        }
    };

    return (
        <div className="intelligence-center card-dark">
            <div className="center-header">
                <div className="header-title">
                    <FaUserShield className="sergeant-icon" />
                    <h3>COMMAND CENTER: INTEL TERMINAL</h3>
                </div>
                <div className="status-badge pulse">ACTIVE</div>
            </div>

            <div className="terminal-display" ref={scrollRef}>
                <AnimatePresence>
                    {logs.map(log => (
                        <motion.div
                            key={log.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`log-entry ${log.type}`}
                        >
                            <span className="log-timestamp">[{log.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}]</span>
                            <span className="log-label">{log.type === 'sergeant' ? 'SGT:' : log.type === 'user' ? 'YOU:' : 'SYS:'}</span>
                            <div className="log-body">
                                <p>{log.text}</p>
                                {log.data && (
                                    <div className="extracted-preview">
                                        <div className="preview-list">
                                            {log.data.slice(0, 3).map((item, i) => (
                                                <div key={i} className="preview-item">
                                                    <span>{item.merchant}</span>
                                                    <span className="amount">${item.amount.toFixed(2)}</span>
                                                </div>
                                            ))}
                                            {log.data.length > 3 && <div className="preview-more">...and {log.data.length - 3} more</div>}
                                        </div>
                                        <button className="btn btn-primary btn-sm" onClick={() => commitTransactions(log.data)}>
                                            DEPLOY INTEL
                                        </button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                    {isAnalyzing && (
                        <motion.div className="log-entry sergeant analyzing">
                            <span className="log-label">SGT:</span>
                            <span className="analyzing-text">ANALYZING INTEL...</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="terminal-input-wrapper">
                <button className={`btn-voice ${isRecording ? 'recording' : ''}`} onClick={toggleVoice}>
                    {isRecording ? <FaStop /> : <FaMicrophone />}
                </button>
                <input
                    type="text"
                    placeholder="Paste report or say 'Spent $10 at Starbucks'..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                />
                <button className="btn-send" onClick={handleSend} disabled={isAnalyzing || isRecording}>
                    <FaPaperPlane />
                </button>
            </div>

            <div className="terminal-hint">
                💡 TIP: Paste your Cash App statement or Bank text here for instant analysis.
            </div>
        </div>
    );
};

export default IntelligenceCenter;
