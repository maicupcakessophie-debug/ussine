import React, { useState, useEffect, useMemo, useCallback, memo } from 'react';
import { Calendar, Users, Clock, Phone, MapPin, ChevronRight, Heart, MessageCircle, Star, Sparkles, Send, Video } from 'lucide-react';


import shabuHero from '../assets/shabushabu_hero.jpg';
import mushroomBeefShabu from '../assets/mushroom_beef_shabu.jpg';
import vegetableBeefShabu from '../assets/vegetable_beef_shabu.jpg';
import pizzaGorgonzola from '../assets/pizza_gorgonzola.jpg';
import beefPlate from '../assets/beef_plate.jpg';
import mushroomPlate from '../assets/mushroom_plate.jpg';
import aboutMushroomShabu from '../assets/about_mushroom_shabu.jpg';
import baseballViewReel from '../assets/baseball_view_reel.jpg';

// Static Data Constants (Extracted outside to avoid re-allocation on re-renders)
const MENU_ITEMS = [
  {
    id: 'eongttung',
    name: '엉뚱샤브',
    price: '20,000원',
    category: 'shabu',
    desc: '모둠 버섯 샤브샤브에 달콤하고 고소한 고르곤졸라 피자가 포함되어 아이들과 함께 즐기기 좋은 시그니처 메뉴입니다.',
    tags: ['대표메뉴', '피자세트', '소고기 포함'],
    img: shabuHero,
    badge: '인기 최고'
  },
  {
    id: 'mushroom',
    name: '버섯소고기샤브',
    price: '18,000원',
    category: 'shabu',
    desc: '자연의 향을 가득 담은 다채로운 버섯(노루궁뎅이, 느타리, 팽이 등)과 신선한 채소, 소고기 등심이 어우러진 웰빙 샤브샤브.',
    tags: ['건강식', '버섯듬뿍', '웰빙'],
    img: mushroomBeefShabu,
  },
  {
    id: 'vegetable',
    name: '야채소고기샤브',
    price: '14,000원',
    category: 'shabu',
    desc: '매일 아침 공수하는 신선한 친환경 야채와 깔끔한 육수, 야들야들한 등심 소고기로 차려지는 깊고 담백한 정통 샤브샤브.',
    tags: ['기본메뉴', '신선야채', '가성비'],
    img: vegetableBeefShabu,
  },
  {
    id: 'gorgonzola',
    name: '고르곤졸라피자',
    price: '12,000원',
    category: 'sides',
    desc: '고소한 고르곤졸라치즈와 모짜렐라 치즈를 아낌없이 넣고 바삭하게 구워진 피자에 꿀을 찍어 먹는 엉뚱한 별미',
    tags: ['단품가능', '포장가능'],
    img: pizzaGorgonzola,
    badge: '세트 강추'
  },
  {
    id: 'beef',
    name: '특수부위 부채살 추가 (240g)',
    price: '13,000원',
    category: 'sides',
    desc: '샤브샤브의 풍미를 더해줄 엄선된 특수부위 부채살 추가.',
    tags: ['고기추가', '부채살', '특수부위'],
    img: beefPlate,
  },
  {
    id: 'extra-mush',
    name: '버섯 한접시 추가',
    price: '12,000원',
    category: 'sides',
    desc: '노루궁뎅이, 동충하초, 황금팽이 등 신선하고 다양한 버섯과 야채가 들어있는 버섯 한접시 추가',
    tags: ['버섯추가'],
    img: mushroomPlate,
  }
];

const INSTAGRAM_POSTS = [
  { id: 1, img: baseballViewReel, likes: 1559, comments: 84, isReel: true, linkUrl: 'https://www.instagram.com/ussine.kitchen/reel/DcXKGfrTsp4/', desc: '대전한화생명볼파크 내려다보고 싶으시면, 보문산 큰나무 전망대로! 저녁에 봐도 너무 예뻐요 🦅 ❤️', tag: '#유씨네부엌 #보문산맛집' },
  { id: 2, img: pizzaGorgonzola, likes: 342, comments: 48, isReel: false, linkUrl: 'https://www.instagram.com/ussine.kitchen/', desc: '갓 구워 노릇노릇 고소한 고르곤졸라 피자에 꿀 한 입! 보문산 나들이 후 꿀조합 피자 어떠세요? 🍕🍯', tag: '#유씨네부엌 #고르곤졸라피자 #보문산맛집' },
  { id: 3, img: mushroomBeefShabu, likes: 289, comments: 34, isReel: false, linkUrl: 'https://www.instagram.com/ussine.kitchen/', desc: '노루궁뎅이버섯과 동충하초가 가득! 진하게 우려낸 버섯 소고기 샤브샤브로 건강한 한 끼 채우세요 🍄🍲', tag: '#버섯소고기샤브 #대전샤브샤브' },
  { id: 4, img: shabuHero, likes: 412, comments: 62, isReel: false, linkUrl: 'https://www.instagram.com/ussine.kitchen/', desc: '샤브샤브와 피자를 동시에! 온 가족이 함께 즐기기 좋은 유씨네부엌 시그니처 엉뚱샤브 세트 💚', tag: '#엉뚱샤브 #대전가족외식 #보문산등산' },
  { id: 5, img: vegetableBeefShabu, likes: 256, comments: 29, isReel: false, linkUrl: 'https://www.instagram.com/ussine.kitchen/', desc: '매일 아침 공수하는 신선한 친환경 야채와 야들야들 등심 소고기! 담백하고 시원한 국물이 최고입니다 🥬🥩', tag: '#야채소고기샤브 #대전중구맛집' },
  { id: 6, img: beefPlate, likes: 310, comments: 41, isReel: false, linkUrl: 'https://www.instagram.com/ussine.kitchen/', desc: '마블링이 촘촘한 특수부위 부채살 수북하게 탑 쌓아 드립니다! 고기 좋아하시는 분들 모이세요 😉🥩', tag: '#부채살추가 #샤브샤브고기' }
];



