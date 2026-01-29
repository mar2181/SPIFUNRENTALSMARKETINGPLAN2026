import React, { useState, useMemo } from 'react';
import { FaFlag, FaPlus, FaTrashAlt, FaCheckCircle } from 'react-icons/fa';
import { getGoals, saveGoals } from '../utils/storage';
import './GoalTracker.css';

const GoalTracker = ({ transactions }) => {
    const [goals, setGoals] = useState(() => getGoals());
    const [showForm, setShowForm] = useState(false);
    const [newGoal, setNewGoal] = useState({
        name: '',
        target: '',
        deadline: '',
        color: 'var(--growth-green)'
    });

    const handleAddGoal = (e) => {
        e.preventDefault();
        if (!newGoal.name || !newGoal.target) return;

        const updatedGoals = [...goals, {
            ...newGoal,
            id: Date.now(),
            current: 0
        }];
        setGoals(updatedGoals);
        saveGoals(updatedGoals);
        setNewGoal({ name: '', target: '', deadline: '', color: 'var(--growth-green)' });
        setShowForm(false);
    };

    const handleDeleteGoal = (id) => {
        const updatedGoals = goals.filter(g => g.id !== id);
        setGoals(updatedGoals);
        saveGoals(updatedGoals);
    };

    // Calculate progress for each goal based on "Savings" category or general surplus
    const processedGoals = useMemo(() => {
        const totalSavings = transactions
            .filter(t => t.category === 'Savings' || t.type === 'income')
            .reduce((acc, t) => acc + (t.type === 'income' ? t.amount : -t.amount), 0);

        // For simplicity in this local version, we'll treat total current savings as the pool
        // but typically you'd attribute specifically. Here we just show progress vs target.
        return goals.map(goal => {
            const progress = Math.min(100, (totalSavings / goal.target) * 100);
            return { ...goal, progress, current: Math.max(0, totalSavings) };
        });
    }, [goals, transactions]);

    return (
        <div className="goal-tracker card-dark fade-in">
            <div className="goals-header">
                <div className="title-group">
                    <FaFlag className="header-icon" />
                    <h3>Financial Goals</h3>
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => setShowForm(!showForm)}>
                    <FaPlus /> {showForm ? 'Cancel' : 'New Goal'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleAddGoal} className="goal-form slide-in">
                    <input
                        type="text"
                        placeholder="Goal Name (e.g. New Laptop)"
                        value={newGoal.name}
                        onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                        required
                    />
                    <div className="form-row">
                        <input
                            type="number"
                            placeholder="Target Amount ($)"
                            value={newGoal.target}
                            onChange={(e) => setNewGoal({ ...newGoal, target: parseFloat(e.target.value) })}
                            required
                        />
                        <input
                            type="date"
                            value={newGoal.deadline}
                            onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Create Goal</button>
                </form>
            )}

            <div className="goals-list">
                {processedGoals.length === 0 ? (
                    <p className="no-goals">No active goals. Start planning your future today.</p>
                ) : (
                    processedGoals.map(goal => (
                        <div key={goal.id} className="goal-item">
                            <div className="goal-info">
                                <div className="goal-main">
                                    <span className="goal-name">{goal.name}</span>
                                    <span className="goal-amount">${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}</span>
                                </div>
                                <button className="btn-delete" onClick={() => handleDeleteGoal(goal.id)}>
                                    <FaTrashAlt />
                                </button>
                            </div>
                            <div className="progress-container">
                                <div
                                    className="progress-bar"
                                    style={{
                                        width: `${goal.progress}%`,
                                        background: goal.progress === 100 ? 'var(--growth-green)' : 'var(--royal-blue)'
                                    }}
                                />
                                {goal.progress === 100 && <FaCheckCircle className="completed-icon" />}
                            </div>
                            {goal.deadline && (
                                <span className="goal-deadline">Deadline: {new Date(goal.deadline).toLocaleDateString()}</span>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default GoalTracker;
