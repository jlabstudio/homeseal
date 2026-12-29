# 홈실 (HomeSeal) v2.6 — PWA / Play Store 출시 준비 패키지 (2026-12-29)

`홈실 (HomeSeal)` v2.6을 GitHub Pages(PWA)에 올리고, PWABuilder로 Android `.aab`를 만들어
Google Play(`JLab Studio`)에 비공개 테스트로 올리기 직전까지 준비한 폴더입니다.
아래 "남은 출시 단계"만 하면 됩니다.

## 1) 파일 구성

```
work/homeseal-pwa/
  index.html               196,310 B  홈실 v2.6 + PWA 태그(manifest·theme-color·apple-touch-icon·SW 등록)
                                      SHA-256 acfd91074f057abadc84ad1446db59dcaa9ea0ae3397375f391b474733614445
  privacy-policy.html       12,607 B  Google Play 제출용 개인정보처리방침 (KO+EN, 서버 수집·전송 없음, localStorage만 저장)
                                      SHA-256 440b3da9142731124c91221453fea43b1426d9fae8681f7f1d7efb417d3f54f5
  manifest.json                924 B  이름·색·아이콘 선언 (name "홈실 — 입주·퇴거 사진 봉인", short_name "홈실")
                                      SHA-256 e0a65d0f8afd3a041655d54f7d87e5f3d28c933d50c346ab3d28b72e9f894333
  sw.js                      2,545 B  오프라인 캐시 서비스 워커 (CACHE_NAME = homeseal-v2.6-1, 7개 URL 프리캐시 · privacy-policy 포함)
                                      SHA-256 7642f23a04f64bc3a1caa9a74f5a673f378805f3c709238670ac1af3caf2f3a8
  icons/
    icon-192.png            38,419 B  192×192 RGB (purpose: any)
                                      SHA-256 bbb1e5c41d2a0aa5bd8c7a86b8ab66b9c379bec94a8acebce987fc9300af0feb
    icon-512.png           246,626 B  512×512 RGB (purpose: any)
                                      SHA-256 836762a61e0cf6965d4e4bdf647eb9d77754e8e0344a3deb9b86b2e8effb7d65
    icon-maskable-512.png  148,667 B  512×512 RGBA — 15% Royal Blue(#1D4ED8) 패딩 안전영역 (purpose: maskable)
                                      SHA-256 a018372b24e8cf1ed06cf099f8e494ceb79c026a946119b6eceeffa562371174
  README-LAUNCH.md                     이 문서
```

패키지 밖 자산:

| 파일 | 크기 | 용도 |
|---|---|---|
| `downloads/homeseal-playstore-icon-512.png` | 246,626 B | Play Console 앱 아이콘 (512×512 RGB, 여백·라운드 없음, `icon-512.png`와 동일 파일) |
| `downloads/homeseal-v2.6-2026-12-29.html` | 195,195 B | 단독 실행용 HTML (미니앱 소스와 동일 바이트, SHA-256 `62292191…25ac76`) |
| `downloads/homeseal-privacy-policy-2026-12-29.html` | 12,607 B | 개인정보처리방침 배포용 사본 (`privacy-policy.html`과 동일 바이트) |
| `downloads/homeseal-v2.6-home.png` / `-modal-edit.png` / `-seal.png` | 검증 캡처 | v2.6 홈(요약 카드·계약 경고) / 데스크톱 호실 수정 모달 / 봉인 화면 |
| `downloads/homeseal-official-icon.png` | 820,913 B | 공식 Royal Blue 아이콘 원본 (1024×1024) |

모든 파일은 **상대 경로**(`manifest.json`, `icons/…`, `sw.js`)로 연결되므로 GitHub Pages의 어느 하위 주소에서도 그대로 동작합니다.
`index.html`의 아이콘(96×96)과 예시 사진은 전부 인라인 data URI라 **외부 요청 0개** → 오프라인에서도 100% 동작합니다.

---

## 2) 남은 출시 단계 (순서대로)