const REVIEWS = [
  { name: '김*현', rating: 5, date: '2026.07.10', content: '부모님 모시고 갔는데 버섯 종류도 다양하고 야채가 정말 신선해요! 피자랑 샤브샤브 조합이 좀 엉뚱하다고 생각했는데 진짜 맛있게 먹었습니다. 사장님도 넘 유쾌하고 친절해요.', source: '네이버 예약 방문자' },
  { name: '이*진', rating: 5, date: '2026.07.05', content: '보문산 등산하고 내려오는 길에 항상 들르는 참새방앗간이에요. 엉뚱샤브 시키면 피자랑 샤브 둘다 먹을 수 있어서 행복합니다. 야채 다 먹고 칼국수랑 죽까지 먹고나면 배 터져요!', source: '네이버 스마트플레이스' },
  { name: 'Park*', rating: 4.8, date: '2026.06.28', content: '매장도 깔끔하고 주차장이 잘 되어 있어서 편합니다. 버섯샤브 국물이 엄청 깊고 자극적이지 않아서 아이들 건강식으로도 너무 좋네요. 다음에는 주말 점심 일찍 가야겠어요.', source: '네이버 영수증 리뷰' }
];

function Home({ _onOpenAuth, onNavigate }) {
  const [activeMenuTab, setActiveMenuTab] = useState('all');
  
  // Instagram posts state (synced with localStorage & admin page updates)
  const [instaPosts, setInstaPosts] = useState(() => {
    const saved = localStorage.getItem('ussine_insta_posts');
    return saved ? JSON.parse(saved) : INSTAGRAM_POSTS;
  });

  useEffect(() => {
    const handleUpdate = () => {
      const saved = localStorage.getItem('ussine_insta_posts');
      if (saved) setInstaPosts(JSON.parse(saved));
    };
    window.addEventListener('insta_posts_updated', handleUpdate);
    return () => window.removeEventListener('insta_posts_updated', handleUpdate);
  }, []);

  // Reservation form state
  const [reserveName, setReserveName] = useState('');

  const [reservePhone, setReservePhone] = useState('');
  const [reserveDate, setReserveDate] = useState('');
  const [reserveTime, setReserveTime] = useState('12:00');
  const [reserveGuests, setReserveGuests] = useState('2');
  const [reserveMenu, setReserveMenu] = useState('엉뚱샤브');
  const [isReserved, setIsReserved] = useState(false);

  const handleReservation = useCallback((e) => {
    e.preventDefault();
    setIsReserved(true);
    setTimeout(() => {
      setIsReserved(false);
      setReserveName('');
      setReservePhone('');
      setReserveDate('');
    }, 4000);
  }, []);

  const filteredMenuItems = useMemo(() => {
    return activeMenuTab === 'all' 
      ? MENU_ITEMS 
      : MENU_ITEMS.filter(item => item.category === activeMenuTab);
  }, [activeMenuTab]);


  return (
    <div style={styles.page}>
      
      {/* 1. HERO SECTION */}
      <section id="hero" style={styles.heroSection}>
        <div style={styles.heroOverlay}></div>
        <div style={styles.heroContainer} className="container">
          <div style={styles.heroContent} className="anim-slide-up">
            <div style={styles.tagline}>
              <Sparkles size={16} color="var(--accent-pizza)" />
              <span style={styles.taglineText}>보문산 입구의 건강한 자연주의 식당</span>
            </div>
            <h1 style={styles.heroTitle}>
              자연을 담은 샤브샤브와<br />
              <span style={{ color: 'var(--accent-pizza)' }}>고르곤졸라 피자</span>의 조화
            </h1>
            <p style={styles.heroDesc}>
              매일 아침 준비하는 신선한 야채와 다양한 버섯,<br />
              갓 구운 고소한 고르곤졸라피자까지.<br />
              대전 보문산의 풍광을 즐기며 건강과 맛을 느껴보세요.
            </p>
            <div style={styles.heroButtons}>
              <a href="#contact" className="btn btn-pizza" style={{ padding: '14px 28px' }}>
                실시간 예약하기
                <ChevronRight size={18} />
              </a>
              <a href="#menu" className="btn btn-secondary" style={{ color: 'white', borderColor: 'white', padding: '14px 28px' }}>
                메뉴 보러가기
              </a>
            </div>
          </div>
          <div style={styles.heroImageWrapper} className="anim-fade">
            <div style={styles.heroImageBgCard}></div>
            <img src={shabuHero} alt="Ussine Shabu Shabu" style={styles.heroImage} />
            <div style={styles.floatingBadge} className="glass">
              <span style={{ fontSize: '24px' }}>🍄</span>
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--primary)', lineHeight: '1.3' }}>다양한 버섯과 신선한 야채,<br />특수부위 부채살</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION */}
      <section id="about" style={styles.aboutSection}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <span style={styles.sectionSubtitle}>ABOUT USSINE KITCHEN</span>
            <h2 style={styles.sectionTitle}>보문산 유씨네부엌 이야기</h2>
            <div style={styles.sectionUnderline}></div>
          </div>

          <div style={styles.aboutGrid}>
            <div style={styles.aboutTextContent}>
              <h3 style={styles.aboutHeading}>보문산 자연이 주는 편안함 속에서 즐기는 한 끼</h3>
              <p style={styles.aboutParagraph}>
                대전 보문산 입구에 위치한 <strong>유씨네부엌</strong>은 등산로를 지나는 등산객들과 멀리서 
                찾아오시는 손님들 모두에게 아늑한 고향의 주방 같은 공간이 되고자 합니다. 
                화려한 고급 인테리어보다는, 소박하고 정겨운 감성과 맛있는 냄새가 물씬 풍기는 따뜻한 식탁을 지향합니다.
              </p>
              <p style={styles.aboutParagraph}>
                저희의 자랑인 <strong>‘엉뚱샤브’</strong>는 버섯 가득한 뜨끈한 국물의 샤브샤브를 먹으면서, 
                달콤하게 꿀을 찍어 먹는 고르곤졸라 피자를 함께 즐길 수 있는 엉뚱하지만 완벽한 조합을 자랑합니다. 
                유쾌한 센스와 친절한 정성으로, 손님이 나갈 때 미소 지을 수 있는 정성스러운 한 상을 대접하겠습니다.
              </p>
              <div style={styles.aboutFeatures}>
                <div style={styles.featureItem}>
                  <div style={styles.featureIconBox}>🌳</div>
                  <div>
                    <h4 style={styles.featureItemTitle}>보문산 입구 숲속 감성</h4>
                    <p style={styles.featureItemDesc}>대전 아쿠아리움 바로 인근, 등산 후 즐기는 건강식</p>
                  </div>
                </div>
                <div style={styles.featureItem}>
                  <div style={styles.featureIconBox}>🍕</div>
                  <div>
                    <h4 style={styles.featureItemTitle}>피자와 샤브의 꿀조합</h4>
                    <p style={styles.featureItemDesc}>어른부터 아이까지 모두 대만족하는 엉뚱샤브</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div style={styles.aboutImageContainer}>
              <img src={aboutMushroomShabu} alt="버섯소고기샤브" style={styles.aboutImage} />
              <div style={styles.aboutImageOverlayCard} className="glass">
                <h4 style={{ color: 'var(--accent-mushroom)', fontWeight: '700', marginBottom: '4px' }}>버섯소고기샤브</h4>
                <p style={{ fontSize: '13px', lineHeight: '1.4' }}>다양한 버섯과 신선한 야채 + 특수부위 부채살 + 칼국수와 물만두 + 영양죽</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MENU SECTION */}
      <section id="menu" style={styles.menuSection}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <span style={styles.sectionSubtitle}>OUR FRESH MENU</span>
            <h2 style={styles.sectionTitle}>정성을 다해 올리는 차림표</h2>
            <div style={styles.sectionUnderline}></div>
          </div>

          {/* Menu Tabs */}
          <div style={styles.tabContainer}>
            <button 
              onClick={() => setActiveMenuTab('all')} 
              style={{
                ...styles.tabBtn,
                ...(activeMenuTab === 'all' ? styles.tabBtnActive : {})
              }}
            >
              전체 메뉴
            </button>
            <button 
              onClick={() => setActiveMenuTab('shabu')} 
              style={{
                ...styles.tabBtn,
                ...(activeMenuTab === 'shabu' ? styles.tabBtnActive : {})
              }}
            >
              건강 샤브샤브
            </button>
            <button 
              onClick={() => setActiveMenuTab('sides')} 
              style={{
                ...styles.tabBtn,
                ...(activeMenuTab === 'sides' ? styles.tabBtnActive : {})
              }}
            >
              추가 / 사이드
            </button>
          </div>

          {/* Menu Grid */}
          <div style={styles.menuGrid}>
            {filteredMenuItems.map(item => (
              <div key={item.id} className="card" style={styles.menuCard}>
                <div style={styles.menuCardImgWrapper}>
                  <img src={item.img} alt={item.name} style={styles.menuCardImg} />
                  {item.badge && <span style={styles.menuCardBadge}>{item.badge}</span>}
                </div>
                <div style={styles.menuCardContent}>
                  <div style={styles.menuCardHeader}>
                    <h3 style={styles.menuCardTitle}>{item.name}</h3>
                    <span style={styles.menuCardPrice}>{item.price}</span>
                  </div>
                  <p style={styles.menuCardDesc}>{item.desc}</p>
                  <div style={styles.menuCardTags}>
                    {item.tags.map((tag, idx) => (
                      <span key={idx} style={styles.menuTag}>#{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INSTAGRAM REAL FEED SECTION */}
      <section id="reviews" style={styles.instaSection}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <span style={styles.sectionSubtitle}>REAL INSTAGRAM FEED</span>
            <h2 style={styles.sectionTitle}>인스타그램 소통 공간</h2>
            <div style={styles.sectionUnderline}></div>
            <p style={{ marginTop: '12px' }}>
              보문산 유씨네부엌 공식 인스타그램(<a href="https://www.instagram.com/ussine.kitchen/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: '700', textDecoration: 'underline' }}>@ussine.kitchen</a>)의 최신 소식과 신선한 일상을 공유합니다.
            </p>
          </div>

          {/* Real Instagram Profile Banner */}
          <div style={{
            maxWidth: '680px',
            margin: '0 auto 36px',
            padding: '24px 28px',
            borderRadius: 'var(--border-radius-lg)',
            backgroundColor: 'var(--bg-card)',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            flexWrap: 'wrap'
          }} className="card anim-fade">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {/* Instagram Gradient Ring Profile Avatar */}
              <div style={{
                padding: '3px',
                background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                borderRadius: '50%',
                display: 'inline-block'
              }}>
                <img 
                  src="/logo.jpg" 
                  alt="유씨네부엌" 
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid white',
                    display: 'block'
                  }} 
                />
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-primary)' }}>
                    @ussine.kitchen
                  </h3>
                  <span style={{ fontSize: '13px', color: '#3897f0' }}>✓</span>
                </div>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  보문산 유씨네부엌샤브샤브🍲
                </p>
                <div style={{ display: 'flex', gap: '16px', marginTop: '6px', fontSize: '13px', color: 'var(--text-muted)' }}>
                  <span>게시물 <strong>80</strong></span>
                  <span>팔로워 <strong>112</strong></span>
                  <span>팔로우 <strong>12</strong></span>
                </div>
              </div>
            </div>

            <a 
              href="https://www.instagram.com/ussine.kitchen/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn"
              style={{
                background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '14px',
                padding: '10px 20px',
                borderRadius: '20px',
                boxShadow: '0 4px 12px rgba(220, 39, 67, 0.25)',
                textDecoration: 'none'
              }}
            >
              + 인스타그램 팔로우하기 ↗
            </a>
          </div>

          {/* Instagram Posts Grid */}
          <div style={styles.instaGrid}>
            {instaPosts.map(post => (

              <a 
                key={post.id} 
                href={post.linkUrl || "https://www.instagram.com/ussine.kitchen/"} 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ ...styles.instaCard, textDecoration: 'none', color: 'inherit' }} 
                className="card"
              >

                <div style={styles.instaImgPlaceholder}>
                  <div style={{
                    ...styles.instaImgBackground,
                    backgroundImage: `url(${post.img})`
                  }}>
                    {post.isReel && (
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        backgroundColor: 'rgba(0, 0, 0, 0.65)',
                        backdropFilter: 'blur(4px)',
                        color: 'white',
                        padding: '4px 10px',
                        borderRadius: '20px',
                        fontSize: '11px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        zIndex: 2
                      }}>
                        <Video size={13} color="#FF6B6B" /> REEL
                      </div>
                    )}
                    <div style={styles.instaHoverOverlay}>
                      <span style={styles.instaStat}><Heart size={16} fill="white" /> {post.likes}</span>
                      <span style={styles.instaStat}><MessageCircle size={16} fill="white" /> {post.comments}</span>
                    </div>
                  </div>
                </div>

                <div style={styles.instaTextContent}>
                  <p style={styles.instaDesc}>{post.desc}</p>
                  <span style={styles.instaTag}>{post.tag}</span>
                </div>
              </a>
            ))}
          </div>

          {/* Direct Link Footer Banner */}
          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <a 
              href="https://www.instagram.com/ussine.kitchen/" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                fontSize: '14.5px',
                fontWeight: '600',
                color: 'var(--primary)',
                backgroundColor: 'var(--primary-alpha)',
                borderRadius: '30px',
                border: '1px solid hsla(140, 32%, 18%, 0.15)',
                textDecoration: 'none',
                transition: 'var(--transition-fast)'
              }}
            >
              <span>📷 @ussine.kitchen 공식 인스타그램에서 더 많은 실시간 사진 보기</span>
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* 5. REVIEWS SECTION */}
      <section style={styles.reviewSection}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <span style={styles.sectionSubtitle}>NAVER REVIEWS</span>
            <h2 style={styles.sectionTitle}>고객님들의 소중한 목소리</h2>
            <div style={styles.sectionUnderline}></div>
            <p style={{ marginTop: '12px' }}>
              네이버 스마트플레이스(<a href="https://naver.me/5eUPBYxS" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: '700', textDecoration: 'underline' }}>방문자 평점 확인</a>)에 남겨주신 실방문객 후기입니다.
            </p>
          </div>

          <div style={styles.reviewGrid}>
            {REVIEWS.map((rev, idx) => (
              <div key={idx} style={styles.reviewCard} className="card">
                <div style={styles.reviewCardHeader}>
                  <div>
                    <h4 style={{ fontWeight: '700', fontSize: '15px' }}>{rev.name}</h4>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{rev.date}</span>
                  </div>
                  <span style={styles.reviewSource}>{rev.source}</span>
                </div>
                <div style={styles.starWrapper}>
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={15} 
                      fill={i < Math.floor(rev.rating) ? 'var(--accent-pizza)' : 'none'} 
                      color={i < Math.floor(rev.rating) ? 'var(--accent-pizza)' : '#ccc'} 
                    />
                  ))}
                  <span style={{ fontSize: '13px', fontWeight: '700', marginLeft: '4px' }}>{rev.rating}</span>
                </div>
                <p style={styles.reviewContent}>"{rev.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 6. CONTACT & RESERVATION SECTION */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Information & Map */}
            <div className="contact-info-container">
              <div>
                <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--accent-mushroom)', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>RESERVATION & LOCATION</span>
                <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--primary)' }}>오시는 길 & 매장 정보</h2>
              </div>
              
              <div className="info-items-horizontal">
                <div className="info-item-col">
                  <MapPin size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <div>
                    <h4 style={styles.infoItemLabel}>주소</h4>
                    <p style={styles.infoItemText}>대전광역시 중구 보문산공원로497번길 109 (대사동)</p>
                    <div style={styles.mapLinkButtons}>
                      <a href="https://map.naver.com/v5/search/%EC%9C%A0%EC%94%A8%EB%84%A4%EB%B6%80%EC%97%8C" target="_blank" rel="noopener noreferrer" style={styles.mapBtn}>네이버 지도</a>
                      <a href="https://map.kakao.com/?q=%EC%9C%A0%EC%94%A8%EB%84%A4%EB%B6%80%EC%97%8C" target="_blank" rel="noopener noreferrer" style={styles.mapBtn}>카카오맵</a>
                    </div>
                  </div>
                </div>

                <div className="info-item-col">
                  <Phone size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <div>
                    <h4 style={styles.infoItemLabel}>예약 및 문의 전화</h4>
                    <p style={styles.infoItemText}>042-255-0810</p>
                  </div>
                </div>

                <div className="info-item-col">
                  <Clock size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <div>
                    <h4 style={styles.infoItemLabel}>영업 시간</h4>
                    <p style={styles.infoItemText}>매일 11:00 ~ 21:00 (마지막 주문 20:00)</p>
                    <p style={{ fontSize: '12px', color: 'var(--accent-mushroom)', marginTop: '4px', fontWeight: '600' }}>
                      * 평일 브레이크 타임: 14:30 ~ 17:00
                    </p>
                    <p style={{ fontSize: '12px', color: 'var(--success)', fontWeight: '600' }}>
                      * 주말 및 공휴일: 브레이크 타임 없음
                    </p>
                  </div>
                </div>
              </div>

              {/* Styled Mock Map Container */}
              <div style={styles.mockMapContainer}>
                <div style={styles.mockMapOverlay} className="glass">
                  <h4 style={{ color: 'var(--primary)', fontWeight: '700', marginBottom: '4px' }}>보문산 유씨네부엌</h4>
                  <p style={{ fontSize: '12px', textAlign: 'center' }}>보문산 등산로 초입 (대전아쿠아리움 도보 3분)</p>
                  <a href="https://naver.me/5eUPBYxS" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '13px', marginTop: '10px' }}>
                    실제 로드맵 길찾기
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Reservation Form */}
            <div style={styles.reserveContainer} className="card">
              <h3 style={styles.reserveTitle}>실시간 예약 신청</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                원하시는 날짜와 메뉴를 선택하여 간편하게 예약해 주세요.
              </p>

              {isReserved ? (
                <div style={styles.reserveSuccess} className="anim-fade">
                  <div style={styles.successIconBox}>✓</div>
                  <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px', color: 'var(--primary)' }}>예약 신청 접수 완료</h4>
                  <p style={{ fontSize: '14px', textAlign: 'center', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                    <strong>{reserveName}</strong>님, <strong>{reserveDate} {reserveTime}</strong> ({reserveGuests}명, {reserveMenu}) 예약이 성공적으로 접수되었습니다.<br />
                    매장 승인 확인 후 고객님의 휴대폰으로 문자 메시지를 발송해 드립니다.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReservation}>
                  <div className="form-group">
                    <label className="form-label">예약자명</label>
                    <input 
                      type="text" 
                      required 
                      className="form-input" 
                      placeholder="성함을 입력해주세요"
                      value={reserveName}
                      onChange={(e) => setReserveName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">연락처</label>
                    <input 
                      type="tel" 
                      required 
                      className="form-input" 
                      placeholder="010-1234-5678"
                      value={reservePhone}
                      onChange={(e) => setReservePhone(e.target.value)}
                    />
                  </div>

                  <div style={styles.formRow}>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label className="form-label"><Calendar size={14} style={{ marginRight: '4px' }} /> 예약 날짜</label>
                      <input 
                        type="date" 
                        required 
                        className="form-input"
                        value={reserveDate}
                        onChange={(e) => setReserveDate(e.target.value)}
                      />
                    </div>

                    <div className="form-group" style={{ flex: 1 }}>
                      <label className="form-label"><Clock size={14} style={{ marginRight: '4px' }} /> 예약 시간</label>
                      <select 
                        className="form-select"
                        value={reserveTime}
                        onChange={(e) => setReserveTime(e.target.value)}
                      >
                        <option value="11:30">11:30</option>
                        <option value="12:00">12:00 (점심)</option>
                        <option value="13:00">13:00</option>
                        <option value="14:00">14:00</option>
                        <option value="17:00">17:00 (저녁)</option>
                        <option value="18:00">18:00</option>
                        <option value="19:00">19:00</option>
                        <option value="20:00">20:00</option>
                      </select>
                    </div>
                  </div>

                  <div style={styles.formRow}>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label className="form-label"><Users size={14} style={{ marginRight: '4px' }} /> 방문 인원</label>
                      <select 
                        className="form-select"
                        value={reserveGuests}
                        onChange={(e) => setReserveGuests(e.target.value)}
                      >
                        <option value="2">2명</option>
                        <option value="3">3명</option>
                        <option value="4">4명 (추천)</option>
                        <option value="5">5명</option>
                        <option value="6">6명 (단체)</option>
                        <option value="8">8명 이상 (전화 문의)</option>
                      </select>
                    </div>

                    <div className="form-group" style={{ flex: 1 }}>
                      <label className="form-label">주문 메뉴</label>
                      <select 
                        className="form-select"
                        value={reserveMenu}
                        onChange={(e) => setReserveMenu(e.target.value)}
                      >
                        <option value="엉뚱샤브">엉뚱샤브 (피자세트)</option>
                        <option value="버섯소고기샤브">버섯소고기샤브 (단품)</option>
                        <option value="야채소고기샤브">야채소고기샤브 (단품)</option>
                        <option value="결정안함">현장 주문</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px', marginTop: '12px' }}>
                    <Send size={16} />
                    예약 신청 접수하기
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div className="container" style={styles.footerContainer}>
          <div style={styles.footerMain}>
            <h3 style={{ color: 'white', fontWeight: '800', marginBottom: '12px' }}>유씨네부엌</h3>
            <p style={{ color: 'var(--text-light)', opacity: 0.7, fontSize: '14px', maxWidth: '300px' }}>
              대전 보문산 입구의 신선한 버섯 샤브샤브와 피자의 맛있는 만남
            </p>
          </div>
          <div style={styles.footerDetails}>
            <p>상호명: 유씨네부엌 | 대표자: 유소정</p>
            <p>주소: 대전광역시 중구 보문산공원로497번길 109 | 전화번호: 042-255-0810</p>
            <p>
              사업자등록번호: 305-12-34567 | © 2026 Ussine Kitchen. All Rights Reserved.
              {onNavigate && (
                <button 
                  onClick={() => onNavigate('/admin')} 
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255, 255, 255, 0.4)',
                    cursor: 'pointer',
                    fontSize: '12px',
                    marginLeft: '12px',
                    textDecoration: 'underline'
                  }}
                >
                  관리자 페이지
                </button>
              )}
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}

