/* Firebase 웹 설정의 apiKey를 페이지 원본 대신 여기서 준다 (주소: /api/config)
   - Vercel 환경 변수 FIREBASE_API_KEY 가 있으면 그 값을 쓴다.
   - 없으면 아래 공개용 웹 키를 쓴다. 이 키는 브라우저가 Firebase 프로젝트를 찾을 때 쓰는 공개 식별자라
     비밀이 아니다. 데이터는 firestore.rules 가 지킨다. */
'use strict';
const PUBLIC_WEB_KEY = 'AIzaSyA2HMcMdonN2FxNsduETGA4io_FHG_2RA4';
module.exports = function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  let key = String(process.env.FIREBASE_API_KEY || '').trim();
  if (!/^[A-Za-z0-9_-]{20,60}$/.test(key)) key = PUBLIC_WEB_KEY;
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600');
  res.status(200).send(JSON.stringify({ apiKey: key }));
};
