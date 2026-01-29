import React from 'react';
import './FinancialCard.css';

const FinancialCard = ({
    title,
    count,
    amount,
    subtitle,
    icon,
    variant = 'default',
    actionLabel,
    onAction
}) => {
    return (
        <div className={`financial-card financial-card-${variant}`}>
            <div className="financial-card-header">
                {icon && (
                    <div className="financial-card-icon">
                        {icon}
                    </div>
                )}
                <h3 className="financial-card-title">{title}</h3>
            </div>

            <div className="financial-card-body">
                {count !== undefined && (
                    <div className="financial-card-count">{count}</div>
                )}
                {amount !== undefined && (
                    <div className="financial-card-amount">${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
                )}
                {subtitle && (
                    <div className="financial-card-subtitle">{subtitle}</div>
                )}
            </div>

            {actionLabel && (
                <div className="financial-card-footer">
                    <button className="financial-card-action" onClick={onAction}>
                        {actionLabel}
                    </button>
                </div>
            )}
        </div>
    );
};

export default FinancialCard;
