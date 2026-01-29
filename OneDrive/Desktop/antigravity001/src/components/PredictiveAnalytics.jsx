import React, { useMemo } from 'react';
import { FaChartLine, FaHeartbeat, FaInfoCircle, FaShieldAlt } from 'react-icons/fa';
import { calculateFinancialHealth, getPredictiveInsights } from '../utils/calculations';
import { getGoals } from '../utils/storage';
import './PredictiveAnalytics.css';

const PredictiveAnalytics = ({ transactions, budgetLimit }) => {
    const goals = useMemo(() => getGoals(), []);

    const health = useMemo(() =>
        calculateFinancialHealth(transactions, budgetLimit, goals),
        [transactions, budgetLimit, goals]
    );

    const forecast = useMemo(() =>
        getPredictiveInsights(transactions, budgetLimit),
        [transactions, budgetLimit]
    );

    const getHealthColor = (score) => {
        if (score > 80) return 'var(--growth-green)';
        if (score > 50) return 'var(--gold-glow)';
        return '#ef4444';
    };

    return (
        <div className="predictive-analytics slide-in">
            <div className="analytics-grid">
                {/* Health Score Card */}
                <div className="analytics-card health-score">
                    <div className="card-header">
                        <FaHeartbeat />
                        <span>Financial Health</span>
                    </div>
                    <div className="score-ring">
                        <svg viewBox="0 0 36 36" className="circular-chart">
                            <path className="circle-bg"
                                d="M18 2.0845
                                a 15.9155 15.9155 0 0 1 0 31.831
                                a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <path className="circle"
                                strokeDasharray={`${health.score}, 100`}
                                stroke={getHealthColor(health.score)}
                                d="M18 2.0845
                                a 15.9155 15.9155 0 0 1 0 31.831
                                a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <text x="18" y="20.35" className="percentage">{health.score}</text>
                        </svg>
                    </div>
                    <div className="health-status" style={{ color: getHealthColor(health.score) }}>
                        {health.status} Status
                    </div>
                </div>

                {/* Forecast Card */}
                <div className="analytics-card forecast">
                    <div className="card-header">
                        <FaChartLine />
                        <span>Shield Forecast</span>
                    </div>
                    <div className="forecast-content">
                        <div className="stat-item">
                            <label>Next 30 Days Projection</label>
                            <span className={forecast.isOverBudget ? 'text-error' : 'text-green'}>
                                ${forecast.projection.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </span>
                        </div>
                        <div className="stat-item">
                            <label>End-of-Month Status</label>
                            <span>
                                {forecast.isOverBudget
                                    ? `Projected Over Budget by $${forecast.variance.toFixed(2)}`
                                    : `Under Budget by $${Math.abs(forecast.variance).toFixed(2)}`}
                            </span>
                        </div>
                    </div>
                    <div className="shield-recommendation">
                        <FaInfoCircle />
                        <p>{forecast.recommendation}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PredictiveAnalytics;
