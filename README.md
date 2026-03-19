# AI Planner (Study / Fitness / Diet)

AI를 활용하여 사용자의 목표에 맞는 맞춤형 계획을 생성해주는 웹 서비스입니다.  
공부뿐만 아니라 운동, 다이어트, 자기계발 등 다양한 계획을 자동으로 만들어줍니다.

---

## 🔗 배포 링크
https://planner-rose-nine.vercel.app/

---

## ✨ 주요 기능

- 공부 계획 생성 (예: 자격증, 프로그래밍 학습)
- 운동 루틴 생성 (근력 + 유산소)
- 다이어트 계획 (식단 + 운동)
- 자기계발 루틴 생성
- 일별 계획 자동 생성
- 맞춤형 추천 팁 제공

---

## 🛠️ 기술 스택

- Frontend: Next.js (App Router)
- UI: Tailwind CSS
- AI: OpenAI API (GPT-4o-mini)
- Deployment: Vercel

---

## ⚙️ 구현 내용

- Server Action을 활용한 AI 호출 구조 구현
- 프롬프트 엔지니어링을 통해 계획 유형별 결과 생성
- JSON 형태로 응답을 받아 UI에 렌더링
- 다양한 계획 유형 (공부 / 운동 / 다이어트) 확장 가능하도록 설계

---

## 📌 개선 예정

- 로그인 및 사용자별 계획 저장
- 계획 PDF 다운로드 기능
- 캘린더 연동

---