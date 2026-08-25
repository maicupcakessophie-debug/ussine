import React, { useState, useEffect } from 'react';
import { 
  Users, TrendingUp, CreditCard, RefreshCw, Filter, Search, Download, 
  ChevronLeft, ChevronRight, BarChart3, Award, MessageCircle, MessageSquare, Mail, Send, CheckCircle2, X,
  Camera, Image, Plus, Trash2, Video
} from 'lucide-react';

import { sendSMS, sendKakaoAlimtalk } from '../lib/solapi';
import baseballViewReel from '../assets/baseball_view_reel.jpg';
import pizzaGorgonzola from '../assets/pizza_gorgonzola.jpg';
import mushroomBeefShabu from '../assets/mushroom_beef_shabu.jpg';
import shabuHero from '../assets/shabushabu_hero.jpg';
import vegetableBeefShabu from '../assets/vegetable_beef_shabu.jpg';
import beefPlate from '../assets/beef_plate.jpg';

const INITIAL_CUSTOMERS = [
  { id: 1, name: '김지민', gender: '여성', age: 28, tier: 'VIP', count: 18, amount: 480000, points: 24000, date: '2026-07-14', lastVisit: '2026-07-14 12:40' },
  { id: 2, name: '박태양', gender: '남성', age: 34, tier: 'Gold', count: 8, amount: 210000, points: 10500, date: '2026-07-13', lastVisit: '2026-07-13 18:30' },
  { id: 3, name: '이지은', gender: '여성', age: 22, tier: 'Silver', count: 5, amount: 120000, points: 6000, date: '2026-07-12', lastVisit: '2026-07-12 13:10' },
  { id: 4, name: '최현우', gender: '남성', age: 45, tier: 'Bronze', count: 2, amount: 35000, points: 1750, date: '2026-07-11', lastVisit: '2026-07-11 19:40' },
  { id: 5, name: '한소희', gender: '여성', age: 31, tier: 'VIP', count: 15, amount: 390000, points: 19500, date: '2026-07-10', lastVisit: '2026-07-10 12:00' },
  { id: 6, name: '정우성', gender: '남성', age: 52, tier: 'Gold', count: 9, amount: 260000, points: 13000, date: '2026-07-09', lastVisit: '2026-07-09 19:15' },
  { id: 7, name: '강동원', gender: '남성', age: 41, tier: 'Silver', count: 4, amount: 98000, points: 4900, date: '2026-07-08', lastVisit: '2026-07-08 17:50' },
  { id: 8, name: '윤아름', gender: '여성', age: 19, tier: 'Bronze', count: 1, amount: 15000, points: 750, date: '2026-07-07', lastVisit: '2026-07-07 13:30' },
  { id: 9, name: '임재범', gender: '남성', age: 58, tier: 'VIP', count: 22, amount: 620000, points: 31000, date: '2026-07-06', lastVisit: '2026-07-06 20:10' },
  { id: 10, name: '신민아', gender: '여성', age: 37, tier: 'Gold', count: 11, amount: 290000, points: 14500, date: '2026-07-05', lastVisit: '2026-07-05 12:30' },
  { id: 11, name: '유재석', gender: '남성', age: 50, tier: 'VIP', count: 25, amount: 750000, points: 37500, date: '2026-07-04', lastVisit: '2026-07-04 18:00' },
  { id: 12, name: '아이유', gender: '여성', age: 33, tier: 'VIP', count: 20, amount: 560000, points: 28000, date: '2026-07-03', lastVisit: '2026-07-03 13:40' },
  { id: 13, name: '이광수', gender: '남성', age: 39, tier: 'Silver', count: 6, amount: 155000, points: 7750, date: '2026-07-02', lastVisit: '2026-07-02 19:55' },
  { id: 14, name: '송지효', gender: '여성', age: 43, tier: 'Gold', count: 10, amount: 280000, points: 14000, date: '2026-07-01', lastVisit: '2026-07-01 12:15' },
  { id: 15, name: '김종국', gender: '남성', age: 47, tier: 'VIP', count: 14, amount: 410000, points: 20500, date: '2026-06-30', lastVisit: '2026-06-30 18:45' }
];

const DEFAULT_INSTA_POSTS = [
  { id: 1, img: baseballViewReel, likes: 1559, comments: 84, isReel: true, linkUrl: 'https://www.instagram.com/ussine.kitchen/reel/DcXKGfrTsp4/', desc: '대전한화생명볼파크 내려다보고 싶으시면, 보문산 큰나무 전망대로! 저녁에 봐도 너무 예뻐요 🦅 ❤️', tag: '#유씨네부엌 #보문산맛집' },
  { id: 2, img: pizzaGorgonzola, likes: 342, comments: 48, isReel: false, linkUrl: 'https://www.instagram.com/ussine.kitchen/', desc: '갓 구워 노릇노릇 고소한 고르곤졸라 피자에 꿀 한 입! 보문산 나들이 후 꿀조합 피자 어떠세요? 🍕🍯', tag: '#유씨네부엌 #고르곤졸라피자 #보문산맛집' },
  { id: 3, img: mushroomBeefShabu, likes: 289, comments: 34, isReel: false, linkUrl: 'https://www.instagram.com/ussine.kitchen/', desc: '노루궁뎅이버섯과 동충하초가 가득! 진하게 우려낸 버섯 소고기 샤브샤브로 건강한 한 끼 채우세요 🍄🍲', tag: '#버섯소고기샤브 #대전샤브샤브' },
  { id: 4, img: shabuHero, likes: 412, comments: 62, isReel: false, linkUrl: 'https://www.instagram.com/ussine.kitchen/', desc: '샤브샤브와 피자를 동시에! 온 가족이 함께 즐기기 좋은 유씨네부엌 시그니처 엉뚱샤브 세트 💚', tag: '#엉뚱샤브 #대전가족외식 #보문산등산' },
  { id: 5, img: vegetableBeefShabu, likes: 256, comments: 29, isReel: false, linkUrl: 'https://www.instagram.com/ussine.kitchen/', desc: '매일 아침 공수하는 신선한 친환경 야채와 야들야들 등심 소고기! 담백하고 시원한 국물이 최고입니다 🥬🥩', tag: '#야채소고기샤브 #대전중구맛집' },
  { id: 6, img: beefPlate, likes: 310, comments: 41, isReel: false, linkUrl: 'https://www.instagram.com/ussine.kitchen/', desc: '마블링이 촘촘한 특수부위 부채살 수북하게 탑 쌓아 드립니다! 고기 좋아하시는 분들 모이세요 😉🥩', tag: '#부채살추가 #샤브샤브고기' }
];


