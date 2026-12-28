# WeMakeSpace 홈페이지

A안(갤러리 미니멀) 디자인을 Next.js로 만든 사이트입니다. 데스크톱 · 태블릿 · 모바일 화면에 맞춰 자동으로 바뀝니다.

## 실행하기

```bash
npm install
npm run dev      # http://localhost:3000 에서 확인
npm run build    # 배포 전 빌드 확인
```

## Vercel에 배포하기

1. 이 폴더를 GitHub 저장소에 올립니다.
2. Vercel에서 **Add New → Project**로 저장소를 고르면 설정 없이 바로 배포됩니다.

## 회사 정보 바꾸기

`src/config/site.ts` 한 곳에서 모두 관리합니다.

| 항목 | 지금 상태 |
| --- | --- |
| 회사명 · 슬로건 · 대표자 · 전화번호 | 입력됨 |
| 사업자등록번호 (`businessNumber`) | 비어 있음 → 채우면 하단에 표시 |
| 주소 (`address`) | 비어 있음 → 채우면 하단에 표시 |
| 카카오톡 채널 (`links.kakaoChannel`) | 비어 있음 → 지금은 카카오톡 버튼이 **전화 연결**로 동작 |
| 네이버 블로그 (`links.naverBlog`) | 비어 있음 |
| 인스타그램 (`links.instagram`, `instagramHandle`) | 비어 있음 |

## 사진 넣기

1. 사진을 `public/images/` 폴더에 넣습니다. (예: `hero.jpg`)
2. 해당 위치의 `<Photo ... />`에 `src="/images/hero.jpg"`를 추가합니다.
   - 대표 사진: `src/components/Sections.tsx` → `Hero`
   - 주거 / 상업 사진: 같은 파일의 `SERVICES` 목록

사진이 없는 자리는 회색 칸으로 보입니다.

## 나중에 붙일 연동 (자리만 만들어 둠)

`src/lib/feeds.ts`의 함수 세 개만 채우면 화면은 그대로 동작합니다. 지금은 빈 목록을 돌려줘서 "준비 중" 카드가 보입니다.

- `getProjectPosts()` — 네이버 블로그 **시공현장** 카테고리 글
- `getReviewPosts()` — 네이버 블로그 **고객리뷰** 카테고리 글
- `getInstagramPosts()` — 인스타그램 최신 게시물

페이지는 1시간마다 새로 만들어지도록(`revalidate = 3600`) 설정되어 있어서, 연동 후에는 블로그에 글을 올리면 1시간 안에 사이트에 반영됩니다.

## 폴더 구조

```
src/
  app/            페이지, 전체 스타일(globals.css), 아이콘
  components/     머리글(Header), 각 영역(Sections), 로고, 사진 자리
  config/site.ts  회사 정보 · 링크
  lib/feeds.ts    블로그 · 인스타그램 연동 자리
public/brand/     로고 마크 (검정 / 흰색)
```
