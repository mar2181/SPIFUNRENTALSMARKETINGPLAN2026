import { useState } from 'react';
import { BottomNav } from './components/layout/BottomNav';
import { Dashboard } from './pages/Dashboard';
import { AddCatch } from './pages/AddCatch';
import { Spots } from './pages/Spots';
import { Logbook } from './pages/Logbook';
import { TackleBox } from './pages/TackleBox';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';
import { SpotDetail } from './pages/SpotDetail';
import { Welcome } from './pages/Welcome';
import type { Spot } from './lib/db';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [isWelcome, setIsWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);

  const handleTabChange = (tabId: string) => {
    if (tabId === 'add') {
      setShowAddModal(true);
    } else {
      setActiveTab(tabId);
      setSelectedSpot(null); // Clear detail view when switching tabs
    }
  };

  const renderContent = () => {
    // If we have a selected spot, show detail view instead of the current tab
    if (selectedSpot && activeTab === 'spots') {
      return <SpotDetail spot={selectedSpot} onBack={() => setSelectedSpot(null)} />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveTab} />;
      case 'spots':
        return <Spots onSelectSpot={setSelectedSpot} />;
      case 'logbook':
        return <Logbook onNavigate={setActiveTab} />;
      case 'tackle':
        return <TackleBox />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      {isWelcome ? (
        <motion.div
          key="welcome"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <Welcome onEnter={() => setIsWelcome(false)} />
        </motion.div>
      ) : (
        <motion.div
          key="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-screen bg-transparent text-white font-inter selection:bg-primary-gold/30"
        >
          <main className="max-w-lg mx-auto min-h-screen relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </main>

          <AnimatePresence>
            {showAddModal && (
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed inset-0 z-[60]"
              >
                <AddCatch onClose={() => setShowAddModal(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
