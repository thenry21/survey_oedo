# 📖 5학년 독서 실태 조사 사이트

초등학교 5학년 독서 실태 조사 및 학급별 통계 비교 웹사이트입니다.

## 기술 스택

- **프론트엔드**: Next.js 14 (App Router) + TypeScript
- **데이터베이스**: Supabase (PostgreSQL)
- **배포**: Vercel

---

## 🚀 배포 단계별 가이드

### STEP 1 — Supabase 데이터베이스 설정

1. [https://supabase.com](https://supabase.com) 접속 → **Start your project** → GitHub 로그인
2. **New project** 클릭
   - Project name: `reading-survey`
   - Database Password: 안전한 비밀번호 입력 (기록해두세요)
   - Region: **Northeast Asia (Seoul)** 선택
3. 프로젝트 생성 후 왼쪽 메뉴 **SQL Editor** 클릭
4. `supabase_schema.sql` 파일 전체 내용을 붙여넣고 **Run** 클릭
5. 왼쪽 메뉴 **Settings → API** 에서 아래 두 값 복사해두기:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

### STEP 2 — GitHub에 코드 올리기

```bash
# 1. GitHub에서 새 저장소(repository) 생성 (private 권장)
# 2. 로컬에서 아래 명령어 실행

cd reading-survey
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/아이디/reading-survey.git
git push -u origin main
```

---

### STEP 3 — Vercel 배포

1. [https://vercel.com](https://vercel.com) 접속 → GitHub 로그인
2. **Add New Project** → GitHub 저장소 `reading-survey` 선택 → **Import**
3. **Environment Variables** 섹션에서 아래 두 변수 추가:

   | 이름 | 값 |
   |------|-----|
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase에서 복사한 Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase에서 복사한 anon key |

4. **Deploy** 클릭 → 약 1~2분 후 배포 완료!
5. 완성된 URL (예: `https://reading-survey.vercel.app`) 학생들에게 공유

---

### STEP 4 — 로컬 개발 환경 (선택사항)

```bash
cd reading-survey

# 의존성 설치
npm install

# .env.local 파일에 Supabase 키 입력
# NEXT_PUBLIC_SUPABASE_URL=...
# NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# 개발 서버 실행
npm run dev
# → http://localhost:3000 에서 확인
```

---

## 📱 사용 방법

| 탭 | 사용자 | 설명 |
|----|--------|------|
| 📝 설문하기 | 학생 | 자기 반 선택 후 10문항 답변 제출 |
| 🔍 학급 비교 | 선생님 | 특정 반 선택 → 해당 반 vs 5학년 전체 비교 |
| 📊 전체 현황 | 선생님 | 9개 반 참여 현황 및 전체 문항별 통계 |

- 통계는 **30초마다 자동 갱신**됩니다
- 전체 현황의 반 카드를 클릭하면 해당 반 비교 페이지로 바로 이동합니다

---

## 🗑️ 데이터 초기화 (수업 후)

Supabase SQL Editor에서 실행:

```sql
-- 전체 초기화
DELETE FROM responses;

-- 특정 반만 초기화 (예: 3반)
DELETE FROM responses WHERE class_num = 3;
```
