# itpe-mobile

[itpe.co.kr](https://itpe.co.kr)을 휴대폰에서 편하게 볼 수 있도록 화면을 다시 그려주는 **비공식** 스크립트입니다.
사이트를 고치지 않고, 내 브라우저에서 열린 페이지의 화면만 바꿉니다. 링크, 로그인, 결제, 강의 재생은 원래 사이트 기능을 그대로 씁니다.

> (주)아이티피이와 관계없는 개인 프로젝트입니다. 화면에 보이는 내용은 모두 itpe.co.kr에서 읽어 옵니다.

## 미리보기

휴대폰(아이폰 폭 390)에서 본 화면입니다. 왼쪽이 원래 사이트, 오른쪽이 이 스크립트를 켰을 때입니다.

| | 기존 화면 | 모바일 보기 |
|---|---|---|
| **홈** | <img src="docs/preview/home-before.jpg" width="280" alt="홈 기존 화면"> | <img src="docs/preview/home-after.jpg" width="280" alt="홈 모바일 보기"> |
| **마이페이지** | <img src="docs/preview/mypage-before.jpg" width="280" alt="마이페이지 기존 화면"> | <img src="docs/preview/mypage-after.jpg" width="280" alt="마이페이지 모바일 보기"> |
| **강의실** | <img src="docs/preview/classroom-before.jpg" width="280" alt="강의실 기존 화면"> | <img src="docs/preview/classroom-after.jpg" width="280" alt="강의실 모바일 보기"> |

**지식관리** (내용 보기 · 목차 · 수정 화면)

<img src="docs/preview/knowledge-after.jpg" width="250" alt="지식관리 내용 보기"> <img src="docs/preview/knowledge-toc.jpg" width="250" alt="지식관리 목차"> <img src="docs/preview/knowledge-edit.jpg" width="250" alt="지식관리 수정 화면">

<sub>개인정보(이름, 문의 제목)는 가렸고, 모바일 보기의 회원 이름과 작성 내용은 예시입니다. 휴대폰에서 기존 화면은 PC 화면이 그대로 축소되어 보입니다.</sub>

## 무엇이 바뀌나

- **홈**: 팝업 대신 공지 한 줄, 모바일 배너 슬라이드, 카테고리 바로가기, 인기·추천·신규 강의 카드, 공지/합격후기/FAQ 목록
- **전체 메뉴**: 상단 메가메뉴를 카테고리별로 펼치는 메뉴로 (강의 / 게시판·안내 구분), 강의 검색
- **동영상 플레이어**: 세로일 때 위에 영상, 아래에 큰 재생·10초 이동·배속(기억) 버튼, 가로로 돌리면 화면에 꽉 차게
- **지식관리**: 긴 토픽 트리는 '목차' 버튼으로 열고 토픽 이름으로 바로 찾기, 기출·모의고사 문제는 카드로, 검색 조건과 수정 화면은 큰 입력칸, 수정 화면의 저장 버튼은 아래에 고정
- **하단 탭**: 홈 · 강의찾기 · 내 강의실 · 문의 · 전화상담
- **그 밖의 페이지**: 왼쪽 메뉴는 가로로 넘기는 버튼으로, 게시판·수강과정·차시 목록 표는 카드로 자동 변환
- 화면 맨 아래 **PC 화면으로 보기**로 언제든 원래 화면으로 돌아갈 수 있습니다.

## 설치

### 1. 아이폰 (사파리, 추천)

아이폰에서는 크롬을 포함한 모든 브라우저가 북마크로 스크립트를 실행하는 것을 막습니다. 대신 무료 앱 **Userscripts**를 쓰면 itpe.co.kr을 열 때마다 자동으로 적용됩니다.

1. App Store에서 [**Userscripts**](https://apps.apple.com/app/userscripts/id1463298887) (개발자 Justin Wasack)를 설치합니다.
2. 앱을 한 번 열고, 스크립트를 저장할 폴더를 정합니다. "나의 iPhone" 아래 아무 폴더나 괜찮습니다.
3. **설정 → 앱 → Safari → 확장 프로그램 → Userscripts**를 켜고, 웹사이트 권한을 **허용**으로 바꿉니다.
4. 사파리에서 [이 주소](https://github.com/heydoy/itpe-mobile/raw/main/dist/itpe-mobile.user.js)를 엽니다. 주소창 왼쪽의 **가가(또는 퍼즐) 아이콘 → Userscripts → 설치(Install)**를 누릅니다.
5. itpe.co.kr을 열면 바로 모바일 화면으로 나옵니다.

**업데이트:** 4번 주소를 다시 열고 설치를 한 번 더 누르면 최신 버전으로 바뀝니다.

> 아이폰 크롬은 확장 프로그램을 지원하지 않습니다. 아이폰에서는 사파리를 사용해 주세요.

### 2. 안드로이드

- **Firefox (추천):** Firefox 앱에 [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) 부가기능을 설치하고, [`itpe-mobile.user.js`](https://github.com/heydoy/itpe-mobile/raw/main/dist/itpe-mobile.user.js)를 열어 설치합니다. 이후 자동으로 적용됩니다.
- **크롬 (북마크로 실행):** 모바일 크롬은 확장 프로그램이 안 되므로 북마크로 실행합니다.
  1. 아무 페이지나 북마크(☆)로 저장한 뒤, 북마크를 **수정**해서 이름은 `itpe모바일`, URL은 아래 코드로 바꿉니다.
     ```
     javascript:(function(){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/heydoy/itpe-mobile@main/dist/itpe-mobile.min.js';document.body.appendChild(s)})()
     ```
  2. itpe.co.kr에 들어간 뒤 **주소창에 `itpe모바일`을 입력**하고, 아래에 뜨는 북마크(☆ 표시)를 누릅니다.
  3. 한 번 실행하면 사이트 안에서 이동해도 모바일 화면이 유지됩니다. 새로고침하거나 새 탭으로 열면 다시 실행합니다.

  > 외부 서버 없이 쓰려면 `dist/bookmarklet-inline.txt`의 내용을 URL에 넣어도 됩니다.

### 3. PC (크롬, 엣지, 파이어폭스)

[Tampermonkey](https://www.tampermonkey.net/)를 설치하고 [`itpe-mobile.user.js`](https://github.com/heydoy/itpe-mobile/raw/main/dist/itpe-mobile.user.js)를 열어 설치합니다. PC에서는 오른쪽 아래 **모바일 화면 보기** 버튼으로 켤 수 있습니다.

## 파일 구성

| 파일 | 설명 |
|---|---|
| `src/core.js` | 화면을 다시 그리는 본체 (`itpeMain`) |
| `src/shell.js` | 북마크 실행용 껍데기. 페이지를 이동해도 모바일 화면을 유지 |
| `src/header.txt` | 유저스크립트 머리말 |
| `src/build.sh` | `dist/` 생성 스크립트 (terser 필요) |
| `dist/itpe-mobile.user.js` | Tampermonkey / Userscripts용 |
| `dist/itpe-mobile.min.js` | 북마크가 불러가는 파일 |
| `dist/bookmarklet-inline.txt` | 외부 서버 없이 쓰는 통짜 북마크 |
| `mockup/index.html` | 디자인 시안 (홈, 메뉴, 내 강의실, 강의 상세) |

## 빌드

```sh
npm i -g terser
TERSER=terser sh src/build.sh
```

## 알려진 한계

- 사이트 구조가 바뀌면 일부 화면이 원래 PC 화면으로 보일 수 있습니다. (깨지지는 않고 PC 화면으로 돌아갑니다.)
- 강의 플레이어가 새 창으로 열리는 경우, 새 창에서는 북마크를 한 번 더 실행해야 합니다.
- jsDelivr는 최신 버전 반영에 최대 몇 시간이 걸릴 수 있습니다.
