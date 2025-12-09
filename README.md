# Todo Backend

Node.js 기반 Todo 백엔드 API 서버입니다.

## 설치 방법

```bash
npm install
```

## 실행 방법

### 개발 모드 (nodemon 사용)
```bash
npm run dev
```

### 프로덕션 모드
```bash
npm start
```

서버는 기본적으로 `http://localhost:3000`에서 실행됩니다.

## 환경 변수

`.env` 파일을 생성하고 필요한 환경 변수를 설정하세요. 예시는 `.env.example`을 참고하세요.

## API 엔드포인트

- `GET /` - API 상태 확인
- `GET /api/health` - 헬스 체크