### 단계 1 — GitHub Pages에 올리기
1. GitHub `@jlabstudio`에 **공개(Public) 저장소 `homeseal`** 생성.
   - ※ 연결된 GitHub 앱에는 저장소 생성·Pages 활성화 권한이 없어(공수박사 때 `gh repo create`·Pages API 403) **저장소 만들기와 Pages 켜기는 재성님이 직접** 해야 합니다.
2. 이 폴더 **안의 내용물**(`index.html`, `privacy-policy.html`, `manifest.json`, `sw.js`, `icons/`)을 저장소 루트에 그대로 push.
   - 루트에 빈 `.nojekyll` 파일을 두면 좋습니다(onda-film 저장소와 동일).
   - `privacy-policy.html`은 이미 패키지에 들어 있습니다(홈실 = "사진·기록이 기기에만 저장, 서버 전송 없음"이 핵심 문구).
3. 저장소 → **Settings → Pages**: Source `Deploy from a branch`, Branch `main` / `/ (root)` → Save.
4. 1~2분 뒤 확인 (`https://jlabstudio.github.io/homeseal/`):
   - [ ] `…/homeseal/` → 홈실 앱이 열리고 상단에 Royal Blue 집·방패 아이콘 + `홈실` 로고
   - [ ] `…/homeseal/manifest.json` → JSON 표시
   - [ ] `…/homeseal/sw.js` → 서비스 워커 코드 표시
   - [ ] `…/homeseal/icons/icon-192.png` → 아이콘 표시
   - [ ] `…/homeseal/privacy-policy.html` → 방침 페이지 (KO/EN)
   - [ ] Chrome에서 한 번 연 뒤 **비행기 모드**로 새로고침해도 앱이 열리고 사진·점검·서명이 동작
5. 나중에 앱을 고쳐 다시 올리면 `sw.js`의 `CACHE_NAME`을 `homeseal-v2.6-2`, `-3`처럼 올리면 이전 캐시가 지워집니다.

### 단계 2 — PWABuilder로 Android `.aab` 만들기
1. 브라우저에서 https://www.pwabuilder.com → 입력창에 `https://jlabstudio.github.io/homeseal/` 입력 → **Start**
2. Manifest·Service Worker·HTTPS 모두 통과(녹색) 확인 → **Package for stores** → **Android** → **Generate Package**
   - **Package ID**: `com.jlabstudio.homeseal` (한 번 정하면 바꾸지 않습니다)
   - **App name**: `홈실`
   - **Version**: `1.0.0.0` / version code `1`
   - **Signing key**: 처음이면 PWABuilder가 만드는 새 키(또는 Play Console 업로드 키) — 키 파일과 비밀번호는 반드시 따로 보관(다음 업데이트에 같은 키 필요)
3. 내려받은 **`.aab`** 보관. (같은 화면의 `assetlinks.json`을 `jlabstudio/jlabstudio.github.io` 저장소 `.well-known/assetlinks.json`에 올리면 주소창 없는 전체 화면으로 열립니다 — 선택)

### 단계 3 — Play Console (`JLab Studio`) 등록
1. Play Console → **앱 만들기**: 앱 이름 `홈실 — 입주·퇴거 사진 봉인` / 기본 언어 `한국어` / `앱` / `무료`
2. **스토어 등록정보**
   - 앱 아이콘: `downloads/homeseal-playstore-icon-512.png` (512×512)
   - **기능 그래픽(1024×500)**: 아직 없음 — 별도 제작 필요 (`playstore/gongsubaksa/feature-graphic-1024x500.png` 참고)
   - **스마트폰 스크린샷(최소 2장)**: Play 제출용은 9:16 휴대폰 화면 캡처로 별도 준비 필요. `downloads/homeseal-v2.6-*.png` 검증 캡처는 레이아웃 점검용이라 그대로 업로드하지 말 것.
   - 간단 설명(80자 이내) 예: `입주·퇴거 사진에 서명과 봉인 지문을 남겨 보증금 분쟁을 막는 증거 기록.`
   - 자세한 설명 예: 입주/퇴거 사진·메모·계량기·서명·봉인 지문·보고서(.html)·백업, "기기 안에만 저장(서버 전송 없음)", "기기 내 기록 서명·참고용 기록 확인값이며 법적 공증·전자서명 아님" 고지 유지.
   - 카테고리: `도구` / 태그: `임대 관리`, `보증금`, `입주 점검`, `퇴거 점검`
   - 개인정보처리방침 URL: `https://jlabstudio.github.io/homeseal/privacy-policy.html`
   - 웹사이트: `https://jlabstudio.github.io/homeseal/` · 공개 이메일: `junbbag@naver.com`
