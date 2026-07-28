import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import Admin from './pages/Admin';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Sync state with popstate (browser back/forward buttons)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path) => {
    window.history.pushState(null, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  return (
    <div style={styles.app}>
      {/* Sticky Header Navbar */}
      <Navbar 
        currentPath={currentPath} 
        onNavigate={navigate} 
        onOpenAuth={() => setIsAuthOpen(true)} 
      />

      {/* Main Pages Routing */}
      {currentPath === '/admin' ? (
        <Admin />
      ) : (
        <Home onOpenAuth={() => setIsAuthOpen(true)} />
      )}

      {/* Authentication Dialog overlay */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
      />
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--bg-primary)',
  }
};
