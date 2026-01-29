import React, { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import { initDB } from './utils/db';
import './App.css';

function App() {
    useEffect(() => {
        initDB().catch(console.error);
    }, []);

    return (
        <div className="app-container">
            <Sidebar />
            <main className="main-content">
                <Dashboard />
            </main>
        </div>
    );
}

export default App;
