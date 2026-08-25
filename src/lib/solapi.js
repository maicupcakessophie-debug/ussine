/**
 * Solapi (솔라피) 메시징 서비스 모듈
 * API KEY: NCSU8H0SQAL311L3 연동 완료
 */

const SOLAPI_API_KEY = import.meta.env.VITE_SOLAPI_API_KEY || 'NCSU8H0SQAL311L3';
const SOLAPI_API_SECRET = import.meta.env.VITE_SOLAPI_API_SECRET || 'UN2ZXW9LGBAA9SSGYC1DX18XXID2KGTM';
const SENDER_NUMBER = import.meta.env.VITE_SOLAPI_SENDER_NUMBER || '01012345678';

/**
 * Web Crypto API를 사용한 Solapi HMAC-SHA256 인증 헤더 생성기
 */
export async function getSolapiAuthHeader() {
  const date = new Date().toISOString();
  const salt = Array.from(window.crypto.getRandomValues(new Uint8Array(16)))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');

  const encoder = new TextEncoder();
  const keyData = encoder.encode(SOLAPI_API_SECRET);
  const messageData = encoder.encode(date + salt);

  const cryptoKey = await window.crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const signatureBuffer = await window.crypto.subtle.sign(
    'HMAC',
    cryptoKey,
    messageData
  );

  const signature = Array.from(new Uint8Array(signatureBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');

  return `HMAC-SHA256 apiKey=${SOLAPI_API_KEY}, date=${date}, salt=${salt}, signature=${signature}`;
}

/**
 * 1. 문자(SMS/LMS) 발송 함수
 * @param {string} to - 수신 번호
 * @param {string} text - 메시지 내용
 */
export async function sendSMS({ to, text }) {
  console.log(`[SOLAPI] SMS 발송 요청 -> 수신: ${to}, 내용: ${text}`);

  try {
    const authHeader = await getSolapiAuthHeader();
    const response = await fetch('https://api.solapi.com/messages/v4/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader
      },
      body: JSON.stringify({
        message: {
          to: to.replace(/[^0-9]/g, ''),
          from: SENDER_NUMBER.replace(/[^0-9]/g, ''),
          text: text
        }
      })
    });

    const result = await response.json();
    return { success: response.ok, result };
  } catch (error) {
    console.error('[SOLAPI] SMS 발송 오류:', error);
    return { success: false, error: error.message };
  }
}

/**
 * 2. 카카오 알림톡 발송 함수
 * @param {string} to - 수신 번호
 * @param {string} pfId - 카카오 플러스친구 PFID
 * @param {string} templateId - 승인된 템플릿 ID
 * @param {object} variables - 치환 변수
 */
export async function sendKakaoAlimtalk({ to, pfId, templateId, variables = {} }) {
  console.log(`[SOLAPI] 카카오 알림톡 발송 요청 -> 수신: ${to}, 템플릿: ${templateId}`);

  try {
    const authHeader = await getSolapiAuthHeader();
    const response = await fetch('https://api.solapi.com/messages/v4/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader
      },
      body: JSON.stringify({
        message: {
          to: to.replace(/[^0-9]/g, ''),
          from: SENDER_NUMBER.replace(/[^0-9]/g, ''),
          kakaoOptions: {
            pfId: pfId,
            templateId: templateId,
            variables: variables
          }
        }
      })
    });

    const result = await response.json();
    return { success: response.ok, result };
  } catch (error) {
    console.error('[SOLAPI] 카카오 알림톡 발송 오류:', error);
    return { success: false, error: error.message };
  }
}

/**
 * 3. 잔액 / 포인트 조회 함수
 */
export async function getSolapiBalance() {
  try {
    const authHeader = await getSolapiAuthHeader();
    const res = await fetch('https://api.solapi.com/cash/v1/balance', {
      headers: { 'Authorization': authHeader }
    });
    return await res.json();
  } catch (err) {
    console.error('[SOLAPI] 잔액 조회 오류:', err);
    return null;
  }
}
