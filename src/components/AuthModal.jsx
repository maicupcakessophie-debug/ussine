import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, CheckCircle2 } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API connection
    setTimeout(() => {
      setLoading(false);
      setSuccessMessage(
        isLogin 
          ? '로그인에 성공했습니다! (향후 Supabase 연동 예정)' 
          : '회원가입이 완료되었습니다! (향후 Supabase 연동 예정)'
      );
      
      // Clear inputs
      setEmail('');
      setPassword('');
      setName('');
      setPhone('');

      // Auto close after 2 seconds
      setTimeout(() => {
        setSuccessMessage('');
        onClose();
      }, 2000);
    }, 1200);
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
                  isLogin ? '로그인하기' : '회원가입 완료하기'
                )}
              </button>
            </form>

            <div style={styles.toggleWrapper}>
              <span>{isLogin ? '아직 회원이 아니신가요?' : '이미 계정이 있으신가요?'}</span>
              <button 
                style={styles.toggleBtn}
                onClick={() => {
                  setIsLogin(!isLogin);
                  setSuccessMessage('');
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
