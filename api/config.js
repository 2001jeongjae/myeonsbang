/* Firebase 웹 설정의 apiKey를 페이지 원본 대신 여기서 준다 (주소: /api/config)
   - 값은 Vercel 환경 변수 FIREBASE_API_KEY 에 둔다 (저장소에는 넣지 않는다)
   - 이 키는 브라우저가 Firebase에 접속할 때 쓰는 공개용 식별자다. 데이터는 firestore.rules 가 지킨다. */
'use strict';
module.exports = function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  const key = String(process.env.FIREBASE_API_KEY || '').trim();
  if (!/^[A-Za-z0-9_-]{20,60}$/.test(key)) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(503).send(JSON.stringify({ error: 'no-config' }));
    return;
  }
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600');
  res.status(200).send(JSON.stringify({ apiKey: key }));
};