3. **앱 콘텐츠**
   - 광고 없음 / 광고 ID 미사용 / 로그인 불필요
   - 데이터 안전: 수집·공유 없음 ("기기 안에만 저장")
   - 콘텐츠 등급 설문 → 전체이용가(만 3세 이상) 예상 / 타겟층 만 18세 이상
   - AI 생성 콘텐츠: 해당 없음 (애셋 라벨 `지정 안 함`)
   - ※ v2.6은 요금제 상단에 "정식 출시 전 안내" 표시만 있고 실제 인앱결제가 없으므로 Play 결제 정책 선언은 "앱 내 구매 없음"으로 등록.

### 단계 4 — 비공개 테스트 12명 × 14일
1. **테스트 → 비공개 테스트** 트랙 생성 → 테스터 이메일 등록 (예: `andmate-testers@googlegroups.com` 그룹 + 개별 이메일)
2. **Release → 비공개 테스트 출시 만들기** → `.aab` 업로드 → 출시 노트 → 검토·출시
3. 테스트 참여 링크: `https://play.google.com/apps/testing/com.jlabstudio.homeseal`
4. 12명 이상이 14일 연속 참여 → 설문 3문항 → **정식 출시** 신청

### 단계 5 — v3 (정식 서버 기능, v2.6 다음 마일스톤)
- [ ] 서버 봉인·계정·본인 확인: 진짜 세입자에게 서명 요청 링크 전송, 서버 타임스탬프(TSA) 포함 봉인 지문
- [ ] **30초 짧은 영상** (유료 스타터·프로·팀 포함 — v2.6 요금제 카드에 "정식 서버 출시 예정"으로 표기됨, 무료는 `사진 전용 (영상 미포함)`)
- [ ] 실제 인앱결제(Google Play Billing): 무료 3호실 / 스타터 ₩25,900·$19 / 프로 ₩65,900·$49 / 팀 ₩129,900·$99
- [ ] 서버 저장·공유·백업 (현재는 기기 localStorage만, 서버 전송 없음)
- [ ] v2.6의 정직 고지("기기 내 기록 서명", "참고용 기록 확인값 (공증·공인전자서명 아님)", "앱 내 로컬 기록이며 서버 시각 인증(TSA)·법적 공증·공인전자서명 효력이 없습니다.")는 서버 기능이 생기기 전까지 **삭제 금지**

---

## 3) 수정할 때 지켜야 할 것 (호환성)
- **`localStorage` 키 `lp.*` 변경 금지** (`lp.settings`, `lp.units`, `lp.inspections`, `lp.rooms`, `lp.photos.<방id>`, `lp.deductions`, `lp.repairs`, `lp.uid`) — 바꾸면 기존 사용자 데이터가 사라집니다.
- **백업 파일 형식 식별자 `app: "LeaseProof"` 유지** (기존 백업 불러오기 호환, `sanitizeBackup`은 `"HomeSeal"`도 허용).
- 파일을 고칠 때 개인 이름·전화번호·주소·회사명을 넣지 마세요. 공개 연락처는 `junbbag@naver.com`, 개발자명은 `JLab Studio`만 사용.
- v2.6 검증: QuickJS 회귀 테스트 `.scratch/lp_test_v26.py` **601/601 PASS** (v2.5의 496개 핵심 체크 중 v2.6에서 의도적으로 바뀐 17개를 새 문구·기능 기준으로 갱신 + v2.6 신규 체크 102개. 테스트는 `miniapps/leaseproof/index.html` 기준 — 고친 뒤 꼭 다시 실행).
