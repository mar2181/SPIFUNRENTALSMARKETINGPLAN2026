import React from 'react';
import { FaShieldAlt, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './BudgetShield.css';

const BudgetShield = ({ status, percentage, label }) => {
    const getStatusConfig = () => {
        switch (status) {
            case 'active':
                return {
                    icon: <FaCheckCircle style={{ color: 'var(--growth-green)' }} />,
                    color: 'var(--growth-green)',
                    message: 'Shield Active',
                    subtitle: 'Wealth protected'
                };
            case 'warning':
                return {
                    icon: <FaExclamationTriangle style={{ color: '#f59e0b' }} />,
                    color: '#f59e0b',
                    message: 'Threshold Near',
                    subtitle: 'Caution advised'
                };
            case 'critical':
                return {
                    icon: <FaExclamationTriangle style={{ color: '#ef4444' }} />,
                    color: '#ef4444',
                    message: 'Shield Compromised',
                    subtitle: 'Limit exceeded'
                };
            default:
                return {
                    icon: <FaShieldAlt />,
                    color: 'var(--liquid-silver)',
                    message: 'Initializing...',
                    subtitle: 'Analyzing patterns'
                };
        }
    };

    const config = getStatusConfig();

    return (
        <motion.div
            className={`budget-shield card ${status} ${status === 'critical' ? 'shield-pulse' : ''}`}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15 }}
        >
            <div className="shield-header">
                <div className="shield-icon-wrapper">
                    <FaShieldAlt className="main-shield-icon" style={{ color: config.color }} />
                    <span className="status-mini-icon">{config.icon}</span>
                </div>
                <div className="shield-text">
                    <div className="shield-status">{config.message}</div>
                    <div className="shield-subtitle">{config.subtitle}</div>
                </div>
            </div>

            <div className="shield-progress-container">
                <div className="progress-info">
                    <span>{label}</span>
                    <span>{percentage}%</span>
                </div>
                <div className="progress-bar-bg">
                    <motion.div
                        className="progress-bar-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(percentage, 100)}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        style={{
                            backgroundColor: config.color
                        }}
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default BudgetShield;
