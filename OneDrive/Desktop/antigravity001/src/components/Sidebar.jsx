import React from 'react';
import {
    FaHome,
    FaSearch,
    FaChartBar,
    FaCreditCard,
    FaBell,
    FaCalendar,
    FaLock,
    FaUser,
    FaBars
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Sidebar.css';

const Sidebar = () => {
    const menuItems = [
        { icon: <FaHome />, label: 'Home', active: true },
        { icon: <FaSearch />, label: 'Search' },
        { icon: <FaChartBar />, label: 'Analytics' },
        { icon: <FaCreditCard />, label: 'Payments' },
        { icon: <FaBell />, label: 'Notifications' },
        { icon: <FaCalendar />, label: 'Calendar' },
        { icon: <FaLock />, label: 'Vault' },
        { icon: <FaUser />, label: 'Profile' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <img src="/logo.jpg" alt="MES Budget APP" className="sidebar-logo" />
                <h2 className="sidebar-title">MES</h2>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item, index) => (
                    <motion.a
                        key={index}
                        href="#"
                        className={`sidebar-item ${item.active ? 'active' : ''}`}
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span className="sidebar-icon">{item.icon}</span>
                        <span className="sidebar-label">{item.label}</span>
                    </motion.a>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button className="sidebar-item">
                    <span className="sidebar-icon"><FaBars /></span>
                    <span className="sidebar-label">More</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
