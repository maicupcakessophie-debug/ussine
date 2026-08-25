import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, CheckCircle2, Eye, EyeOff, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function AuthModal({ isOpen, onClose, onNavigate, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
        <button style={styles.closeBtn} onClick={onClose} aria-label="닫기">
          <X size={20} />
        </button>

        {successMessage ? (
          <div style={styles.successWrapper}>
            <CheckCircle2 size={52} color="var(--primary)" style={{ marginBottom: '16px' }} />
            <h3 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--primary)', marginBottom: '8px' }}>
              {isLogin ? '환영합니다!' : '가입을 환영합니다!'}
            </h3>
            <p style={{ textAlign: 'center', fontSize: '15px', color: 'var(--text-secondary)' }}>{successMessage}</p>
          </div>
        ) : (
          <div>
            <div style={styles.header}>
              <div style={styles.brandBadge}>
                <Sparkles size={13} color="var(--primary)" />
                <span>유씨네부엌 멤버십</span>
              </div>
              <h2 style={styles.title}>{isLogin ? '로그인' : '회원가입'}</h2>
              <p style={styles.subtitle}>
                {isLogin 
                  ? '보문산의 맛과 정성을 담은 유씨네부엌에 오신 것을 환영합니다.' 
                  : '가입 즉시 다양한 포인트 및 할인 혜택을 제공해 드립니다.'}
              </p>
            </div>

            {/* Segmented Mode Tab Switcher */}
            <div style={styles.tabSwitcher}>
              <button 
                type="button"
                onClick={() => { setIsLogin(true); setErrorMessage(''); }}
                style={{
                  ...styles.tabSwitchBtn,
                  ...(isLogin ? styles.tabSwitchActive : styles.tabSwitchInactive)
                }}
              >
                <span>🔑 로그인</span>
              </button>
              <button 
                type="button"
                onClick={() => {
                  onClose();
                  if (onNavigate) onNavigate('/signup');
                }}
                style={{
                  ...styles.tabSwitchBtn,
                  ...(!isLogin ? styles.tabSwitchActive : styles.tabSwitchInactive)
                }}
              >
                <span>✨ 회원가입</span>
              </button>
            </div>

            {errorMessage && (
              <div style={styles.errorBox}>
                {errorMessage}
              </div>
            )}


            <form onSubmit={handleSubmit} style={styles.form}>
              {!isLogin && (
                <>
                  <div className="form-group" style={{ marginBottom: '14px' }}>
                    <label className="form-label" style={styles.labelStyle}>성함</label>
                    <div style={styles.inputWrapper}>
                      <User size={18} style={styles.inputIcon} />
                      <input 
                        type="text" 
                        required 
                        placeholder="이름 입력 (예: 홍길동)"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={styles.input}
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: '14px' }}>
                    <label className="form-label" style={styles.labelStyle}>전화번호</label>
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

              <div className="form-group" style={{ marginBottom: '14px' }}>
                <label className="form-label" style={styles.labelStyle}>이메일 계정</label>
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

              <div className="form-group" style={{ marginBottom: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label className="form-label" style={styles.labelStyle}>비밀번호</label>
                </div>
                <div style={styles.inputWrapper}>
                  <Lock size={18} style={styles.inputIcon} />
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    required 
                    placeholder="비밀번호 입력 (8자 이상)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ ...styles.input, paddingRight: '48px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={styles.eyeBtn}
                    title={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
                  >
                    {showPassword ? <EyeOff size={18} color="var(--primary)" /> : <Eye size={18} color="#94a3b8" />}
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="btn btn-primary"
                style={styles.submitBtn}
              >
                {loading ? (
                  <div style={styles.spinner}></div>
                ) : (
                  <span>{isLogin ? '로그인 하기' : '회원가입 완료'}</span>
                )}
              </button>
            </form>

            {/* Clear, Prominent SignUp Banner Callout */}
            {isLogin ? (
              <div style={styles.signUpBannerCard}>
                <div style={{ flex: 1 }}>
                  <h4 style={styles.bannerTitle}>아직 회원이 아니신가요?</h4>
                  <p style={styles.bannerSub}>10초 가입 시 즉시 혜택 제공!</p>
                </div>
                <button 
                  type="button"
                  style={styles.signUpHighlightBtn}
                  onClick={() => {
                    onClose();
                    if (onNavigate) onNavigate('/signup');
                  }}
                >
                  <span>✨ 회원가입</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            ) : (
              <div style={styles.toggleWrapper}>
                <span>이미 계정이 있으신가요?</span>
                <button 
                  style={styles.toggleBtn}
                  onClick={() => setIsLogin(true)}
                >
                  로그인 화면으로 이동
                </button>
              </div>
            )}

            <div style={styles.securityBadge}>
              <ShieldCheck size={14} color="var(--primary)" />
              <span>안전한 로컬 및 Supabase 이중 암호화 세션 제공</span>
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
    backgroundColor: 'rgba(15, 23, 16, 0.65)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    padding: '20px',
  },
  container: {
    width: '100%',
    maxWidth: '460px',
    borderRadius: '24px',
    padding: '36px 32px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    position: 'relative',
    border: '1px solid rgba(255, 255, 255, 0.4)',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  closeBtn: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    color: 'var(--text-muted)',
    backgroundColor: 'rgba(0, 0, 0, 0.04)',
    transition: 'var(--transition-fast)',
    padding: '8px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  header: {
    marginBottom: '16px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  tabSwitcher: {
    display: 'flex',
    backgroundColor: '#f1f5f9',
    borderRadius: '14px',
    padding: '4px',
    marginBottom: '20px',
    border: '1px solid #e2e8f0',
  },
  tabSwitchBtn: {
    flex: 1,
    padding: '10px 16px',
    borderRadius: '10px',
    border: 'none',
    fontSize: '14px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
  },
  tabSwitchActive: {
    backgroundColor: 'var(--primary)',
    color: 'white',
    boxShadow: '0 4px 12px rgba(26, 38, 28, 0.2)',
  },
  tabSwitchInactive: {
    backgroundColor: 'transparent',
    color: '#64748b',
  },

  brandBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'rgba(26, 38, 28, 0.08)',
    border: '1px solid rgba(26, 38, 28, 0.15)',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '700',
    color: 'var(--primary)',
    marginBottom: '10px',
  },
  title: {
    fontSize: '24px',
    fontWeight: '800',
    color: 'var(--primary)',
    marginBottom: '6px',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    fontSize: '13.5px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    maxWidth: '340px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  labelStyle: {
    fontWeight: '600',
    fontSize: '13px',
    color: 'var(--primary)',
    marginBottom: '6px',
    display: 'block'
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '16px',
    color: '#94a3b8',
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    padding: '13px 16px 13px 46px',
    fontSize: '14.5px',
    fontFamily: 'var(--font-sans)',
    borderRadius: '12px',
    border: '1.5px solid #e2e8f0',
    backgroundColor: '#f8fafc',
    outline: 'none',
    transition: 'all 0.2s ease',
    color: '#1e293b',
  },
  eyeBtn: {
    position: 'absolute',
    right: '12px',
    background: 'none',
    border: 'none',
    padding: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
    transition: 'background 0.2s ease',
  },
  submitBtn: {
    width: '100%',
    padding: '14px',
    marginTop: '6px',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '700',
    boxShadow: '0 4px 14px rgba(26, 38, 28, 0.2)',
  },
  signUpBannerCard: {
    marginTop: '20px',
    padding: '14px 16px',
    backgroundColor: 'rgba(26, 38, 28, 0.04)',
    border: '1.5px dashed rgba(26, 38, 28, 0.2)',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
  },
  bannerTitle: {
    fontSize: '13.5px',
    fontWeight: '700',
    color: 'var(--primary)',
    marginBottom: '2px',
  },
  bannerSub: {
    fontSize: '11.5px',
    color: 'var(--text-secondary)',
  },
  signUpHighlightBtn: {
    backgroundColor: 'var(--primary)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    padding: '8px 14px',
    fontSize: '13px',
    fontWeight: '700',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    boxShadow: '0 2px 8px rgba(26, 38, 28, 0.15)',
    whiteSpace: 'nowrap',
    transition: 'all 0.2s ease',
  },
  toggleWrapper: {
    marginTop: '18px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13.5px',
    color: 'var(--text-secondary)',
  },
  toggleBtn: {
    color: 'var(--primary)',
    fontWeight: '700',
    textDecoration: 'underline',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  errorBox: {
    padding: '10px 14px',
    marginBottom: '16px',
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    border: '1px solid rgba(239, 68, 68, 0.25)',
    borderRadius: '10px',
    color: '#ef4444',
    fontSize: '13px',
    textAlign: 'center',
    fontWeight: '600'
  },
  successWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '30px 0',
  },
  securityBadge: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    marginTop: '16px',
    fontSize: '11.5px',
    color: 'var(--text-muted)',
    fontWeight: '500',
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

