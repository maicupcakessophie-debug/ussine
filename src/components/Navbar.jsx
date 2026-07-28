import React, { useState, useEffect } from 'react';
import { LogIn, Settings, Menu, X, Utensils } from 'lucide-react';

export default function Navbar({ currentPath, onNavigate, onOpenAuth }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setIsMobileMenuOpen(false);
    if (currentPath !== '/') {
      onNavigate('/');
      // Wait for navigation and scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isHome = currentPath === '/';

  return (
    <nav style={{
      ...styles.nav,
      ...(isScrolled || !isHome ? styles.navScrolled : styles.navTransparent)
    }}>
      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.logo} onClick={() => onNavigate('/')}>
          <img src="/logo.jpg" alt="웃씨네 부엌" style={styles.logoImg} />
        </div>

        {/* Desktop Navigation */}
        <div style={styles.desktopMenu}>
          {isHome && (
            <>
              <button onClick={() => handleNavClick('hero')} style={styles.navLink}>홈</button>
              <button onClick={() => handleNavClick('about')} style={styles.navLink}>소개</button>
              <button onClick={() => handleNavClick('menu')} style={styles.navLink}>메뉴</button>
              <button onClick={() => handleNavClick('reviews')} style={styles.navLink}>리뷰</button>
              <button onClick={() => handleNavClick('contact')} style={styles.navLink}>오시는길</button>
            </>
          )}
          {!isHome && (
            <button onClick={() => onNavigate('/')} style={styles.navLink}>홈페이지 바로가기</button>
          )}
        </div>

        {/* Action Buttons */}
        <div style={styles.actions}>
          <button 
            onClick={() => onNavigate(currentPath === '/admin' ? '/' : '/admin')} 
            style={styles.adminBtn}
            title={currentPath === '/admin' ? '홈으로' : '관리자페이지'}
          >
            <Settings size={18} />
            <span style={styles.btnText}>{currentPath === '/admin' ? '홈페이지' : '관리자'}</span>
          </button>
          
          <button onClick={onOpenAuth} style={styles.loginBtn}>
            <LogIn size={18} />
            <span style={styles.btnText}>로그인 / 가입</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button style={styles.mobileToggle} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div style={styles.mobileDrawer} className="glass anim-fade">
          <div style={styles.mobileLinks}>
            {isHome ? (
              <>
                <button onClick={() => handleNavClick('hero')} style={styles.mobileNavLink}>홈</button>
                <button onClick={() => handleNavClick('about')} style={styles.mobileNavLink}>소개</button>
                <button onClick={() => handleNavClick('menu')} style={styles.mobileNavLink}>메뉴</button>
                <button onClick={() => handleNavClick('reviews')} style={styles.mobileNavLink}>리뷰</button>
                <button onClick={() => handleNavClick('contact')} style={styles.mobileNavLink}>오시는길</button>
              </>
            ) : (
              <button onClick={() => { onNavigate('/'); setIsMobileMenuOpen(false); }} style={styles.mobileNavLink}>홈페이지 바로가기</button>
            )}
            
            <div style={styles.mobileActions}>
              <button 
                onClick={() => { onNavigate(currentPath === '/admin' ? '/' : '/admin'); setIsMobileMenuOpen(false); }} 
                className="btn btn-secondary"
                style={{ width: '100%', padding: '10px' }}
              >
                <Settings size={18} />
                {currentPath === '/admin' ? '홈페이지 바로가기' : '관리자 모드'}
              </button>
              <button 
                onClick={() => { onOpenAuth(); setIsMobileMenuOpen(false); }} 
                className="btn btn-primary"
                style={{ width: '100%', padding: '10px' }}
              >
                <LogIn size={18} />
                로그인 / 회원가입
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '76px',
    display: 'flex',
    alignItems: 'center',
    zIndex: 1000,
    transition: 'var(--transition-smooth)',
  },
  navTransparent: {
    backgroundColor: 'transparent',
    borderBottom: '1px solid transparent',
  },
  navScrolled: {
    backgroundColor: 'rgba(253, 251, 247, 0.85)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow-sm)',
  },
  container: {
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
  },
  logoImg: {
    height: '46px',
    width: 'auto',
    objectFit: 'contain',
    mixBlendMode: 'multiply',
    display: 'block',
  },
  logoText: {
    fontSize: '20px',
    fontWeight: '800',
    letterSpacing: '-0.5px',
    color: 'var(--primary)',
    fontFamily: 'var(--font-sans)',
  },
  desktopMenu: {
    display: 'none', // hidden by default on mobile, shown via media queries or inline handling
    gap: '24px',
  },
  navLink: {
    fontSize: '15px',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    opacity: 0.85,
    padding: '8px 4px',
    position: 'relative',
    transition: 'var(--transition-fast)',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  adminBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 14px',
    fontSize: '14px',
    fontWeight: '500',
    borderRadius: 'var(--border-radius-md)',
    color: 'var(--accent-mushroom)',
    border: '1.5px solid var(--accent-mushroom)',
    transition: 'var(--transition-fast)',
  },
  loginBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 14px',
    fontSize: '14px',
    fontWeight: '500',
    borderRadius: 'var(--border-radius-md)',
    backgroundColor: 'var(--primary)',
    color: 'var(--bg-primary)',
    transition: 'var(--transition-fast)',
  },
  btnText: {
    display: 'none', // hide text on small screens, show via desktop rules
  },
  mobileToggle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--text-primary)',
    padding: '6px',
  },
  mobileDrawer: {
    position: 'fixed',
    top: '76px',
    left: 0,
    right: 0,
    backgroundColor: 'rgba(253, 251, 247, 0.95)',
    borderBottom: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow-md)',
    padding: '24px',
    zIndex: 999,
  },
  mobileLinks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  mobileNavLink: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    textAlign: 'left',
    padding: '8px 0',
    borderBottom: '1px solid rgba(24, 20, 12, 0.04)',
    width: '100%',
  },
  mobileActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginTop: '16px',
  },
};

// Simple media query support inside Javascript component for styling
const injectMediaStyles = () => {
  if (typeof document === 'undefined') return;
  const styleId = 'navbar-media-queries';
  if (document.getElementById(styleId)) return;
  const style = document.createElement('style');
  style.id = styleId;
  style.innerHTML = `
    @media (min-width: 768px) {
      nav button {
        opacity: 0.95;
      }
      nav button:hover {
        opacity: 1;
        transform: translateY(-1px);
      }
      /* Show desktop menu */
      div[style*="display: none"][style*="gap: 24px"] {
        display: flex !important;
      }
      /* Show button text labels */
      span[style*="display: none"] {
        display: inline !important;
      }
      /* Hide mobile menu toggle */
      button[style*="display: flex"][style*="justify-content: center"] {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(style);
};
injectMediaStyles();
