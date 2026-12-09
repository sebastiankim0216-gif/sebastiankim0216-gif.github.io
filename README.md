# ASTRO — 북일고등학교 항공우주·기계공학 동아리 웹사이트

GitHub Pages(정적 호스팅)용 배포본입니다. 이 저장소의 파일을 그대로 배포합니다.

- 주소: https://astro-bugil.kro.kr (`CNAME`)
- 로그인·데이터: Firebase (Authentication + Firestore)
- 사진 저장: Supabase Storage (`astro-photos` 버킷)

## 이 저장소에 있는 것
- `index.html`, `css/`, `assets/` — 화면과 이미지
- `js/a.*.js` — 사이트 코드 한 파일 (하나로 묶어 최소화·난독화한 배포용 파일)
- 옛 주소(`apply.html` 등)는 새 페이지로 자동 이동합니다.

원본 코드(수정용)와 보안 규칙·Supabase SQL은 운영진이 따로 보관합니다. 이 저장소에는 올리지 않습니다.

## 배포
1. 이 폴더의 파일을 저장소 루트에 올립니다. (이전 `js/` 폴더의 파일은 지워 주세요)
2. Settings › Pages › Source: `main` 브랜치 `/ (root)`.
3. Firebase 콘솔 › Authentication › 설정 › 승인된 도메인에 `astro-bugil.kro.kr` 추가.

## 보안 안내
- 사이트의 실제 권한은 Firebase 보안 규칙과 Supabase 정책이 서버에서 막습니다. 브라우저 코드는 누구나 받을 수 있으므로 비밀번호·개인정보를 코드에 두지 않습니다.
- `js/a.*.js` 안의 Firebase 웹 설정과 Supabase publishable(anon) 키는 공개돼도 되는 값입니다.
- Supabase service_role(secret) 키, DB 비밀번호, Firebase 서비스 계정 키는 절대 저장소에 넣지 마세요.
