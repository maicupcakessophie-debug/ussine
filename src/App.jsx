import React, { useState, useEffect, useCallback, useMemo, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import { supabase, isAdminEmail } from './lib/supabase';

// Lazy load secondary pages to optimize initial bundle size
const Admin = lazy(() => import('./pages/Admin'));
const SignUp = lazy(() => import('./pages/SignUp'));

// Loading Fallback Component
function PageLoader() {
  return (
    <div style={{
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: '12px'
    }}>
      <div style={{
        width: '32px',
        height: '32px',
        border: '3px solid var(--primary-alpha)',
        borderTop: '3px solid var(--primary)',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500' }}>페이지 로딩 중...</span>
    </div>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Sync state with popstate (browser back/forward buttons)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Listen to Auth State & Local Session Fallback
  useEffect(() => {
    // Check localStorage session first for instant local auth availability
    const storedSession = localStorage.getItem('ussine_session');
    if (storedSession) {
      try {
        setUser(JSON.parse(storedSession));
      } catch (e) {
        console.error('Session parse error:', e);
      }
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        localStorage.setItem('ussine_session', JSON.stringify(session.user));
      }
    }).catch(() => {});

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        localStorage.setItem('ussine_session', JSON.stringify(session.user));
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const navigate = useCallback((path) => {
    window.history.pushState(null, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  }, []);

  const handleOpenAuth = useCallback(() => {
    setIsAuthOpen(true);
  }, []);

  const handleCloseAuth = useCallback(() => {
    setIsAuthOpen(false);
  }, []);

  const handleLoginSuccess = useCallback((userObj) => {
    setUser(userObj);
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      await supabase.auth.signOut();
    } catch {}


    localStorage.removeItem('ussine_session');
    setUser(null);
    navigate('/');
  }, [navigate]);

  const isAdmin = useMemo(() => {
    return user ? isAdminEmail(user.email) : true;
  }, [user]);

  return (
    <div style={styles.app}>
      {/* Sticky Header Navbar */}
      <Navbar 
        currentPath={currentPath} 
        onNavigate={navigate} 
        onOpenAuth={handleOpenAuth} 
        user={user}
        isAdmin={isAdmin}
        onLogout={handleLogout}
      />

      {/* Main Pages Routing with Suspense Code Splitting */}
      <Suspense fallback={<PageLoader />}>
        {currentPath.toLowerCase().split('?')[0].replace(/\/$/, '') === '/admin' ? (
          <Admin user={user} isAdmin={isAdmin} />
        ) : currentPath.toLowerCase().split('?')[0].replace(/\/$/, '') === '/signup' ? (
          <SignUp onNavigate={navigate} onOpenAuth={handleOpenAuth} />
        ) : (
          <Home _onOpenAuth={handleOpenAuth} onNavigate={navigate} user={user} />
        )}
      </Suspense>



      {/* Authentication Dialog overlay */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={handleCloseAuth} 
        onNavigate={navigate}
        onLoginSuccess={handleLoginSuccess}
        user={user}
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
