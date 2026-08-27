# 천사주 (CheonSaju)

사주와 운세 기능을 단계적으로 확장하기 위한 프론트엔드·백엔드 분리형 모노레포입니다. 현재는 기본 화면, API 연결 모듈, 헬스 API, 보안/CORS 기반 설정, PostgreSQL 및 Flyway 초기 구성을 포함합니다.

## 기술 스택

- Frontend: Node.js 24 LTS, Next.js 16.3.3, React 19.2.8, TypeScript 5.9.3, App Router, Tailwind CSS 4, ESLint, npm
- Backend: Java 25 LTS, Spring Boot 4.1.1, Gradle 9.7.1 (Groovy DSL), Spring Web/JPA/Validation/Security, Flyway, Lombok
- Database: PostgreSQL 18.6, UTF-8, Asia/Seoul 세션 시간대

## 디렉터리 구조

```text
cheonsaju/
├─ frontend/
│  ├─ public/
│  ├─ src/
│  │  ├─ app/                 # App Router 페이지와 전역 스타일
│  │  ├─ components/          # 공용 UI 컴포넌트
│  │  ├─ features/            # 기능별 프론트엔드 모듈
│  │  ├─ hooks/               # 공용 React 훅
│  │  ├─ lib/api/             # API 클라이언트와 엔드포인트 모듈
│  │  ├─ types/               # 공용 타입
│  │  └─ utils/               # 공용 유틸리티
│  ├─ .env.local.example
│  ├─ eslint.config.mjs
│  ├─ next.config.ts
│  ├─ package.json
│  ├─ postcss.config.mjs
│  └─ tsconfig.json
├─ backend/
│  ├─ gradle/wrapper/         # Gradle 9.7.1 Wrapper
│  ├─ src/main/java/com/cheonsaju/
│  │  ├─ global/
│  │  │  ├─ config/           # CORS 등 전역 설정
│  │  │  ├─ error/            # 전역 오류 처리 확장 위치
│  │  │  ├─ response/         # 공통 응답 확장 위치
│  │  │  └─ security/         # Spring Security 설정
│  │  ├─ common/health/       # 헬스 API controller/service/dto
│  │  ├─ user/                # 사용자 기능
│  │  ├─ saju/                # 사주 기능
│  │  ├─ content/             # 콘텐츠 기능
│  │  └─ fortune/             # 운세 기능
│  ├─ src/main/resources/
│  │  ├─ db/migration/V1__init.sql
│  │  └─ application.yml
│  ├─ build.gradle
│  ├─ gradlew
│  ├─ gradlew.bat
│  └─ settings.gradle
├─ .env.example
├─ .gitignore
├─ docker-compose.yml
└─ README.md
```

## 사전 준비

- Node.js 24 LTS
- Java 25 LTS (`JAVA_HOME` 설정 권장)
- Docker Desktop

Gradle은 Wrapper에 포함되므로 별도 설치가 필요하지 않습니다.

## 환경변수

저장소 루트의 `.env.example`을 `.env`로 복사해 로컬 DB 값을 변경할 수 있습니다. `.env`는 Git에서 제외됩니다.

```powershell
Copy-Item .env.example .env
```

백엔드는 다음 환경변수를 지원합니다. 값을 생략하면 로컬 예제값을 사용합니다.

```text
DB_HOST=localhost
DB_PORT=5432
DB_NAME=cheonsaju
DB_USERNAME=cheonsaju
DB_PASSWORD=local_password
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

프론트엔드는 `frontend/.env.local.example`을 `frontend/.env.local`로 복사합니다.

```powershell
Copy-Item frontend/.env.local.example frontend/.env.local
```

## Windows 실행 방법

### 1. PostgreSQL

저장소 루트에서 실행합니다.

```powershell
docker compose up -d
```

### 2. Backend

새 PowerShell 창에서 실행합니다.

```powershell
cd backend
.\gradlew.bat bootRun
```

### 3. Frontend

다른 PowerShell 창에서 실행합니다.

```powershell
cd frontend
npm install
npm run dev
```

## 서비스 주소

- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- Health API: http://localhost:8080/api/health

헬스 API 응답:

```json
{
  "status": "OK"
}
```

## 빌드

```powershell
cd frontend
npm run build
```

```powershell
cd backend
.\gradlew.bat build
```

## 날짜와 시간 원칙

- 사용자에게 표시하는 날짜/시간 기준은 `Asia/Seoul`입니다.
- DB의 실제 시점 데이터는 `TIMESTAMPTZ`를 사용해 UTC 기반으로 다룹니다.
- Java에서는 날짜만 필요하면 `LocalDate`, 지역 시간 자체가 필요하면 `LocalDateTime`, 절대 시점은 `Instant`를 사용합니다.
- 날짜/시간은 문자열 컬럼으로 저장하지 않습니다.
- Hibernate 스키마 자동 변경은 사용하지 않으며 `ddl-auto: validate`로 검증합니다. 모든 변경은 Flyway migration으로 적용합니다.