const styles = {
  page: {
    paddingTop: '76px', // navbar spacing
    backgroundColor: 'var(--bg-primary)',
  },
  
  // Hero Section
  heroSection: {
    position: 'relative',
    background: 'linear-gradient(135deg, hsl(140, 30%, 8%) 0%, hsl(140, 25%, 15%) 100%)',
    padding: '80px 0 100px 0',
    color: 'white',
    overflow: 'hidden',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: 'radial-gradient(circle at 80% 20%, hsla(42, 85%, 52%, 0.1) 0%, transparent 60%)',
    pointerEvents: 'none',
  },
  heroContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    zIndex: 2,
  },
  heroContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '20px',
  },
  tagline: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    padding: '8px 16px',
    borderRadius: '30px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  taglineText: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-light)',
    letterSpacing: '0.5px',
  },
  heroTitle: {
    fontSize: '36px',
    fontWeight: '900',
    lineHeight: '1.25',
    color: 'white',
    fontFamily: 'var(--font-display)',
  },
  heroDesc: {
    fontSize: '16px',
    lineHeight: '1.7',
    color: 'rgba(255, 255, 255, 0.75)',
    maxWidth: '520px',
  },
  heroButtons: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    marginTop: '10px',
  },
  heroImageWrapper: {
    flex: 1,
    position: 'relative',
    width: '100%',
    maxWidth: '460px',
    height: '340px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImageBgCard: {
    position: 'absolute',
    width: '95%',
    height: '95%',
    border: '2px solid rgba(255, 255, 255, 0.15)',
    borderRadius: 'var(--border-radius-lg)',
    transform: 'rotate(-3deg)',
    zIndex: 1,
  },
  heroImage: {
    width: '95%',
    height: '95%',
    objectFit: 'cover',
    borderRadius: 'var(--border-radius-lg)',
    boxShadow: 'var(--shadow-lg)',
    zIndex: 2,
    border: '4px solid rgba(255, 255, 255, 0.1)',
  },
  floatingBadge: {
    position: 'absolute',
    bottom: '20px',
    left: '-10px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 18px',
    borderRadius: 'var(--border-radius-md)',
    boxShadow: 'var(--shadow-lg)',
    zIndex: 3,
    border: '1px solid rgba(255,255,255,0.6)',
  },

  // About Section
  aboutSection: {
    padding: '100px 0',
    backgroundColor: 'var(--bg-primary)',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '60px',
  },
  sectionSubtitle: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '700',
    color: 'var(--accent-mushroom)',
    letterSpacing: '2px',
    marginBottom: '8px',
  },
  sectionTitle: {
    fontSize: '28px',
    fontWeight: '800',
    color: 'var(--primary)',
  },
  sectionUnderline: {
    width: '40px',
    height: '3px',
    backgroundColor: 'var(--accent-mushroom)',
    margin: '12px auto 0 auto',
    borderRadius: '2px',
  },
  aboutGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '48px',
  },
  aboutTextContent: {
    flex: 1.2,
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  aboutHeading: {
    fontSize: '22px',
    fontWeight: '700',
    color: 'var(--primary)',
    lineHeight: '1.4',
  },
  aboutParagraph: {
    fontSize: '15px',
    lineHeight: '1.75',
    color: 'var(--text-secondary)',
  },
  aboutFeatures: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '20px',
    marginTop: '10px',
  },
  featureItem: {
    display: 'flex',
    gap: '16px',
    alignItems: 'start',
  },
  featureIconBox: {
    fontSize: '24px',
    width: '48px',
    height: '48px',
    backgroundColor: 'var(--bg-secondary)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  featureItemTitle: {
    fontSize: '15px',
    fontWeight: '700',
    color: 'var(--primary)',
    marginBottom: '4px',
  },
  featureItemDesc: {
    fontSize: '13px',
    color: 'var(--text-muted)',
  },
  aboutImageContainer: {
    flex: 1,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: '500px',
    margin: '0 auto',
  },
  aboutImage: {
    width: '100%',
    height: '280px',
    objectFit: 'cover',
    borderRadius: 'var(--border-radius-lg)',
    boxShadow: 'var(--shadow-md)',
  },
  aboutImageOverlayCard: {
    position: 'absolute',
    bottom: '-20px',
    right: '10px',
    left: '10px',
    padding: '16px',
    borderRadius: 'var(--border-radius-md)',
    boxShadow: 'var(--shadow-lg)',
    border: '1px solid rgba(255,255,255,0.7)',
  },

  // Menu Section
  menuSection: {
    padding: '100px 0',
    backgroundColor: 'var(--bg-secondary)',
  },
  tabContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '40px',
    flexWrap: 'wrap',
  },
  tabBtn: {
    padding: '10px 20px',
    fontSize: '15px',
    fontWeight: '600',
    borderRadius: '30px',
    color: 'var(--text-secondary)',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow-sm)',
    transition: 'var(--transition-fast)',
  },
  tabBtnActive: {
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderColor: 'var(--primary)',
  },
  menuGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '30px',
  },
  menuCard: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  menuCardImgWrapper: {
    position: 'relative',
    height: '200px',
    overflow: 'hidden',
  },
  menuCardImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
  },
  menuCardBadge: {
    position: 'absolute',
    top: '12px',
    left: '12px',
    backgroundColor: 'var(--accent-pizza)',
    color: 'var(--primary)',
    padding: '4px 10px',
    borderRadius: '30px',
    fontSize: '12px',
    fontWeight: '700',
  },
  menuCardContent: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    flexGrow: 1,
  },
  menuCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  menuCardTitle: {
    fontSize: '18px',
    fontWeight: '800',
    color: 'var(--primary)',
  },
  menuCardPrice: {
    fontSize: '18px',
    fontWeight: '700',
    color: 'var(--accent-mushroom)',
    fontFamily: 'var(--font-display)',
  },
  menuCardDesc: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    flexGrow: 1,
  },
  menuCardTags: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    marginTop: '6px',
  },
  menuTag: {
    fontSize: '12px',
    color: 'var(--primary-light)',
    backgroundColor: 'var(--bg-primary)',
    padding: '4px 8px',
    borderRadius: '4px',
    fontWeight: '500',
  },

  // Instagram Feed Section
  instaSection: {
    padding: '100px 0',
    backgroundColor: 'var(--bg-primary)',
  },
  instaGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '24px',
    marginTop: '36px',
  },
  instaCard: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    overflow: 'hidden',
  },
  instaImgPlaceholder: {
    height: '240px',
    position: 'relative',
    cursor: 'pointer',
    backgroundColor: 'var(--bg-secondary)',
  },
  instaImgBackground: {
    width: '100%',
    height: '100%',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
  },
  instaHoverOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(24, 20, 12, 0.4)',
    opacity: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '20px',
    transition: 'var(--transition-fast)',
    color: 'white',
    fontWeight: '600',
  },
  instaStat: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '16px',
  },
  instaTextContent: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  instaDesc: {
    fontSize: '13px',
    lineHeight: '1.5',
    color: 'var(--text-secondary)',
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  instaTag: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--primary)',
  },

  // Review Section
  reviewSection: {
    padding: '80px 0 100px 0',
    backgroundColor: 'var(--bg-secondary)',
  },
  reviewGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '24px',
    marginTop: '36px',
  },
  reviewCard: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  reviewCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewSource: {
    fontSize: '11px',
    color: 'var(--primary)',
    backgroundColor: 'var(--primary-alpha)',
    padding: '2px 8px',
    borderRadius: '12px',
    fontWeight: '600',
  },
  starWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
  },
  reviewContent: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: 'var(--text-secondary)',
    fontStyle: 'italic',
  },

  // Contact / Map / Reservation Section
  contactSection: {
    padding: '100px 0',
    backgroundColor: 'var(--bg-primary)',
    borderTop: '1px solid var(--border-color)',
  },
  contactGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '60px',
  },
  contactInfo: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  contactTitle: {
    fontSize: '28px',
    fontWeight: '800',
    color: 'var(--primary)',
  },
  infoItemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    marginTop: '10px',
  },
  infoItem: {
    display: 'flex',
    gap: '16px',
    alignItems: 'start',
  },
  infoItemLabel: {
    fontSize: '15px',
    fontWeight: '700',
    color: 'var(--primary)',
    marginBottom: '4px',
  },
  infoItemText: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  mapLinkButtons: {
    display: 'flex',
    gap: '8px',
    marginTop: '8px',
  },
  mapBtn: {
    padding: '6px 12px',
    fontSize: '12px',
    backgroundColor: 'white',
    border: '1px solid var(--border-color)',
    borderRadius: '4px',
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontWeight: '500',
    boxShadow: 'var(--shadow-sm)',
    transition: 'var(--transition-fast)',
  },
  mockMapContainer: {
    height: '240px',
    backgroundColor: 'var(--bg-secondary)',
    backgroundImage: `radial-gradient(rgba(140, 32, 18, 0.05) 1px, transparent 1px)`,
    backgroundSize: '16px 16px',
    borderRadius: 'var(--border-radius-lg)',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid var(--border-color)',
    marginTop: '16px',
  },
  mockMapOverlay: {
    padding: '20px',
    borderRadius: 'var(--border-radius-md)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: 'var(--shadow-md)',
    border: '1px solid rgba(255, 255, 255, 0.8)',
  },
  reserveContainer: {
    flex: 1,
    backgroundColor: 'white',
    padding: '36px',
  },
  reserveTitle: {
    fontSize: '22px',
    fontWeight: '800',
    color: 'var(--primary)',
    marginBottom: '8px',
  },
  formRow: {
    display: 'flex',
    gap: '16px',
  },
  reserveSuccess: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 0',
  },
  successIconBox: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: 'var(--success)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '20px',
    boxShadow: '0 4px 10px rgba(76, 175, 80, 0.3)',
  },

  // Footer
  footer: {
    backgroundColor: 'var(--bg-dark)',
    color: 'white',
    padding: '60px 0',
  },
  footerContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  footerMain: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    paddingBottom: '30px',
  },
  footerDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    fontSize: '13px',
    color: 'var(--text-light)',
    opacity: 0.6,
  },
};

// Inject hover styles for instagram cards
const injectInstaStyles = () => {
  if (typeof document === 'undefined') return;
  const styleId = 'insta-card-styles';
  if (document.getElementById(styleId)) return;
  const style = document.createElement('style');
  style.id = styleId;
  style.innerHTML = `
    div[style*="height: 240px"]:hover div[style*="opacity: 0"] {
      opacity: 1 !important;
    }
    div[style*="height: 240px"]:hover img {
      transform: scale(1.08);
    }
    @media (min-width: 992px) {
      /* About Section desktop view layout */
      div[style*="display: flex"][style*="flex-direction: column"][style*="gap: 48px"] {
        flex-direction: row !important;
        align-items: center;
      }
      /* About Section feature grid */
      div[style*="display: grid"][style*="grid-template-columns: 1fr"][style*="gap: 20px"] {
        grid-template-columns: 1fr 1fr !important;
      }
      /* Hero Layout */
      div[style*="display: flex"][style*="flex-direction: column"][style*="gap: 40px"] {
        flex-direction: row !important;
        text-align: left;
      }
      h1[style*="font-size: 36px"] {
        font-size: 48px !important;
      }
    }
  `;
  document.head.appendChild(style);
};
injectInstaStyles();

export default memo(Home);