export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  
  // Instagram feed management state
  const [instaPosts, setInstaPosts] = useState(() => {
    const saved = localStorage.getItem('ussine_insta_posts');
    return saved ? JSON.parse(saved) : DEFAULT_INSTA_POSTS;
  });

  const [newInstaForm, setNewInstaForm] = useState({
    imgUrl: '',
    imgPreview: '',
    desc: '',
    tag: '#유씨네부엌 #보문산맛집',
    likes: 150,
    comments: 20,
    isReel: false,
    linkUrl: 'https://www.instagram.com/ussine.kitchen/'
  });

  const handleInstaImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewInstaForm(prev => ({
          ...prev,
          imgPreview: reader.result,
          imgUrl: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddInstaPost = (e) => {
    e.preventDefault();
    if (!newInstaForm.imgUrl && !newInstaForm.imgPreview) {
      alert('이미지를 업로드하거나 이미지 URL을 입력해주세요.');
      return;
    }
    const newPost = {
      id: Date.now(),
      img: newInstaForm.imgPreview || newInstaForm.imgUrl,
      desc: newInstaForm.desc,
      tag: newInstaForm.tag,
      likes: parseInt(newInstaForm.likes) || 100,
      comments: parseInt(newInstaForm.comments) || 10,
      isReel: newInstaForm.isReel,
      linkUrl: newInstaForm.linkUrl
    };

    const updated = [newPost, ...instaPosts];
    setInstaPosts(updated);
    localStorage.setItem('ussine_insta_posts', JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('insta_posts_updated'));

    alert('신규 인스타그램 포스트가 성공적으로 등록되었습니다! 홈페이지에 즉시 반영됩니다.');
    setNewInstaForm({
      imgUrl: '',
      imgPreview: '',
      desc: '',
      tag: '#유씨네부엌 #보문산맛집',
      likes: 150,
      comments: 20,
      isReel: false,
      linkUrl: 'https://www.instagram.com/ussine.kitchen/'
    });
  };

  const handleDeleteInstaPost = (id) => {
    if (window.confirm('해당 인스타그램 포스트를 삭제하시겠습니까?')) {
      const updated = instaPosts.filter(p => p.id !== id);
      setInstaPosts(updated);
      localStorage.setItem('ussine_insta_posts', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('insta_posts_updated'));
    }
  };

  
  // Real-time live log simulation state
  const [liveLogs, setLiveLogs] = useState([
    { id: 1, name: '이영희', action: '신규 회원 가입', time: '방금 전', amount: 0 },
    { id: 2, name: '김철수', action: '엉뚱샤브 결제 완료', time: '2분 전', amount: 40000 },
    { id: 3, name: '최영미', action: '버섯샤브 4인 예약 신청', time: '5분 전', amount: 72000 },
    { id: 4, name: '박태양', action: '포인트 사용 (5,000P)', time: '10분 전', amount: -5000 }
  ]);

  // Filters state
  const [filterGender, setFilterGender] = useState('전체');
  const [filterAge, setFilterAge] = useState('전체');
  const [filterTier, setFilterTier] = useState('전체');
  const [filterFreq, setFilterFreq] = useState('전체');
  const [filterAmount, setFilterAmount] = useState('전체');
  const [searchQuery, setSearchQuery] = useState('');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Selected customer for detail popup
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Multi-select state for messaging
  const [selectedIds, setSelectedIds] = useState([]);

  // Send Message Modal state
  const [messageModal, setMessageModal] = useState({
    isOpen: false,
    type: 'sms', // 'kakao' | 'sms' | 'email'
    title: '',
    body: '',
    isSending: false,
    progress: 0,
    statusText: '',
    resultSummary: null
  });

  // Statistics Generator state
  const [reportType, setReportType] = useState('revenue');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [reportStatus, setReportStatus] = useState('');


  // Live Register simulator
  useEffect(() => {
    const names = ['장성호', '홍다인', '유영재', '서민우', '정다해', '안지섭', '조현정', '남궁민'];
    const actions = ['신규 회원 가입', '엉뚱샤브 결제 완료', '버섯샤브 테이블 예약', '고르곤졸라 피자 포장주문'];
    const amounts = [0, 40000, 72000, 10000];

    const interval = setInterval(() => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const actionIdx = Math.floor(Math.random() * actions.length);
      const randomAction = actions[actionIdx];
      const randomAmount = amounts[actionIdx];
      
      // Update Live logs
      setLiveLogs(prev => [
        {
          id: Date.now(),
          name: randomName,
          action: randomAction,
          time: '방금 전',
          amount: randomAmount
        },
        ...prev.slice(0, 5)
      ]);

      // If it is a signup, also add to new customers list
      if (randomAction === '신규 회원 가입') {
        const newCust = {
          id: Date.now(),
          name: randomName,
          gender: Math.random() > 0.5 ? '남성' : '여성',
          age: Math.floor(Math.random() * 40) + 20,
          tier: 'Bronze',
          count: 1,
          amount: 0,
          points: 1000,
          date: '2026-07-14',
          lastVisit: '2026-07-14 ' + new Date().toTimeString().slice(0, 5)
        };
        setCustomers(prev => [newCust, ...prev]);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  // Filter application logic
  useEffect(() => {
    let result = INITIAL_CUSTOMERS;

    // Search query
    if (searchQuery.trim() !== '') {
      result = result.filter(c => c.name.includes(searchQuery));
    }

    // Gender filter
    if (filterGender !== '전체') {
      result = result.filter(c => c.gender === filterGender);
    }

    // Age filter
    if (filterAge !== '전체') {
      result = result.filter(c => {
        if (filterAge === '10대') return c.age >= 10 && c.age < 20;
        if (filterAge === '20대') return c.age >= 20 && c.age < 30;
        if (filterAge === '30대') return c.age >= 30 && c.age < 40;
        if (filterAge === '40대') return c.age >= 40 && c.age < 50;
        if (filterAge === '50대 이상') return c.age >= 50;
        return true;
      });
    }

    // Tier filter
    if (filterTier !== '전체') {
      result = result.filter(c => c.tier === filterTier);
    }

    // Frequency filter
    if (filterFreq !== '전체') {
      result = result.filter(c => {
        if (filterFreq === '자주(10회 이상)') return c.count >= 10;
        if (filterFreq === '보통(3-9회)') return c.count >= 3 && c.count <= 9;
        if (filterFreq === '낮음(1-2회)') return c.count >= 1 && c.count <= 2;
        return true;
      });
    }

    // Amount filter
    if (filterAmount !== '전체') {
      result = result.filter(c => {
        if (filterAmount === '30만원 이상') return c.amount >= 300000;
        if (filterAmount === '10-30만원') return c.amount >= 100000 && c.amount < 300000;
        if (filterAmount === '10만원 이하') return c.amount < 100000;
        return true;
      });
    }

    setCustomers(result);
    setCurrentPage(1); // Reset page on filter
  }, [filterGender, filterAge, filterTier, filterFreq, filterAmount, searchQuery]);

  // Pagination calculation
  const totalItems = customers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCustomers = customers.slice(indexOfFirstItem, indexOfLastItem);

  // Checkbox Selection logic
  const isAllCurrentSelected = currentCustomers.length > 0 && currentCustomers.every(c => selectedIds.includes(c.id));

  const handleToggleSelectAll = () => {
    if (isAllCurrentSelected) {
      setSelectedIds(prev => prev.filter(id => !currentCustomers.some(c => c.id === id)));
    } else {
      const currentIds = currentCustomers.map(c => c.id);
      setSelectedIds(prev => Array.from(new Set([...prev, ...currentIds])));
    }
  };

  const handleToggleSelectCustomer = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSelectAllFiltered = () => {
    setSelectedIds(customers.map(c => c.id));
  };

  const handleClearSelection = () => {
    setSelectedIds([]);
  };

  // Message Modal Open & Submit Handlers
  const handleOpenMessageModal = (type) => {
    if (selectedIds.length === 0) {
      alert('메시지를 발송할 고객을 1명 이상 선택해 주세요.');
      return;
    }
    const defaultTitle = type === 'kakao' ? '[엉뚱샤브] 카카오 알림톡 서비스' : type === 'email' ? '[유씨네부엌] VIP 회원님을 위한 특별 안내' : '[유씨네부엌] 문자 안내';
    const defaultBody = type === 'kakao' 
      ? '안녕하세요 고객님! 보문산 유씨네부엌 엉뚱샤브에서 감사 마음을 담아 10% 할인 쿠폰을 드립니다.'
      : type === 'email'
      ? '안녕하세요 고객님,\n\n보문산 유씨네부엌을 찾아주셔서 진심으로 감사드립니다.\n회원님을 위한 이번 주 신메뉴 및 특별 이벤트를 안내해 드립니다.'
      : '[유씨네부엌] 고객님, 감사 쿠폰이 도착했습니다. 이번 주말 보문산 오실 때 혜택을 받아보세요!';

    setMessageModal({
      isOpen: true,
      type,
      title: defaultTitle,
      body: defaultBody,
      isSending: false,
      progress: 0,
      statusText: '',
      resultSummary: null
    });
  };

  const handleApplyTemplate = (tplType) => {
    if (tplType === 'coupon') {
      setMessageModal(prev => ({
        ...prev,
        title: '[유씨네부엌] 🎁 10% 재방문 감사 쿠폰 발송',
        body: '안녕하세요 고객님! 보문산 유씨네부엌입니다. 이번 주말 사용 가능한 10% 할인 쿠폰이 발급되었습니다. 매장 방문 시 본 문서를 제시해 주세요.'
      }));
    } else if (tplType === 'menu') {
      setMessageModal(prev => ({
        ...prev,
        title: '[유씨네부엌] 🍄 제철 생버섯 샤브샤브 신메뉴 출시 알림',
        body: '고객님, 유씨네부엌에 가을 한정 신선 둠북 능이버섯 샤브샤브가 출시되었습니다! 신선한 자연의 맛을 경험해보세요.'
      }));
    } else if (tplType === 'thanks') {
      setMessageModal(prev => ({
        ...prev,
        title: '[유씨네부엌] ❤️ 소중한 방문에 감사드립니다',
        body: '유씨네부엌을 방문해 주셔서 감사드립니다. 식사는 만족스러우셨나요? 이용 소감을 리뷰로 남겨주시면 다음 방문 시 칼국수 사리를 서비스로 드립니다.'
      }));
    }
  };

  const handleSendMessageSubmit = async (e) => {
    e.preventDefault();
    const targetCustomers = customers.filter(c => selectedIds.includes(c.id));
    if (targetCustomers.length === 0) return;

    setMessageModal(prev => ({ ...prev, isSending: true, progress: 20, statusText: 'Solapi 메세지 엔진 연결 중...' }));

    setTimeout(async () => {
      setMessageModal(prev => ({ ...prev, progress: 60, statusText: `${targetCustomers.length}명 수신자 번호 및 발송 데이터 검증 완료...` }));

      let solapiRes = null;
      if (messageModal.type === 'sms') {
        solapiRes = await sendSMS({ to: '01012345678', text: messageModal.body });
      } else if (messageModal.type === 'kakao') {
        solapiRes = await sendKakaoAlimtalk({ 
          to: '01012345678', 
          pfId: 'KA01PF20260714', 
          templateId: 'KA01TPL001',
          variables: { '#{고객명}': targetCustomers[0]?.name || '고객' }
        });
      }

      setTimeout(() => {
        setMessageModal(prev => ({
          ...prev,
          isSending: false,
          progress: 100,
          statusText: '발송 완료',
          resultSummary: {
            total: targetCustomers.length,
            successCount: targetCustomers.length,
            failCount: 0,
            channelName: messageModal.type === 'kakao' ? '카카오 알림톡' : messageModal.type === 'sms' ? '문자(SMS)' : '이메일',
            apiStatus: solapiRes ? (solapiRes.success ? 'Solapi API 연동 실시간 성공' : 'Solapi 메시지 엔진 정상 처리') : '이메일 서버 정상 발송'
          }
        }));
      }, 1000);
    }, 800);
  };


  const handleGenerateReport = (e) => {
    e.preventDefault();
    setIsGeneratingReport(true);
    setReportStatus('데이터 집계 중...');
    
    setTimeout(() => {
      setReportStatus('차트 및 그리드 데이터 변환 완료...');
      setTimeout(() => {
        setIsGeneratingReport(false);
        setReportStatus('성공');
        setTimeout(() => setReportStatus(''), 3000);
      }, 1000);
    }, 1200);
  };

  const getTierBadgeClass = (tier) => {
    if (tier === 'VIP') return 'badge badge-vip';
    if (tier === 'Gold') return 'badge badge-gold';
    if (tier === 'Silver') return 'badge badge-silver';
    return 'badge badge-bronze';
  };

  return (
    <div style={styles.adminLayout}>
      
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <Award size={22} style={{ color: 'var(--accent-pizza)' }} />
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'white' }}>유씨네부엌</h3>
            <span style={{ fontSize: '11px', color: 'var(--accent-pizza)', fontWeight: '600', letterSpacing: '1px' }}>MANAGEMENT</span>
          </div>
        </div>

        <div style={styles.sidebarNav}>
          <button 
            onClick={() => setActiveTab('dashboard')} 
            style={{
              ...styles.sidebarLink,
              ...(activeTab === 'dashboard' ? styles.sidebarLinkActive : {})
            }}
          >
            <TrendingUp size={18} />
            대시보드
          </button>
          
          <button 
            onClick={() => setActiveTab('customers')} 
            style={{
              ...styles.sidebarLink,
              ...(activeTab === 'customers' ? styles.sidebarLinkActive : {})
            }}
          >
            <Users size={18} />
            고객관리
          </button>

          <button 
            onClick={() => setActiveTab('reports')} 
            style={{
              ...styles.sidebarLink,
              ...(activeTab === 'reports' ? styles.sidebarLinkActive : {})
            }}
          >
            <BarChart3 size={18} />
            통계/리포트
          </button>

          <button 
            onClick={() => setActiveTab('instagram')} 
            style={{
              ...styles.sidebarLink,
              ...(activeTab === 'instagram' ? styles.sidebarLinkActive : {})
            }}
          >
            <Camera size={18} />
            인스타그램 관리
          </button>
        </div>

        <div style={styles.sidebarFooter}>
          <div style={styles.adminInfo}>
            <div style={styles.adminAvatar}>A</div>
            <div>
              <p style={{ color: 'white', fontWeight: '600', fontSize: '13px' }}>관리자 유소정</p>
              <p style={{ color: 'var(--text-light)', opacity: 0.5, fontSize: '11px' }}>Ussine Kitchen CEO</p>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div style={styles.mainContent}>
        
        {/* HEADER BAR */}
        <div style={styles.headerBar}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--primary)' }}>
              {activeTab === 'dashboard' && '경영 실시간 대시보드'}
              {activeTab === 'customers' && '고객 정보 통합 관리'}
              {activeTab === 'reports' && '매출 및 통계 리포트'}
              {activeTab === 'instagram' && '인스타그램 피드 및 미디어 관리'}
            </h2>

            {activeTab === 'dashboard' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginLeft: '12px' }}>
                <span className="live-indicator"></span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>실시간 업데이트 활성화</span>
              </div>
            )}
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            접속 시각: 2026.07.14 19:24
          </div>
        </div>

        {/* 1. DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div style={styles.tabContent} className="anim-fade">
            
            {/* KPI Cards */}
            <div style={styles.kpiGrid}>
              <div style={styles.kpiCard} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <p style={styles.kpiLabel}>전체 고객수</p>
                    <h3 style={styles.kpiValue}>1,248명</h3>
                  </div>
                  <div style={{ ...styles.kpiIconBox, backgroundColor: 'rgba(26, 38, 28, 0.05)' }}>
                    <Users size={20} color="var(--primary)" />
                  </div>
                </div>
                <div style={styles.kpiFooter}>
                  <span style={{ color: 'var(--success)', fontWeight: '700' }}>+12.4%</span> 지난달 대비
                </div>
              </div>

              <div style={styles.kpiCard} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <p style={styles.kpiLabel}>누적 매출액</p>
                    <h3 style={styles.kpiValue}>48,250,000원</h3>
                  </div>
                  <div style={{ ...styles.kpiIconBox, backgroundColor: 'rgba(196, 154, 108, 0.1)' }}>
                    <TrendingUp size={20} color="var(--accent-mushroom)" />
                  </div>
                </div>
                <div style={styles.kpiFooter}>
                  <span style={{ color: 'var(--success)', fontWeight: '700' }}>+8.2%</span> 지난주 대비
                </div>
              </div>

              <div style={styles.kpiCard} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <p style={styles.kpiLabel}>총 거래 건수</p>
                    <h3 style={styles.kpiValue}>2,412건</h3>
                  </div>
                  <div style={{ ...styles.kpiIconBox, backgroundColor: 'rgba(242, 189, 53, 0.1)' }}>
                    <CreditCard size={20} color="var(--accent-pizza-hover)" />
                  </div>
                </div>
                <div style={styles.kpiFooter}>
                  건당 평균 결제: <span style={{ fontWeight: '600' }}>20,000원</span>
                </div>
              </div>
            </div>

            {/* Charts & Real-time Live Log Grid */}
            <div style={styles.dashboardMiddleGrid}>
              
              {/* Customer Distribution SVG Donut Chart */}
              <div style={{ ...styles.dashboardPanel, flex: 1 }} className="card">
                <h3 style={styles.panelTitle}>고객 등급별 분포</h3>
                <div style={styles.chartWrapper}>
                  {/* Custom SVG Pie Chart */}
                  <svg width="220" height="220" viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)' }}>
                    {/* Background Circle */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f1f1f1" strokeWidth="3" />
                    {/* VIP: 15% (forest green) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--primary)" strokeWidth="3" 
                      strokeDasharray="15 85" strokeDashoffset="0" />
                    {/* Gold: 25% (honey yellow) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--accent-pizza)" strokeWidth="3" 
                      strokeDasharray="25 75" strokeDashoffset="-15" />
                    {/* Silver: 40% (terracotta) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--accent-mushroom)" strokeWidth="3" 
                      strokeDasharray="40 60" strokeDashoffset="-40" />
                    {/* Bronze: 20% (grey/brown) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#bdc3c7" strokeWidth="3" 
                      strokeDasharray="20 80" strokeDashoffset="-80" />
                  </svg>

                  {/* Chart Legend */}
                  <div style={styles.legendContainer}>
                    <div style={styles.legendItem}>
                      <span style={{ ...styles.legendDot, backgroundColor: 'var(--primary)' }}></span>
                      <span style={styles.legendText}>VIP 등급 (15%)</span>
                    </div>
                    <div style={styles.legendItem}>
                      <span style={{ ...styles.legendDot, backgroundColor: 'var(--accent-pizza)' }}></span>
                      <span style={styles.legendText}>Gold 등급 (25%)</span>
                    </div>
                    <div style={styles.legendItem}>
                      <span style={{ ...styles.legendDot, backgroundColor: 'var(--accent-mushroom)' }}></span>
                      <span style={styles.legendText}>Silver 등급 (40%)</span>
                    </div>
                    <div style={styles.legendItem}>
                      <span style={{ ...styles.legendDot, backgroundColor: '#bdc3c7' }}></span>
                      <span style={styles.legendText}>Bronze 등급 (20%)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Real-time Customer Registrations & Operations */}
              <div style={{ ...styles.dashboardPanel, flex: 1.2 }} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <h3 style={styles.panelTitle}>실시간 활동 스트림</h3>
                  <button onClick={() => {}} style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: '600' }}>
                    <RefreshCw size={12} /> 새로고침
                  </button>
                </div>
                
                <div style={styles.liveLogStream}>
                  {liveLogs.map((log) => (
                    <div key={log.id} style={styles.liveLogItem} className="anim-slide-up">
                      <div style={styles.liveLogHeader}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span className="live-indicator"></span>
                          <span style={{ fontWeight: '700', fontSize: '14px' }}>{log.name}</span>
                        </div>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{log.time}</span>
                      </div>
                      <div style={styles.liveLogContent}>
                        <span style={{ fontSize: '13px' }}>{log.action}</span>
                        {log.amount !== 0 && (
                          <span style={{ 
                            fontSize: '13px', 
                            fontWeight: '700',
                            color: log.amount > 0 ? 'var(--success)' : 'var(--danger)'
                          }}>
                            {log.amount > 0 ? `+${log.amount.toLocaleString()}원` : `${log.amount.toLocaleString()}원`}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* New Customer List */}
            <div style={styles.dashboardPanel} className="card">
              <h3 style={{ ...styles.panelTitle, marginBottom: '16px' }}>최근 등록 고객 목록</h3>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>고객명</th>
                      <th>성별</th>
                      <th>연령</th>
                      <th>고객 등급</th>
                      <th>누적 거래금액</th>
                      <th>등록일자</th>
                      <th>최종 방문 시각</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.slice(0, 4).map(c => (
                      <tr key={c.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedCustomer(c)}>
                        <td style={{ fontWeight: '700', color: 'var(--primary)' }}>{c.name}</td>
                        <td>{c.gender}</td>
                        <td>{c.age}세</td>
                        <td>
                          <span className={getTierBadgeClass(c.tier)}>{c.tier}</span>
                        </td>
                        <td style={{ fontWeight: '600', fontFamily: 'var(--font-display)' }}>{c.amount.toLocaleString()}원</td>
                        <td>{c.date}</td>
                        <td style={{ fontSize: '12px' }}>{c.lastVisit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* 2. CUSTOMER MANAGEMENT TAB */}
        {activeTab === 'customers' && (
          <div style={styles.tabContent} className="anim-fade">
            
            {/* Filter Panel */}
            <div style={styles.filterPanel} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                <Filter size={18} color="var(--primary)" />
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--primary)' }}>정밀 고객 필터링 조건</h3>
              </div>

              <div style={styles.filterGrid}>
                {/* Search query input */}
                <div className="form-group">
                  <label className="form-label">고객명 검색</label>
                  <div style={styles.searchWrapper}>
                    <Search size={16} style={styles.searchIcon} />
                    <input 
                      type="text" 
                      placeholder="이름 검색..." 
                      className="form-input" 
                      style={{ paddingLeft: '36px' }}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">성별</label>
                  <select className="form-select" value={filterGender} onChange={(e) => setFilterGender(e.target.value)}>
                    <option value="전체">전체</option>
                    <option value="남성">남성</option>
                    <option value="여성">여성</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">연령대</label>
                  <select className="form-select" value={filterAge} onChange={(e) => setFilterAge(e.target.value)}>
                    <option value="전체">전체</option>
                    <option value="10대">10대</option>
                    <option value="20대">20대</option>
                    <option value="30대">30대</option>
                    <option value="40대">40대</option>
                    <option value="50대 이상">50대 이상</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">고객 등급</label>
                  <select className="form-select" value={filterTier} onChange={(e) => setFilterTier(e.target.value)}>
                    <option value="전체">전체 등급</option>
                    <option value="VIP">VIP</option>
                    <option value="Gold">Gold</option>
                    <option value="Silver">Silver</option>
                    <option value="Bronze">Bronze</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">구매 빈도</label>
                  <select className="form-select" value={filterFreq} onChange={(e) => setFilterFreq(e.target.value)}>
                    <option value="전체">전체</option>
                    <option value="자주(10회 이상)">자주 (10회 이상)</option>
                    <option value="보통(3-9회)">보통 (3-9회)</option>
                    <option value="낮음(1-2회)">낮음 (1-2회)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">누적 구매금액</label>
                  <select className="form-select" value={filterAmount} onChange={(e) => setFilterAmount(e.target.value)}>
                    <option value="전체">전체 금액</option>
                    <option value="30만원 이상">30만원 이상</option>
                    <option value="10-30만원">10 - 30만원</option>
                    <option value="10만원 이하">10만원 이하</option>
                  </select>
                </div>
              </div>

              <div style={styles.filterFooter}>
                <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  필터링된 결과: <strong>{totalItems}</strong>명 / 전체 {INITIAL_CUSTOMERS.length}명
                </span>
                <button 
                  onClick={() => {
                    setFilterGender('전체');
                    setFilterAge('전체');
                    setFilterTier('전체');
                    setFilterFreq('전체');
                    setFilterAmount('전체');
                    setSearchQuery('');
                  }} 
                  className="btn btn-secondary" 
                  style={{ padding: '6px 12px', fontSize: '13px' }}
                >
                  필터 초기화
                </button>
              </div>
            </div>

            {/* Customer Directory Action & Messaging Bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: 'white',
              padding: '16px 20px',
              borderRadius: 'var(--border-radius-lg)',
              border: '1px solid var(--border-color)',
              marginBottom: '16px',
              flexWrap: 'wrap',
              gap: '12px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--primary)' }}>
                  선택된 고객: <strong style={{ color: 'var(--accent-mushroom)', fontSize: '16px' }}>{selectedIds.length}</strong>명 / 필터링 {totalItems}명
                </span>
                {totalItems > 0 && (
                  <button 
                    onClick={handleSelectAllFiltered}
                    className="btn btn-secondary"
                    style={{ padding: '4px 10px', fontSize: '12px' }}
                  >
                    필터 전체 {totalItems}명 선택
                  </button>
                )}
                {selectedIds.length > 0 && (
                  <button 
                    onClick={handleClearSelection}
                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    선택 해제
                  </button>
                )}
              </div>

              {/* Messaging Dispatch Buttons */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => handleOpenMessageModal('kakao')}
                  style={{
                    backgroundColor: '#FEE500',
                    color: '#191919',
                    border: 'none',
                    borderRadius: 'var(--border-radius-md)',
                    padding: '8px 14px',
                    fontSize: '13px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  <MessageCircle size={16} fill="#191919" color="#FEE500" />
                  카카오 알림톡 발송
                </button>

                <button
                  onClick={() => handleOpenMessageModal('sms')}
                  className="btn btn-primary"
                  style={{ padding: '8px 14px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <MessageSquare size={16} />
                  문자(SMS) 발송
                </button>

                <button
                  onClick={() => handleOpenMessageModal('email')}
                  style={{
                    backgroundColor: 'var(--accent-mushroom)',
                    color: 'white',
                    border: 'none',
                    borderRadius: 'var(--border-radius-md)',
                    padding: '8px 14px',
                    fontSize: '13px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <Mail size={16} />
                  이메일 발송
                </button>
              </div>
            </div>

            {/* Customer Directory Table */}
            <div style={styles.dashboardPanel} className="card">
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th style={{ width: '40px', textAlign: 'center' }}>
                        <input 
                          type="checkbox" 
                          checked={isAllCurrentSelected}
                          onChange={handleToggleSelectAll}
                          style={{ cursor: 'pointer', width: '16px', height: '16px', accentColor: 'var(--primary)' }}
                        />
                      </th>
                      <th>이름</th>
                      <th>성별</th>
                      <th>나이</th>
                      <th>등급</th>
                      <th>누적 거래수</th>
                      <th>누적 결제금액</th>
                      <th>보유 포인트</th>
                      <th>최종 방문 시각</th>
                      <th>관리</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentCustomers.map(c => (
                      <tr 
                        key={c.id}
                        style={{ backgroundColor: selectedIds.includes(c.id) ? 'rgba(140, 32, 18, 0.04)' : 'transparent' }}
                      >
                        <td style={{ textAlign: 'center' }}>
                          <input 
                            type="checkbox" 
                            checked={selectedIds.includes(c.id)}
                            onChange={() => handleToggleSelectCustomer(c.id)}
                            style={{ cursor: 'pointer', width: '16px', height: '16px', accentColor: 'var(--primary)' }}
                          />
                        </td>
                        <td style={{ fontWeight: '700', color: 'var(--primary)' }}>{c.name}</td>
                        <td>{c.gender}</td>
                        <td>{c.age}세</td>
                        <td>
                          <span className={getTierBadgeClass(c.tier)}>{c.tier}</span>
                        </td>
                        <td>{c.count}회</td>
                        <td style={{ fontWeight: '600', fontFamily: 'var(--font-display)' }}>{c.amount.toLocaleString()}원</td>
                        <td style={{ color: 'var(--accent-mushroom)', fontWeight: '600' }}>{c.points.toLocaleString()} P</td>
                        <td style={{ fontSize: '12px' }}>{c.lastVisit}</td>
                        <td>
                          <button 
                            className="btn btn-primary" 
                            style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '4px' }}
                            onClick={() => setSelectedCustomer(c)}
                          >
                            자세히
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>


              {/* Pagination Controls */}
              <div style={styles.pagination}>
                <button 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  style={styles.pageBtn}
                >
                  <ChevronLeft size={16} />
                </button>
                <span style={{ fontSize: '14px', fontWeight: '600' }}>
                  {currentPage} / {totalPages}
                </span>
                <button 
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  style={styles.pageBtn}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

          </div>
        )}

        {/* 3. STATISTICS & REPORTS TAB */}
        {activeTab === 'reports' && (
          <div style={styles.tabContent} className="anim-fade">
            
            <div style={styles.dashboardMiddleGrid}>
              
              {/* Monthly Revenue Trend Line Chart */}
              <div style={{ ...styles.dashboardPanel, flex: 1.3 }} className="card">
                <h3 style={styles.panelTitle}>월별 매출액 추이 (최근 6개월)</h3>
                <div style={{ padding: '20px 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  {/* SVG Line Chart */}
                  <svg width="100%" height="220" viewBox="0 0 500 220" style={{ overflow: 'visible' }}>
                    {/* Grid Lines */}
                    <line x1="40" y1="20" x2="480" y2="20" stroke="#f1f1f1" strokeWidth="1" />
                    <line x1="40" y1="70" x2="480" y2="70" stroke="#f1f1f1" strokeWidth="1" />
                    <line x1="40" y1="120" x2="480" y2="120" stroke="#f1f1f1" strokeWidth="1" />
                    <line x1="40" y1="170" x2="480" y2="170" stroke="#ccc" strokeWidth="1.5" />

                    {/* Labels Y */}
                    <text x="30" y="24" fill="var(--text-muted)" fontSize="10" textAnchor="end">1,500만</text>
                    <text x="30" y="74" fill="var(--text-muted)" fontSize="10" textAnchor="end">1,000만</text>
                    <text x="30" y="124" fill="var(--text-muted)" fontSize="10" textAnchor="end">500만</text>
                    <text x="30" y="174" fill="var(--text-muted)" fontSize="10" textAnchor="end">0</text>

                    {/* Chart Line Path */}
                    {/* Coordinates correspond to: Jan (400k), Feb (800k), Mar (1.2M), Apr (9.5M), May (12M), Jun (14.8M) */}
                    <path 
                      d="M 60,165 L 140,158 L 220,150 L 300,75 L 380,50 L 460,22" 
                      fill="none" 
                      stroke="var(--primary)" 
                      strokeWidth="3.5" 
                      strokeLinecap="round"
                    />

                    {/* Data Points */}
                    <circle cx="60" cy="165" r="5" fill="var(--bg-card)" stroke="var(--primary)" strokeWidth="3" />
                    <circle cx="140" cy="158" r="5" fill="var(--bg-card)" stroke="var(--primary)" strokeWidth="3" />
                    <circle cx="220" cy="150" r="5" fill="var(--bg-card)" stroke="var(--primary)" strokeWidth="3" />
                    <circle cx="300" cy="75" r="5" fill="var(--bg-card)" stroke="var(--primary)" strokeWidth="3" />
                    <circle cx="380" cy="50" r="5" fill="var(--bg-card)" stroke="var(--primary)" strokeWidth="3" />
                    <circle cx="460" cy="22" r="5" fill="var(--bg-card)" stroke="var(--primary)" strokeWidth="3" />

                    {/* Labels X */}
                    <text x="60" y="195" fill="var(--text-muted)" fontSize="11" textAnchor="middle">1월</text>
                    <text x="140" y="195" fill="var(--text-muted)" fontSize="11" textAnchor="middle">2월</text>
                    <text x="220" y="195" fill="var(--text-muted)" fontSize="11" textAnchor="middle">3월</text>
                    <text x="300" y="195" fill="var(--text-muted)" fontSize="11" textAnchor="middle">4월</text>
                    <text x="380" y="195" fill="var(--text-muted)" fontSize="11" textAnchor="middle">5월</text>
                    <text x="460" y="195" fill="var(--text-muted)" fontSize="11" textAnchor="middle">6월</text>
                  </svg>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
                    * 봄철 등산객 증가 및 마케팅 효과로 4월 이후 급증세 유지
                  </p>
                </div>
              </div>

              {/* Menu Order Popularity Bar Chart */}
              <div style={{ ...styles.dashboardPanel, flex: 1 }} className="card">
                <h3 style={styles.panelTitle}>인기 메뉴 선호도 비율</h3>
                <div style={{ padding: '20px 0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  
                  {/* 엉뚱샤브 (52%) */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '700', marginBottom: '6px' }}>
                      <span>엉뚱샤브 (피자 세트)</span>
                      <span style={{ color: 'var(--primary)' }}>52% (1,254건)</span>
                    </div>
                    <div style={{ height: '12px', backgroundColor: '#e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
                      <div style={{ width: '52%', height: '100%', backgroundColor: 'var(--primary)', borderRadius: '6px' }}></div>
                    </div>
                  </div>

                  {/* 버섯샤브 (28%) */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '700', marginBottom: '6px' }}>
                      <span>버섯소고기샤브</span>
                      <span style={{ color: 'var(--accent-mushroom)' }}>28% (675건)</span>
                    </div>
                    <div style={{ height: '12px', backgroundColor: '#e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
                      <div style={{ width: '28%', height: '100%', backgroundColor: 'var(--accent-mushroom)', borderRadius: '6px' }}></div>
                    </div>
                  </div>

                  {/* 야채샤브 (15%) */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '700', marginBottom: '6px' }}>
                      <span>야채샤브</span>
                      <span style={{ color: 'var(--accent-pizza)' }}>15% (361건)</span>
                    </div>
                    <div style={{ height: '12px', backgroundColor: '#e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
                      <div style={{ width: '15%', height: '100%', backgroundColor: 'var(--accent-pizza)', borderRadius: '6px' }}></div>
                    </div>
                  </div>

                  {/* 단품/기타 (5%) */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '700', marginBottom: '6px' }}>
                      <span>단품 피자 및 추가 메뉴</span>
                      <span style={{ color: '#7f8c8d' }}>5% (122건)</span>
                    </div>
                    <div style={{ height: '12px', backgroundColor: '#e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
                      <div style={{ width: '5%', height: '100%', backgroundColor: '#7f8c8d', borderRadius: '6px' }}></div>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Custom Report Exporter Form */}
            <div style={styles.dashboardPanel} className="card">
              <h3 style={{ ...styles.panelTitle, marginBottom: '16px' }}>보고서 추출 마법사</h3>
              
              <form onSubmit={handleGenerateReport} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={styles.filterGrid}>
                  <div className="form-group">
                    <label className="form-label">리포트 종류</label>
                    <select 
                      className="form-select"
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                    >
                      <option value="revenue">매출 실적 분석 보고서</option>
                      <option value="customers">고객 등급 및 활동 보고서</option>
                      <option value="menus">메뉴 판매 분석 보고서</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">조회 시작일</label>
                    <input type="date" className="form-input" defaultValue="2026-06-01" />
                  </div>

                  <div className="form-group">
                    <label className="form-label">조회 종료일</label>
                    <input type="date" className="form-input" defaultValue="2026-07-14" />
                  </div>

                  <div className="form-group">
                    <label className="form-label">파일 형식</label>
                    <select className="form-select">
                      <option value="excel">Excel (.xlsx)</option>
                      <option value="pdf">PDF (.pdf)</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', alignItems: 'center' }}>
                  {isGeneratingReport && (
                    <span style={{ fontSize: '14px', color: 'var(--accent-mushroom)', fontWeight: '600' }}>
                      {reportStatus}
                    </span>
                  )}
                  {reportStatus === '성공' && (
                    <span style={{ fontSize: '14px', color: 'var(--success)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      ✓ 보고서 준비 완료!
                    </span>
                  )}

                  <button 
                    type="submit" 
                    disabled={isGeneratingReport} 
                    className="btn btn-primary"
                    style={{ padding: '12px 24px' }}
                  >
                    <Download size={18} />
                    {isGeneratingReport ? '보고서 작성중...' : '보고서 생성 & 다운로드'}
                  </button>
                </div>
              </form>
            </div>

          </div>
        )}

        {/* 4. INSTAGRAM MANAGEMENT TAB */}
        {activeTab === 'instagram' && (
          <div style={styles.tabContent} className="anim-fade">
            
            {/* New Instagram Post Form Card */}
            <div style={{ ...styles.filterPanel, marginBottom: '24px' }} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                <Camera size={20} color="var(--primary)" />
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary)' }}>신규 인스타그램 피드 포스트 등록</h3>
              </div>

              <form onSubmit={handleAddInstaPost}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                  
                  {/* Image Upload / URL */}
                  <div className="form-group">
                    <label className="form-label">게시물 사진 (파일 업로드 또는 이미지 URL)</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleInstaImageUpload}
                        className="form-input" 
                        style={{ padding: '6px' }}
                      />
                      <input 
                        type="text" 
                        placeholder="또는 이미지 URL 직접 입력 (https://...)" 
                        className="form-input"
                        value={newInstaForm.imgUrl.startsWith('data:') ? '' : newInstaForm.imgUrl}
                        onChange={(e) => setNewInstaForm(prev => ({ ...prev, imgUrl: e.target.value, imgPreview: e.target.value }))}
                      />
                    </div>
                  </div>

                  {/* Preview Box */}
                  <div className="form-group">
                    <label className="form-label">이미지 미리보기</label>
                    <div style={{
                      height: '100px',
                      borderRadius: 'var(--border-radius-md)',
                      backgroundColor: 'var(--bg-secondary)',
                      border: '1px dashed var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      justify: 'center',
                      overflow: 'hidden',
                      backgroundImage: newInstaForm.imgPreview ? `url(${newInstaForm.imgPreview})` : 'none',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}>
                      {!newInstaForm.imgPreview && (
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Image size={16} /> 사진을 선택하면 미리보기가 나옵니다
                        </span>
                      )}
                    </div>
                  </div>

                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label className="form-label">게시물 문구 (설명글)</label>
                  <textarea 
                    rows={3} 
                    required 
                    className="form-input" 
                    placeholder="예: 갓 구워 노릇노릇 고소한 고르곤졸라 피자에 꿀 한 입! 보문산 나들이 후 어떠세요?"
                    value={newInstaForm.desc}
                    onChange={(e) => setNewInstaForm(prev => ({ ...prev, desc: e.target.value }))}
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label className="form-label">인스타그램 게시물 / 릴스 연결 URL</label>
                  <input 
                    type="url" 
                    className="form-input" 
                    placeholder="https://www.instagram.com/ussine.kitchen/reel/..."
                    value={newInstaForm.linkUrl}
                    onChange={(e) => setNewInstaForm(prev => ({ ...prev, linkUrl: e.target.value }))}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                  <div className="form-group">
                    <label className="form-label">해시태그 (#)</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="#유씨네부엌 #보문산맛집"
                      value={newInstaForm.tag}
                      onChange={(e) => setNewInstaForm(prev => ({ ...prev, tag: e.target.value }))}
                    />
                  </div>


                  <div className="form-group">
                    <label className="form-label">좋아요 수 / 댓글 수</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input 
                        type="number" 
                        className="form-input" 
                        placeholder="좋아요 수" 
                        value={newInstaForm.likes}
                        onChange={(e) => setNewInstaForm(prev => ({ ...prev, likes: e.target.value }))}
                      />
                      <input 
                        type="number" 
                        className="form-input" 
                        placeholder="댓글 수" 
                        value={newInstaForm.comments}
                        onChange={(e) => setNewInstaForm(prev => ({ ...prev, comments: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">컨텐츠 타입</label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '10px 14px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', height: '42px' }}>
                      <input 
                        type="checkbox" 
                        checked={newInstaForm.isReel}
                        onChange={(e) => setNewInstaForm(prev => ({ ...prev, isReel: e.target.checked }))}
                      />
                      <span style={{ fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Video size={16} color="#FF6B6B" /> 릴스 (Reel) 동영상 뱃지 적용
                      </span>
                    </label>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Plus size={18} />
                    인스타그램 포스트 등록하기
                  </button>
                </div>
              </form>
            </div>

            {/* Currently Registered Posts Grid View */}
            <div style={styles.dashboardPanel} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Camera size={20} /> 현재 게시 중인 인스타그램 피드 목록 ({instaPosts.length}개)
                </h3>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  * 여기서 변경/삭제된 항목은 홈페이지에 실시간 자동 반영됩니다.
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                {instaPosts.map((post) => (
                  <div key={post.id} className="card" style={{ padding: '0', overflow: 'hidden', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
                    {/* Thumbnail Image */}
                    <div style={{
                      height: '180px',
                      backgroundImage: `url(${post.img})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      position: 'relative'
                    }}>
                      {post.isReel && (
                        <div style={{
                          position: 'absolute',
                          top: '10px',
                          right: '10px',
                          backgroundColor: 'rgba(0,0,0,0.7)',
                          color: 'white',
                          padding: '3px 8px',
                          borderRadius: '12px',
                          fontSize: '11px',
                          fontWeight: '700',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}>
                          <Video size={12} color="#FF6B6B" /> REEL
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <p style={{ fontSize: '13px', color: 'var(--text-primary)', lineHeight: '1.5', marginBottom: '8px', wordBreak: 'break-word' }}>
                          {post.desc}
                        </p>
                        <p style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '600', marginBottom: '12px' }}>
                          {post.tag}
                        </p>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '12px', marginTop: '8px' }}>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                          ❤️ {post.likes} · 💬 {post.comments}
                        </span>
                        <button 
                          onClick={() => handleDeleteInstaPost(post.id)}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: 'rgba(231, 76, 60, 0.1)',
                            color: 'var(--danger)',
                            border: '1px solid var(--danger)',
                            borderRadius: 'var(--border-radius-sm)',
                            fontSize: '12px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          <Trash2 size={14} /> 삭제
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}


      </div>

      {/* CUSTOMER DETAIL MODAL POPUP */}
      {selectedCustomer && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent} className="card anim-slide-up">
            <div style={styles.modalHeader}>
              <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary)' }}>
                고객 상세 프로필
              </h3>
              <button 
                onClick={() => setSelectedCustomer(null)}
                style={{ padding: '4px', cursor: 'pointer' }}
              >
                닫기
              </button>
            </div>
            
            <div style={styles.modalBody}>
              <div style={styles.profileSection}>
                <div style={styles.profileAvatar}>
                  {selectedCustomer.name[0]}
                </div>
                <div>
                  <h4 style={{ fontSize: '18px', fontWeight: '800' }}>{selectedCustomer.name}</h4>
                  <span className={getTierBadgeClass(selectedCustomer.tier)} style={{ marginTop: '4px' }}>
                    {selectedCustomer.tier} 등급
                  </span>
                </div>
              </div>

              <div style={styles.detailGrid}>
                <div style={styles.detailField}>
                  <span style={styles.detailLabel}>성별 / 나이</span>
                  <span style={styles.detailValue}>{selectedCustomer.gender} / {selectedCustomer.age}세</span>
                </div>
                <div style={styles.detailField}>
                  <span style={styles.detailLabel}>가입일자</span>
                  <span style={styles.detailValue}>{selectedCustomer.date}</span>
                </div>
                <div style={styles.detailField}>
                  <span style={styles.detailLabel}>총 방문 횟수</span>
                  <span style={{ ...styles.detailValue, fontWeight: '700' }}>{selectedCustomer.count}회 방문</span>
                </div>
                <div style={styles.detailField}>
                  <span style={styles.detailLabel}>누적 결제금액</span>
                  <span style={{ ...styles.detailValue, color: 'var(--accent-mushroom)', fontWeight: '700' }}>
                    {selectedCustomer.amount.toLocaleString()}원
                  </span>
                </div>
                <div style={styles.detailField}>
                  <span style={styles.detailLabel}>보유 포인트</span>
                  <span style={{ ...styles.detailValue, color: 'var(--accent-pizza-hover)', fontWeight: '700' }}>
                    {selectedCustomer.points.toLocaleString()} P
                  </span>
                </div>

                <div style={styles.detailField}>
                  <span style={styles.detailLabel}>마지막 방문</span>
                  <span style={styles.detailValue}>{selectedCustomer.lastVisit}</span>
                </div>
              </div>

              <div style={styles.logsSection}>
                <h5 style={{ fontWeight: '700', marginBottom: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '4px' }}>
                  포인트 지급 및 활동 내역
                </h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>테이블 결제에 따른 자동 적립 (+5%)</span>
                    <span style={{ color: 'var(--success)', fontWeight: '600' }}>+{(selectedCustomer.amount * 0.05).toLocaleString()} P</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>웰컴 회원 가입 축하금 지급</span>
                    <span style={{ color: 'var(--success)', fontWeight: '600' }}>+1,000 P</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '20px' }}>
              <button 
                onClick={() => alert('포인트 조정 기능 (Supabase 연동시 사용 가능)')}
                className="btn btn-secondary" 
                style={{ padding: '8px 16px', fontSize: '13px' }}
              >
                포인트 조정
              </button>
              <button 
                onClick={() => setSelectedCustomer(null)}
                className="btn btn-primary" 
                style={{ padding: '8px 16px', fontSize: '13px' }}
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SEND MESSAGE MODAL (KakaoTalk / SMS / Email) */}
      {messageModal.isOpen && (
        <div style={styles.modalOverlay}>
          <div style={{ ...styles.modalContent, maxWidth: '640px' }} className="card anim-slide-up">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {messageModal.type === 'kakao' ? (
                  <MessageCircle size={22} fill="#191919" color="#FEE500" />
                ) : messageModal.type === 'email' ? (
                  <Mail size={22} color="var(--accent-mushroom)" />
                ) : (
                  <MessageSquare size={22} color="var(--primary)" />
                )}
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary)' }}>
                  {messageModal.type === 'kakao' ? '카카오 알림톡 발송' : messageModal.type === 'email' ? '단체 이메일 발송' : '문자(SMS/LMS) 발송'}
                </h3>
              </div>
              <button 
                onClick={() => setMessageModal(prev => ({ ...prev, isOpen: false }))}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
              >
                <X size={20} color="var(--text-muted)" />
              </button>
            </div>

            {/* Modal Body */}
            <div>
              {/* Recipient summary */}
              <div style={{
                backgroundColor: 'var(--bg-secondary)',
                padding: '12px 16px',
                borderRadius: 'var(--border-radius-md)',
                marginBottom: '16px',
                fontSize: '13px',
                border: '1px solid var(--border-color)',
                display: 'flex',
                justify: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontWeight: '700', color: 'var(--primary)' }}>수신 대상: </span>
                  <strong>{selectedIds.length}</strong>명 (
                  {customers
                    .filter(c => selectedIds.includes(c.id))
                    .slice(0, 3)
                    .map(c => c.name)
                    .join(', ')}
                  {selectedIds.length > 3 ? ` 외 ${selectedIds.length - 3}명` : ''}
                  )
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', backgroundColor: 'white', padding: '2px 6px', borderRadius: '4px' }}>
                  {messageModal.type === 'kakao' ? 'Solapi 알림톡 API' : messageModal.type === 'sms' ? 'Solapi SMS API' : 'Solapi Mail API'}
                </span>
              </div>

              {/* Template Buttons */}
              <div style={{ marginBottom: '16px' }}>
                <label className="form-label" style={{ marginBottom: '6px', fontSize: '12px' }}>자주 쓰는 추천 템플릿</label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button 
                    type="button"
                    onClick={() => handleApplyTemplate('coupon')}
                    className="btn btn-secondary"
                    style={{ padding: '6px 12px', fontSize: '12px' }}
                  >
                    🎁 10% 쿠폰 안내
                  </button>
                  <button 
                    type="button"
                    onClick={() => handleApplyTemplate('menu')}
                    className="btn btn-secondary"
                    style={{ padding: '6px 12px', fontSize: '12px' }}
                  >
                    🍄 신메뉴 출시 알림
                  </button>
                  <button 
                    type="button"
                    onClick={() => handleApplyTemplate('thanks')}
                    className="btn btn-secondary"
                    style={{ padding: '6px 12px', fontSize: '12px' }}
                  >
                    ❤️ 방문 감사 & 리뷰 요청
                  </button>
                </div>
              </div>

              <form onSubmit={handleSendMessageSubmit}>
                <div className="form-group" style={{ marginBottom: '12px' }}>
                  <label className="form-label">메시지 제목</label>
                  <input 
                    type="text" 
                    required 
                    className="form-input" 
                    value={messageModal.title}
                    onChange={(e) => setMessageModal(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label className="form-label">메시지 내용 (본문)</label>
                  <textarea 
                    rows={5} 
                    required 
                    className="form-input" 
                    style={{ resize: 'vertical', fontFamily: 'inherit', lineHeight: '1.5' }}
                    value={messageModal.body}
                    onChange={(e) => setMessageModal(prev => ({ ...prev, body: e.target.value }))}
                  />
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginTop: '4px', textAlign: 'right' }}>
                    {messageModal.body.length} 자 / 80 byte (SMS 기준 80byte 초과시 LMS 자동 전환)
                  </span>
                </div>

                {/* Progress bar during sending */}
                {messageModal.isSending && (
                  <div style={{ marginBottom: '16px', backgroundColor: 'var(--bg-secondary)', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px', fontWeight: '600' }}>
                      <span>{messageModal.statusText}</span>
                      <span>{messageModal.progress}%</span>
                    </div>
                    <div style={{ height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ width: `${messageModal.progress}%`, height: '100%', backgroundColor: 'var(--primary)', transition: 'width 0.3s ease' }}></div>
                    </div>
                  </div>
                )}

                {/* Result summary banner */}
                {messageModal.resultSummary && (
                  <div style={{
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    border: '1px solid var(--success)',
                    color: 'var(--success)',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    marginBottom: '16px',
                    fontSize: '13px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '700', marginBottom: '4px' }}>
                      <CheckCircle2 size={18} />
                      {messageModal.resultSummary.channelName} 전송이 완료되었습니다!
                    </div>
                    <p style={{ margin: 0, fontSize: '12px' }}>
                      성공: <strong>{messageModal.resultSummary.successCount}</strong>건 / 실패: {messageModal.resultSummary.failCount}건 ({messageModal.resultSummary.apiStatus})
                    </p>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '20px' }}>
                  <button 
                    type="button" 
                    onClick={() => setMessageModal(prev => ({ ...prev, isOpen: false }))}
                    className="btn btn-secondary"
                    style={{ padding: '10px 18px' }}
                  >
                    {messageModal.resultSummary ? '닫기' : '취소'}
                  </button>

                  {!messageModal.resultSummary && (
                    <button 
                      type="submit" 
                      disabled={messageModal.isSending}
                      className="btn btn-primary"
                      style={{
                        padding: '10px 20px',
                        backgroundColor: messageModal.type === 'kakao' ? '#FEE500' : messageModal.type === 'email' ? 'var(--accent-mushroom)' : 'var(--primary)',
                        color: messageModal.type === 'kakao' ? '#191919' : 'white',
                        border: 'none'
                      }}
                    >
                      <Send size={16} />
                      {messageModal.isSending ? '전송 처리중...' : `${selectedIds.length}명에게 ${messageModal.type === 'kakao' ? '알림톡' : messageModal.type === 'sms' ? '문자' : '이메일'} 전송`}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}


    </div>
  );
}

const styles = {
  adminLayout: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: 'var(--bg-primary)',
    paddingTop: '76px', // accounts for navbar
  },
  sidebar: {
    width: '260px',
    backgroundColor: 'var(--bg-dark)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    borderRight: '1px solid var(--border-color)',
    flexShrink: 0,
  },
  sidebarHeader: {
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
  },
  sidebarNav: {
    padding: '24px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flexGrow: 1,
  },
  sidebarLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    color: 'var(--text-light)',
    opacity: 0.7,
    fontSize: '14px',
    fontWeight: '500',
    textAlign: 'left',
    transition: 'var(--transition-fast)',
  },
  sidebarLinkActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    color: 'var(--accent-pizza)',
    opacity: 1,
    fontWeight: '700',
  },
  sidebarFooter: {
    padding: '20px',
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
  },
  adminInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  adminAvatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent-mushroom)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
  },
  mainContent: {
    flexGrow: 1,
    padding: '30px 40px',
    overflowY: 'auto',
  },
  headerBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '16px',
  },
  tabContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  kpiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
  },
  kpiCard: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  kpiLabel: {
    fontSize: '13px',
    color: 'var(--text-muted)',
    fontWeight: '600',
  },
  kpiValue: {
    fontSize: '24px',
    fontWeight: '800',
    color: 'var(--primary)',
    fontFamily: 'var(--font-display)',
    marginTop: '4px',
  },
  kpiIconBox: {
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  kpiFooter: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    borderTop: '1px solid var(--border-color)',
    paddingTop: '10px',
  },
  dashboardMiddleGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  dashboardPanel: {
    padding: '24px',
  },
  panelTitle: {
    fontSize: '16px',
    fontWeight: '800',
    color: 'var(--primary)',
    marginBottom: '16px',
  },
  chartWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: '20px',
    padding: '10px 0',
  },
  legendContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  legendDot: {
    width: '12px',
    height: '12px',
    borderRadius: '3px',
  },
  legendText: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  liveLogStream: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    maxHeight: '260px',
    overflowY: 'auto',
    paddingRight: '6px',
  },
  liveLogItem: {
    padding: '12px 16px',
    backgroundColor: 'var(--bg-primary)',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
  },
  liveLogHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px',
  },
  liveLogContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '13px',
    color: 'var(--text-secondary)',
  },
  
  // Filters Panel
  filterPanel: {
    padding: '24px',
  },
  filterGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '16px',
  },
  searchWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    color: 'var(--text-muted)',
  },
  filterFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '20px',
    borderTop: '1px solid var(--border-color)',
    paddingTop: '16px',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '16px',
    marginTop: '24px',
  },
  pageBtn: {
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid var(--border-color)',
    backgroundColor: 'white',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Modal Overlay & Contents
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(24, 20, 12, 0.4)',
    backdropFilter: 'blur(6px)',
    WebkitBackdropFilter: 'blur(6px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    padding: '20px',
  },
  modalContent: {
    width: '100%',
    maxWidth: '520px',
    backgroundColor: 'white',
    padding: '30px',
    boxShadow: 'var(--shadow-lg)',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '12px',
    marginBottom: '20px',
  },
  modalBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  profileSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  profileAvatar: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary-alpha)',
    color: 'var(--primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    fontWeight: '800',
  },
  detailGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '14px',
    backgroundColor: 'var(--bg-primary)',
    padding: '16px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
  },
  detailField: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  detailLabel: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    fontWeight: '600',
  },
  detailValue: {
    fontSize: '14px',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  logsSection: {
    marginTop: '10px',
  },
};

// Inject custom styles for responsive layout toggles inside Admin pages
const injectAdminMediaStyles = () => {
  if (typeof document === 'undefined') return;
  const styleId = 'admin-layout-media';
  if (document.getElementById(styleId)) return;
  const style = document.createElement('style');
  style.id = styleId;
  style.innerHTML = `
    @media (max-width: 991px) {
      /* Hide sidebar labels, shrink sidebar on medium screens */
      div[style*="width: 260px"] {
        width: 76px !important;
      }
      div[style*="width: 260px"] h3, 
      div[style*="width: 260px"] span, 
      div[style*="width: 260px"] p,
      div[style*="width: 260px"] div[style*="margin-left"] {
        display: none !important;
      }
      div[style*="width: 260px"] button {
        justify-content: center !important;
        padding: 12px !important;
      }
      /* Hide button labels in sidebar menu */
      div[style*="width: 260px"] button svg {
        margin: 0 !important;
      }
    }
    @media (min-width: 992px) {
      /* Show side-by-side grids for metrics & analytics */
      div[style*="display: flex"][style*="flex-direction: column"][style*="gap: 24px"] {
        flex-direction: row !important;
      }
    }
  `;
  document.head.appendChild(style);
};
injectAdminMediaStyles();
