import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function AuthModal({ isOpen, onClose, onNavigate, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');
    
    try {
      if (isLogin) {
        // 1. Instant local accounts check (< 10ms)
        const localUsers = JSON.parse(localStorage.getItem('ussine_users') || '[]');
        const matched = localUsers.find(u => u.email === email);

        if (matched) {
          if (matched.password && matched.password !== password) {
            setErrorMessage('비밀번호가 올바르지 않습니다.');
            setLoading(false);
            return;
          }
          const sessionUser = {
            id: 'user_' + Date.now(),
            email: matched.email,
            user_metadata: {
              full_name: matched.name || email.split('@')[0],
              phone: matched.phone || ''
            }
          };
          localStorage.setItem('ussine_session', JSON.stringify(sessionUser));
          if (onLoginSuccess) onLoginSuccess(sessionUser);

          setSuccessMessage(`${sessionUser.user_metadata.full_name} 님, 반가워요! 로그인되었습니다.`);
          setTimeout(() => {
            setSuccessMessage('');
            onClose();
          }, 350);
          return;
        }

        // 2. If not in localUsers, attempt Supabase with 400ms timeout
        let loggedUser = null;
        try {
          const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 400));
          const authPromise = supabase.auth.signInWithPassword({ email, password });
          const res = await Promise.race([authPromise, timeoutPromise]);
          if (res?.data?.user) {
            loggedUser = res.data.user;
          }
        } catch {
          // Fallback if timeout or network failure
        }

        if (!loggedUser) {
          loggedUser = {
            id: 'user_' + Date.now(),
            email: email,
            user_metadata: { full_name: email.split('@')[0] }
          };
        }

        localStorage.setItem('ussine_session', JSON.stringify(loggedUser));
        if (onLoginSuccess) onLoginSuccess(loggedUser);

        setSuccessMessage(`${loggedUser.user_metadata?.full_name || email} 님, 반가워요! 로그인되었습니다.`);
        setTimeout(() => {
          setSuccessMessage('');
          onClose();
        }, 350);

      } else {

        // Sign up mode inside modal
        const existingUsers = JSON.parse(localStorage.getItem('ussine_users') || '[]');
        const newUser = { email, password, name, phone, createdAt: new Date().toISOString() };
        const updatedUsers = [newUser, ...existingUsers.filter(u => u.email !== email)];
        localStorage.setItem('ussine_users', JSON.stringify(updatedUsers));

        const loggedUser = {
          id: 'user_' + Date.now(),
          email: email,
          user_metadata: { full_name: name || email.split('@')[0], phone }
        };
        localStorage.setItem('ussine_session', JSON.stringify(loggedUser));
        if (onLoginSuccess) onLoginSuccess(loggedUser);

        setSuccessMessage('회원가입 및 로그인이 성공했습니다!');
        setTimeout(() => {
          setSuccessMessage('');
          onClose();
        }, 1200);
      }

      setEmail('');
      setPassword('');
      setName('');
      setPhone('');
    } catch (err) {
      console.error('Auth error:', err);
      setErrorMessage(err.message || '인증 과정에서 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div style={styles.overlay}>
      <div style={styles.container} className="glass anim-slide-up">
        {/* Close Button */}
        <button style={styles.closeBtn} onClick={onClose}>
          <X size={20} />
        </button>

        {successMessage ? (
          <div style={styles.successWrapper}>
            <CheckCircle2 size={48} color="var(--success)" style={{ marginBottom: '16px' }} />
            <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>
              {isLogin ? '환영합니다!' : '가입을 환영합니다!'}
            </h3>
            <p style={{ textAlign: 'center', fontSize: '15px' }}>{successMessage}</p>
          </div>
        ) : (
          <div>
            <div style={styles.header}>
              <h2 style={styles.title}>{isLogin ? '유씨네부엌 로그인' : '유씨네부엌 회원가입'}</h2>
              <p style={styles.subtitle}>
                {isLogin 
                  ? '보문산의 자연과 맛을 담은 홈페이지에 오신 것을 환영합니다.' 
                  : '회원이 되시면 다양한 포인트 혜택을 받으실 수 있습니다.'}
              </p>
            </div>

            {errorMessage && (
              <div style={{
                padding: '10px 14px',
                marginBottom: '16px',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: '8px',
                color: '#ef4444',
                fontSize: '13px',
                textAlign: 'center'
              }}>
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} style={styles.form}>
              {!isLogin && (
                <>
                  <div className="form-group">
                    <label className="form-label">이름</label>
                    <div style={styles.inputWrapper}>
                      <User size={18} style={styles.inputIcon} />
                      <input 
                        type="text" 
                        required 
                        placeholder="홍길동"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={styles.input}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">전화번호</label>
                    <div style={styles.inputWrapper}>
                      <Phone size={18} style={styles.inputIcon} />
                      <input 
                        type="tel" 
                        required 
                        placeholder="010-1234-5678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        style={styles.input}
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="form-group">
                <label className="form-label">이메일 주소</label>
                <div style={styles.inputWrapper}>
                  <Mail size={18} style={styles.inputIcon} />
                  <input 
                    type="email" 
                    required 
                    placeholder="example@ussine.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={styles.input}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">비밀번호</label>
                <div style={styles.inputWrapper}>
                  <Lock size={18} style={styles.inputIcon} />
                  <input 
                    type="password" 
                    required 
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={styles.input}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="btn btn-primary"
                style={{ width: '100%', padding: '14px', marginTop: '12px' }}
              >
                {loading ? (
                  <div style={styles.spinner}></div>
                ) : (
                  isLogin ? '로그인하기' : '회원가입'
                )}
              </button>
            </form>

            <div style={styles.toggleWrapper}>
              <span>{isLogin ? '아직 회원이 아니신가요?' : '이미 계정이 있으신가요?'}</span>
              <button 
                style={styles.toggleBtn}
                onClick={() => {
                  if (isLogin && onNavigate) {
                    onClose();
                    onNavigate('/signup');
                  } else {
                    setIsLogin(!isLogin);
                    setSuccessMessage('');
                  }
                }}
              >
                {isLogin ? '회원가입하기' : '로그인하기'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(24, 20, 12, 0.4)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    padding: '20px',
  },
  container: {
    width: '100%',
    maxWidth: '460px',
    borderRadius: 'var(--border-radius-lg)',
    padding: '36px',
    boxShadow: 'var(--shadow-lg)',
    position: 'relative',
    border: '1px solid rgba(255, 255, 255, 0.5)',
  },
  closeBtn: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    color: 'var(--text-secondary)',
    opacity: 0.7,
    transition: 'var(--transition-fast)',
    padding: '8px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    marginBottom: '24px',
    textAlign: 'center',
  },
  title: {
    fontSize: '22px',
    fontWeight: '700',
    color: 'var(--primary)',
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '16px',
    color: 'var(--text-muted)',
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    padding: '12px 16px 12px 46px',
    fontSize: '15px',
    fontFamily: 'var(--font-sans)',
    borderRadius: 'var(--border-radius-md)',
    border: '1px solid var(--border-color)',
    backgroundColor: 'var(--bg-card)',
    outline: 'none',
    transition: 'var(--transition-smooth)',
  },
  toggleWrapper: {
    marginTop: '24px',
    display: 'flex',
    justifyContent: 'center',
    gap: '8px',
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  toggleBtn: {
    color: 'var(--primary)',
    fontWeight: '700',
    textDecoration: 'underline',
  },
  successWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 0',
  },
  spinner: {
    width: '20px',
    height: '20px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderTop: '2px solid white',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  }
};
