---
config:
  theme: redux
---
flowchart TD
    S(["서비스 시작"])
    S --> A["인증 및 유저 관리{br}(Auth & Profile)"]
    A --> P["프로필{br}(기술 스택 입력)"]
    S --> B["모집글 관리/스마트 필터링{br}(Posts CRUD & Filter)"]
    B -->|AI 연동| C["AI 지능형 모집 보조{br}(태그 추출, 요약, 추천)"]
    C --> B
    A --> B
    B --> D["실시간 통계 대시보드{br}(Analytics)"]
    
    %% 데이터 저장 흐름
    P -->|데이터 저장| PDB["Profiles"]
    B -->|데이터 저장| PostDB["Posts"]
    D -->|데이터 집계| StatDB["Stats"]

    classDef main fill:#e2f2ff,stroke:#0088ff,stroke-width:2px;
    classDef db fill:#daeef8,stroke:#555,stroke-width:1px;
    class S,A,B,C,D main;
    class P,PDB,PostDB,StatDB db;

sequenceDiagram
    actor User as "User"
    participant Platform as "Build-High Platform"
    participant AI as "AI Engine"
    participant DB as "Database"

    User->>Platform: 작성/수정 화면에서 모집글 작성
    Platform->>AI: 본문 전달 및 분석 요청
    AI-->>Platform: 자동 태그 추출, 요약문, 부족 기술 스택 제안
    Note right of AI: 본문 → 핵심 태그 5개, 3줄 요약, 누락된 기술 제안
    Platform->>User: AI 어시스턴트 패널에 분석 결과 실시간 표시
    User->>Platform: 최종 저장(확정)
    Platform->>DB: 모집글, 태그, 요약문 등 저장
    DB-->>Platform: 저장 완료 응답
    Platform->>User: 모집글 리스트, 요약/태그 등 표시