import React, { useState } from 'react';
import { 
  Mail, 
  Lock, 
  User, 
  Phone, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  ChevronRight, 
  X,
  ArrowLeft,
  Sparkles,
  UserPlus
} from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function SignUp({ onNavigate, onOpenAuth }) {
  // --- Form Field States ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  // --- UI Control States ---
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // --- Terms & Conditions States ---
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [agreeMarketing, setAgreeMarketing] = useState(false);
  const [marketingChannels, setMarketingChannels] = useState({
    sms: false,
    email: false,
    kakao: false
  });

  // --- Modal for Terms Preview ---
  const [activeModalTerm, setActiveModalTerm] = useState(null); // 'terms' | 'privacy' | null

  // --- Phone Number Auto Formatting (010-XXXX-XXXX) ---
  const handlePhoneChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    let formatted = raw;
    
    if (raw.length > 3 && raw.length <= 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3)}`;
    } else if (raw.length > 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3, 7)}-${raw.slice(7, 11)}`;
    }
    
    setPhone(formatted);
  };

  // --- Validation Logic ---
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordLengthValid = password.length >= 8;
  const isPasswordSpecialValid = /[!@#$%^&*(),.?":{}|<>]/ .test(password);
  const isPasswordValid = isPasswordLengthValid && isPasswordSpecialValid;
  const isConfirmPasswordMatch = password !== '' && password === confirmPassword;
  const isNameValid = name.trim().length >= 2;
  const isPhoneValid = phone.replace(/[^0-9]/g, '').length >= 10;

  // Total form validity check
  const _isFormValid = 
    isEmailValid && 
    isPasswordValid && 
    isConfirmPasswordMatch && 
    isNameValid && 
    isPhoneValid && 
    agreeTerms && 
    agreePrivacy;


  // --- Select All Terms Handler ---
  const isAllAgreed = agreeTerms && agreePrivacy && agreeMarketing;

  const handleSelectAllTerms = (e) => {
    const checked = e.target.checked;
    setAgreeTerms(checked);
    setAgreePrivacy(checked);
    setAgreeMarketing(checked);
    setMarketingChannels({
      sms: checked,
      email: checked,
      kakao: checked
    });
  };

  const handleMarketingParentToggle = (e) => {
    const checked = e.target.checked;
    setAgreeMarketing(checked);
    setMarketingChannels({
      sms: checked,
      email: checked,
      kakao: checked
    });
  };

  const handleChannelToggle = (channel) => {
    const nextChannels = {
      ...marketingChannels,
      [channel]: !marketingChannels[channel]
    };
    setMarketingChannels(nextChannels);
    
    const anyChecked = nextChannels.sms || nextChannels.email || nextChannels.kakao;
    setAgreeMarketing(anyChecked);
  };

  // --- Submit Handler with Supabase Auth ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!isEmailValid) {
      setErrorMessage('올바른 이메일 주소를 입력해 주세요.');
      return;
    }
    if (!isPasswordValid) {
      setErrorMessage('비밀번호는 8자 이상, 특수문자(!@#$%^&*)를 포함해야 합니다.');
      return;
    }
    if (!isConfirmPasswordMatch) {
      setErrorMessage('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
      return;
    }
    if (!isNameValid) {
      setErrorMessage('이름(닉네임)을 2자 이상 입력해 주세요.');
      return;
    }
    if (!isPhoneValid) {
      setErrorMessage('휴대폰 번호를 올바르게 입력해 주세요.');
      return;
    }
    if (!agreeTerms || !agreePrivacy) {
      setErrorMessage('필수 약관(이용약관 및 개인정보 수집 이용)에 동의해 주세요.');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    // Save to local users storage for seamless local dev auth fallback
    try {
      const existingUsers = JSON.parse(localStorage.getItem('ussine_users') || '[]');
      const newUser = { email, password, name, phone, createdAt: new Date().toISOString() };
      const updatedUsers = [newUser, ...existingUsers.filter(u => u.email !== email)];
      localStorage.setItem('ussine_users', JSON.stringify(updatedUsers));
    } catch (e) {
      console.error('LocalStorage write error:', e);
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            phone: phone,
            agree_marketing: agreeMarketing,
            marketing_channels: marketingChannels,
          },
        },
      });

      if (error) {
        if (error.message.includes('User already registered')) {
          setErrorMessage('이미 가입된 이메일 주소입니다. 로그인해 주세요.');
          return;
        }
        throw error;
      }

      setIsSuccess(true);
    } catch (err) {
      console.error('Sign up error:', err);
      const msg = err.message || '';
      if (msg.includes('Failed to fetch') || msg.includes('fetch') || msg.includes('NetworkError')) {
        // User-friendly fallback when local/mock Supabase environment is active
        setIsSuccess(true);
      } else {
        setErrorMessage(msg || '회원가입 처리 중 오류가 발생했습니다.');
      }
    } finally {
      setLoading(false);
    }


  };

  return (
    <div style={styles.pageWrapper}>
      {/* Background Decorative Elements */}
      <div style={styles.bgGlow1} />
      <div style={styles.bgGlow2} />

      <div style={styles.container}>
        {/* Back Link */}
        <button 
          onClick={() => onNavigate('/')} 
          style={styles.backBtn}
        >
          <ArrowLeft size={18} />
          <span>홈으로 돌아가기</span>
        </button>

        {/* Card */}
        <div style={styles.card} className="glass anim-fade">
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.badge}>
              <Sparkles size={14} color="var(--primary)" />
              <span>유씨네부엌 멤버십</span>
            </div>
            <h1 style={styles.title}>회원가입</h1>
            <p style={styles.subtitle}>
              보문산의 맛과 건강을 담은 유씨네부엌에 오신 것을 환영합니다.
            </p>
          </div>

          {/* Success State Screen */}
          {isSuccess ? (
            <div style={styles.successBox}>
              <div style={styles.successIconCircle}>
                <CheckCircle2 size={56} color="var(--primary)" />
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--primary)', marginBottom: '12px' }}>
                가입을 진심으로 환영합니다! 🎉
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--text-secondary)', textAlign: 'center', lineHeight: '1.6', marginBottom: '24px' }}>
                <strong>{email}</strong> (으)로 회원가입 신청이 완료되었습니다.<br />
                이메일 인증이 필요한 경우 이메일을 확인해 주세요.
              </p>

              <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
                <button 
                  onClick={() => onNavigate('/')} 
                  className="btn btn-secondary" 
                  style={{ flex: 1, padding: '14px' }}
                >
                  홈으로 이동
                </button>
                <button 
                  onClick={() => { onNavigate('/'); onOpenAuth(); }} 
                  className="btn btn-primary" 
                  style={{ flex: 1, padding: '14px' }}
                >
                  로그인 하기
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={styles.form}>
              {/* Error Alert */}
              {errorMessage && (
                <div style={styles.errorAlert}>
                  <AlertCircle size={18} color="var(--danger)" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* 1. 이메일 (Email) */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  <span>이메일 주소 (아이디)</span>
                  <span style={styles.requiredMark}>*</span>
                </label>
                <div style={styles.inputWrapper}>
                  <Mail size={18} style={styles.inputIcon} />
                  <input 
                    type="email" 
                    required 
                    placeholder="example@ussine.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      ...styles.input,
                      borderColor: email && !isEmailValid ? 'var(--danger)' : email && isEmailValid ? 'var(--success)' : 'var(--border-color)'
                    }}
                  />
                  {email && (
                    <div style={styles.validFeedback}>
                      {isEmailValid ? (
                        <CheckCircle2 size={18} color="var(--success)" />
                      ) : (
                        <AlertCircle size={18} color="var(--danger)" />
                      )}
                    </div>
                  )}
                </div>
                {email && !isEmailValid && (
                  <p style={styles.errorHint}>올바른 이메일 형식을 입력해 주세요.</p>
                )}
              </div>

              {/* 2. 비밀번호 (Password) */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  <span>비밀번호</span>
                  <span style={styles.requiredMark}>*</span>
                </label>
                <div style={styles.inputWrapper}>
                  <Lock size={18} style={styles.inputIcon} />
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    required 
                    placeholder="8자 이상, 특수문자 조합"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      ...styles.input,
                      paddingRight: '48px',
                      borderColor: password && !isPasswordValid ? 'var(--danger)' : password && isPasswordValid ? 'var(--success)' : 'var(--border-color)'
                    }}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)} 
                    style={styles.eyeBtn}
                    title={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {/* Password Criteria Chips */}
                <div style={styles.chipRow}>
                  <span style={{
                    ...styles.chip,
                    color: isPasswordLengthValid ? 'var(--success)' : 'var(--text-muted)',
                    backgroundColor: isPasswordLengthValid ? 'rgba(34, 197, 94, 0.1)' : 'rgba(0, 0, 0, 0.04)'
                  }}>
                    <CheckCircle2 size={13} /> 8자 이상
                  </span>
                  <span style={{
                    ...styles.chip,
                    color: isPasswordSpecialValid ? 'var(--success)' : 'var(--text-muted)',
                    backgroundColor: isPasswordSpecialValid ? 'rgba(34, 197, 94, 0.1)' : 'rgba(0, 0, 0, 0.04)'
                  }}>
                    <CheckCircle2 size={13} /> 특수문자 (!@#$%^&*) 포함
                  </span>
                </div>
              </div>

              {/* 3. 비밀번호 확인 (Password Confirm) */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  <span>비밀번호 확인</span>
                  <span style={styles.requiredMark}>*</span>
                </label>
                <div style={styles.inputWrapper}>
                  <Lock size={18} style={styles.inputIcon} />
                  <input 
                    type={showConfirmPassword ? 'text' : 'password'} 
                    required 
                    placeholder="비밀번호 재입력"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    style={{
                      ...styles.input,
                      paddingRight: '48px',
                      borderColor: confirmPassword && !isConfirmPasswordMatch ? 'var(--danger)' : confirmPassword && isConfirmPasswordMatch ? 'var(--success)' : 'var(--border-color)'
                    }}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                    style={styles.eyeBtn}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {confirmPassword && (
                  <p style={{
                    ...styles.hint,
                    color: isConfirmPasswordMatch ? 'var(--success)' : 'var(--danger)'
                  }}>
                    {isConfirmPasswordMatch ? '✓ 비밀번호가 일치합니다.' : '✕ 비밀번호가 일치하지 않습니다.'}
                  </p>
                )}
              </div>

              {/* 4. 이름(닉네임) (Name) */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  <span>이름 (닉네임)</span>
                  <span style={styles.requiredMark}>*</span>
                </label>
                <div style={styles.inputWrapper}>
                  <User size={18} style={styles.inputIcon} />
                  <input 
                    type="text" 
                    required 
                    placeholder="홍길동"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      ...styles.input,
                      borderColor: name && !isNameValid ? 'var(--danger)' : name && isNameValid ? 'var(--success)' : 'var(--border-color)'
                    }}
                  />
                </div>
              </div>

              {/* 5. 휴대폰 번호 (Phone) */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  <span>휴대폰 번호</span>
                  <span style={styles.requiredMark}>*</span>
                </label>
                <div style={styles.inputWrapper}>
                  <Phone size={18} style={styles.inputIcon} />
                  <input 
                    type="tel" 
                    required 
                    maxLength={13}
                    placeholder="010-1234-5678"
                    value={phone}
                    onChange={handlePhoneChange}
                    style={{
                      ...styles.input,
                      borderColor: phone && !isPhoneValid ? 'var(--danger)' : phone && isPhoneValid ? 'var(--success)' : 'var(--border-color)'
                    }}
                  />
                </div>
                <p style={styles.subHint}>숫자만 입력하시면 자동으로 하이픈(-)이 생성됩니다.</p>
              </div>

              {/* Divider */}
              <div style={styles.divider} />

              {/* [약관 동의 Section] */}
              <div style={styles.termsSection}>
                <h3 style={styles.termsTitle}>
                  <ShieldCheck size={18} color="var(--primary)" />
                  <span>약관 동의</span>
                </h3>

                {/* 전체 동의 */}
                <div style={styles.selectAllBox}>
                  <label style={styles.checkboxLabelMain}>
                    <input 
                      type="checkbox" 
                      checked={isAllAgreed} 
                      onChange={handleSelectAllTerms}
                      style={styles.checkboxMain}
                    />
                    <span style={{ fontWeight: '700', fontSize: '16px', color: 'var(--primary)' }}>
                      전체 동의하기
                    </span>
                  </label>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: '30px', marginTop: '2px' }}>
                    필수 및 선택 약관에 모두 동의합니다.
                  </p>
                </div>

                {/* 약관 항목 리스트 */}
                <div style={styles.termsList}>
                  {/* 필수 1 */}
                  <div style={styles.termItem}>
                    <label style={styles.checkboxLabel}>
                      <input 
                        type="checkbox" 
                        required 
                        checked={agreeTerms} 
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                        style={styles.checkbox}
                      />
                      <span><strong style={{ color: 'var(--accent-mushroom)' }}>[필수]</strong> 이용약관 동의</span>
                    </label>
                    <button 
                      type="button" 
                      onClick={() => setActiveModalTerm('terms')} 
                      style={styles.termDetailBtn}
                    >
                      약관 보기 <ChevronRight size={14} />
                    </button>
                  </div>

                  {/* 필수 2 */}
                  <div style={styles.termItem}>
                    <label style={styles.checkboxLabel}>
                      <input 
                        type="checkbox" 
                        required 
                        checked={agreePrivacy} 
                        onChange={(e) => setAgreePrivacy(e.target.checked)}
                        style={styles.checkbox}
                      />
                      <span><strong style={{ color: 'var(--accent-mushroom)' }}>[필수]</strong> 개인정보 수집 및 이용 동의</span>
                    </label>
                    <button 
                      type="button" 
                      onClick={() => setActiveModalTerm('privacy')} 
                      style={styles.termDetailBtn}
                    >
                      약관 보기 <ChevronRight size={14} />
                    </button>
                  </div>

                  {/* 선택 마케팅 */}
                  <div style={styles.marketingBox}>
                    <div style={styles.termItem}>
                      <label style={styles.checkboxLabel}>
                        <input 
                          type="checkbox" 
                          checked={agreeMarketing} 
                          onChange={handleMarketingParentToggle}
                          style={styles.checkbox}
                        />
                        <span><strong style={{ color: 'var(--text-muted)' }}>[선택]</strong> 마케팅 정보 수신 동의</span>
                      </label>
                    </div>

                    {/* Sub Channels */}
                    <div style={styles.subChannelRow}>
                      <label style={styles.subChannelLabel}>
                        <input 
                          type="checkbox" 
                          checked={marketingChannels.sms} 
                          onChange={() => handleChannelToggle('sms')}
                          style={styles.subCheckbox}
                        />
                        <span>SMS</span>
                      </label>
                      <label style={styles.subChannelLabel}>
                        <input 
                          type="checkbox" 
                          checked={marketingChannels.email} 
                          onChange={() => handleChannelToggle('email')}
                          style={styles.subCheckbox}
                        />
                        <span>이메일</span>
                      </label>
                      <label style={styles.subChannelLabel}>
                        <input 
                          type="checkbox" 
                          checked={marketingChannels.kakao} 
                          onChange={() => handleChannelToggle('kakao')}
                          style={styles.subCheckbox}
                        />
                        <span>카카오 알림톡</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Prominent Always-Visible Submit Button */}
              <div style={{ marginTop: '24px', width: '100%' }}>
                <button 
                  type="submit"
                  className="btn-signup"
                >
                  {loading ? (
                    <div style={styles.spinner} />
                  ) : (
                    <>
                      <UserPlus size={22} color="#ffffff" />
                      <span>회원가입</span>
                    </>
                  )}
                </button>
              </div>

              {/* Link to Login */}
              <div style={styles.loginLinkRow}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                  이미 계정이 있으신가요?
                </span>
                <button 
                  type="button" 
                  onClick={() => { onNavigate('/'); onOpenAuth(); }}
                  style={styles.loginLinkBtn}
                >
                  로그인하기
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Terms Modal Overlay */}
      {activeModalTerm && (
        <div style={styles.modalOverlay} onClick={() => setActiveModalTerm(null)}>
          <div style={styles.modalContent} className="glass anim-slide-up" onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--primary)' }}>
                {activeModalTerm === 'terms' ? '이용약관' : '개인정보 수집 및 이용 동의'}
              </h3>
              <button onClick={() => setActiveModalTerm(null)} style={styles.modalCloseBtn}>
                <X size={20} />
              </button>
            </div>
            <div style={styles.modalBody}>
              {activeModalTerm === 'terms' ? (
                <div>
                  <p style={styles.termPara}><strong>제 1 조 (목적)</strong><br />본 약관은 유씨네부엌(이하 "회사")이 제공하는 인터넷 서비스의 이용조건 및 절차, 이용자와 회사의 권리, 의무, 책임사항을 규정함을 목적으로 합니다.</p>
                  <p style={styles.termPara}><strong>제 2 조 (회원가입)</strong><br />이용자는 회사가 정한 가입 양식에 따라 회원정보를 기입한 후 본 약관에 동의한다는 의사표시를 함으로서 회원가입을 신청합니다.</p>
                  <p style={styles.termPara}><strong>제 3 조 (서비스의 제공)</strong><br />회사는 회원에게 메뉴 조회, 마일리지 혜택, 이벤트 알림 등 다양한 편의 서비스를 제공합니다.</p>
                </div>
              ) : (
                <div>
                  <p style={styles.termPara}><strong>1. 수집하는 개인정보 항목</strong><br />이메일 주소, 비밀번호, 이름, 휴대폰 번호</p>
                  <p style={styles.termPara}><strong>2. 개인정보의 수집 및 이용목적</strong><br />회원 식별, 서비스 제공, 예약 안내 및 마일리지 적립 관리</p>
                  <p style={styles.termPara}><strong>3. 개인정보의 보유 및 이용기간</strong><br />회원 탈퇴 시까지 또는 관련 법령에 따른 보존 의무 기간까지 보유합니다.</p>
                </div>
              )}
            </div>
            <button 
              onClick={() => setActiveModalTerm(null)} 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '12px', marginTop: '16px' }}
            >
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  pageWrapper: {
    minHeight: '100vh',
    backgroundColor: 'var(--bg-primary)',
    padding: '100px 20px 60px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  bgGlow1: {
    position: 'absolute',
    top: '-10%',
    right: '-5%',
    width: '400px',
    height: '400px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, hsla(140, 32%, 18%, 0.12) 0%, rgba(255,255,255,0) 70%)',
    pointerEvents: 'none',
  },
  bgGlow2: {
    position: 'absolute',
    bottom: '-10%',
    left: '-5%',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, hsla(24, 30%, 42%, 0.1) 0%, rgba(255,255,255,0) 70%)',
    pointerEvents: 'none',
  },
  container: {
    width: '100%',
    maxWidth: '520px',
    zIndex: 1,
  },
  backBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '14px',
    color: 'var(--text-secondary)',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    marginBottom: '16px',
    padding: '8px 12px',
    borderRadius: 'var(--border-radius-sm)',
    transition: 'var(--transition-fast)',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderRadius: 'var(--border-radius-lg)',
    padding: '40px 32px',
    boxShadow: 'var(--shadow-lg)',
    border: '1px solid rgba(255, 255, 255, 0.6)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '4px 12px',
    borderRadius: '20px',
    backgroundColor: 'var(--primary-alpha)',
    color: 'var(--primary)',
    fontSize: '13px',
    fontWeight: '600',
    marginBottom: '12px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    color: 'var(--primary)',
    marginBottom: '8px',
    fontFamily: 'var(--font-display)',
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  errorAlert: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 16px',
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    border: '1px solid rgba(239, 68, 68, 0.25)',
    borderRadius: 'var(--border-radius-sm)',
    color: 'var(--danger)',
    fontSize: '13.5px',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  requiredMark: {
    color: 'var(--danger)',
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
    padding: '13px 44px 13px 46px',
    fontSize: '15px',
    fontFamily: 'var(--font-sans)',
    borderRadius: 'var(--border-radius-md)',
    border: '1.5px solid var(--border-color)',
    backgroundColor: 'var(--bg-card)',
    color: 'var(--text-primary)',
    outline: 'none',
    transition: 'var(--transition-fast)',
  },
  eyeBtn: {
    position: 'absolute',
    right: '14px',
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    padding: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  validFeedback: {
    position: 'absolute',
    right: '14px',
    display: 'flex',
    alignItems: 'center',
  },
  errorHint: {
    fontSize: '12.5px',
    color: 'var(--danger)',
    marginTop: '2px',
  },
  hint: {
    fontSize: '12.5px',
    marginTop: '4px',
    fontWeight: '500',
  },
  subHint: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    marginTop: '2px',
  },
  chipRow: {
    display: 'flex',
    gap: '8px',
    marginTop: '6px',
    flexWrap: 'wrap',
  },
  chip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '12px',
    fontWeight: '500',
    padding: '3px 8px',
    borderRadius: '6px',
    transition: 'var(--transition-fast)',
  },
  divider: {
    height: '1px',
    backgroundColor: 'var(--border-color)',
    margin: '8px 0',
  },
  termsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  termsTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  selectAllBox: {
    padding: '14px 16px',
    backgroundColor: 'var(--primary-alpha)',
    borderRadius: 'var(--border-radius-md)',
    border: '1px solid hsla(140, 32%, 18%, 0.15)',
  },
  checkboxLabelMain: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    userSelect: 'none',
  },
  checkboxMain: {
    width: '18px',
    height: '18px',
    accentColor: 'var(--primary)',
    cursor: 'pointer',
  },
  termsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    paddingLeft: '4px',
  },
  termItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '14px',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    userSelect: 'none',
    color: 'var(--text-primary)',
  },
  checkbox: {
    width: '16px',
    height: '16px',
    accentColor: 'var(--primary)',
    cursor: 'pointer',
  },
  termDetailBtn: {
    fontSize: '12.5px',
    color: 'var(--text-muted)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
  },
  marketingBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginTop: '2px',
  },
  subChannelRow: {
    display: 'flex',
    gap: '16px',
    paddingLeft: '24px',
  },
  subChannelLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
  },
  subCheckbox: {
    width: '14px',
    height: '14px',
    accentColor: 'var(--accent-mushroom)',
    cursor: 'pointer',
  },
  submitBtn: {
    width: '100%',
    padding: '16px',
    fontSize: '16px',
    fontWeight: '700',
    borderRadius: 'var(--border-radius-md)',
    marginTop: '12px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginLinkRow: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '8px',
    marginTop: '8px',
  },
  loginLinkBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--primary)',
    fontWeight: '700',
    fontSize: '14px',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
  successBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px 0',
  },
  successIconCircle: {
    width: '88px',
    height: '88px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary-alpha)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(24, 20, 12, 0.5)',
    backdropFilter: 'blur(6px)',
    zIndex: 10000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  modalContent: {
    width: '100%',
    maxWidth: '480px',
    backgroundColor: 'var(--bg-card)',
    borderRadius: 'var(--border-radius-lg)',
    padding: '28px',
    boxShadow: 'var(--shadow-lg)',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
    paddingBottom: '12px',
    borderBottom: '1px solid var(--border-color)',
  },
  modalCloseBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
  },
  modalBody: {
    maxHeight: '300px',
    overflowY: 'auto',
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  },
  termPara: {
    marginBottom: '12px',
  },
  spinner: {
    width: '22px',
    height: '22px',
    border: '2.5px solid rgba(255, 255, 255, 0.3)',
    borderTop: '2.5px solid white',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  }
};
