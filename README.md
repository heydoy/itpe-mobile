# itpe-mobile

[itpe.co.kr](https://itpe.co.kr)을 휴대폰에서 편하게 볼 수 있도록 화면을 다시 그려주는 **비공식** 스크립트입니다.
사이트를 고치지 않고, 내 브라우저에서 열린 페이지의 화면만 바꿉니다. 링크, 로그인, 결제, 강의 재생은 원래 사이트 기능을 그대로 씁니다.

> (주)아이티피이와 관계없는 개인 프로젝트입니다. 화면에 보이는 내용은 모두 itpe.co.kr에서 읽어 옵니다.

## 무엇이 바뀌나

- **홈**: 팝업 대신 공지 한 줄, 모바일 배너 슬라이드, 카테고리 바로가기, 인기·추천·신규 강의 카드, 공지/합격후기/FAQ 목록
- **전체 메뉴**: 상단 메가메뉴를 카테고리별로 펼치는 메뉴로 (강의 / 게시판·안내 구분), 강의 검색
- **동영상 플레이어**: 세로일 때 위에 영상, 아래에 큰 재생·10초 이동·배속(기억) 버튼, 가로로 돌리면 화면에 꽉 차게
- **하단 탭**: 홈 · 강의찾기 · 내 강의실 · 문의 · 전화상담
- **그 밖의 페이지**: 왼쪽 메뉴는 가로로 넘기는 버튼으로, 게시판·수강과정·차시 목록 표는 카드로 자동 변환
- 화면 맨 아래 **PC 화면으로 보기**로 언제든 원래 화면으로 돌아갈 수 있습니다.

## 설치

### 1. 휴대폰 크롬 (북마크로 실행)

모바일 크롬은 확장 프로그램이 안 되므로 북마크로 실행합니다.

1. 휴대폰 크롬에서 아무 페이지나 북마크(☆)로 저장합니다.
2. 북마크 목록에서 방금 만든 북마크를 **수정**합니다.
   - 이름: `itpe모바일`
   - URL: 아래 코드를 통째로 붙여넣기
     ```
     javascript:(function(){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/heydoy/itpe-mobile@main/dist/itpe-mobile.min.js';document.body.appendChild(s)})()
     ```
3. itpe.co.kr에 들어간 뒤, **주소창에 `itpe모바일`을 입력**하고 아래에 뜨는 북마크(☆ 표시)를 누릅니다.

한 번 실행하면 사이트 안에서 다른 페이지로 이동해도 모바일 화면이 유지됩니다. 새로고침하거나 새 탭으로 열면 다시 실행하면 됩니다.

> 외부 서버 없이 쓰고 싶다면 `dist/bookmarklet-inline.txt`의 내용을 URL에 넣어도 됩니다. (길어서 PC 크롬에서 만든 뒤 동기화하는 것을 권합니다.)

### 2. PC 크롬 / 안드로이드 Firefox / 아이폰 사파리 (자동 실행)

- PC 크롬, 엣지: [Tampermonkey](https://www.tampermonkey.net/) 설치 후 [`dist/itpe-mobile.user.js`](dist/itpe-mobile.user.js)를 열어 설치
- 안드로이드 Firefox: Tampermonkey 부가기능 설치 후 같은 방법
- 아이폰 사파리: App Store의 **Userscripts** 앱 설치 후 같은 파일 추가

유저스크립트는 화면 폭이 좁을 때(휴대폰) 자동으로 켜지고, PC에서는 오른쪽 아래 **모바일 화면 보기** 버튼으로 켤 수 있습니다.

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
