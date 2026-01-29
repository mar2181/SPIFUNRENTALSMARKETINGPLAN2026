import { motion } from 'framer-motion';
import './CategoryPill.css';

const CategoryPill = ({ icon, label, type, active, onClick }) => {
    return (
        <motion.div
            className={`category-pill ${type} ${active ? 'active' : ''}`}
            onClick={onClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            layout
        >
            <span className="pill-icon">{icon}</span>
            <span className="pill-label">{label}</span>
        </motion.div>
    );
};

export default CategoryPill;
