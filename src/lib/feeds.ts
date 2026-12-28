/**
 * 네이버 블로그 / 인스타그램 게시물을 가져오는 자리입니다.
 * 실제 연동 전까지는 아래 더미 데이터를 보여줍니다.
 * 연동할 때는 이 파일의 함수 안쪽(return 더미 데이터 → 실제 fetch 로직)만 바꾸면 됩니다.
 */

export type BlogPost = {
  title: string;
  url: string;
  date: string; // 예: 2026.12.16
  summary: string;
  image?: string; // 대표 이미지 주소
  tag?: string; // 공간 유형 등
};

export type InstagramPost = {
  url: string;
  image: string;
  caption?: string;
  /** 좋아요 수. 공식 인스타그램 Graph API(비즈니스 계정 연동) 없이는 가져올 수 없는 값이라
   *  지금은 더미입니다 — 실제 연동 방식에 따라 비워두거나 채워야 합니다. */
  likes?: number;
  comments?: number;
};

/** 시공현장 더미 데이터 (최대 18개) — 네이버 블로그 연동 전 임시 콘텐츠 */
const DUMMY_PROJECT_POSTS: BlogPost[] = [
  { title: "서초 래미안 아파트 34평 전체 리모델링", date: "2026.12.24", tag: "주거", summary: "노후된 배관과 마감재를 전면 교체하고, 수납 공간을 새로 계획해 거실과 주방을 넓게 뽑았습니다.", url: "#" },
  { title: "홍대 카페 '모모 커피' 신규 인테리어", date: "2026.12.20", tag: "상업", summary: "오픈 전 매장 콘셉트에 맞춰 바닥, 조명, 가구 배치까지 한 번에 진행한 현장입니다.", url: "#" },
  { title: "분당 주택 욕실 2곳 리모델링", date: "2026.12.16", tag: "주거", summary: "방수와 타일을 전면 교체하고 수납장을 새로 짜 넣어 좁았던 욕실을 효율적으로 바꿨습니다.", url: "#" },
  { title: "강남 사무실 50평 파티션 공사", date: "2026.12.12", tag: "상업", summary: "팀별 업무 공간을 분리하면서도 개방감은 살리는 방향으로 파티션과 동선을 설계했습니다.", url: "#" },
  { title: "일산 아파트 주방 올수리", date: "2026.12.08", tag: "주거", summary: "싱크대, 상부장, 타일을 모두 교체하고 가전 배치에 맞춰 동선을 다시 짰습니다.", url: "#" },
  { title: "성수동 편집샵 매장 인테리어", date: "2026.12.04", tag: "상업", summary: "제품 진열과 동선을 고려해 매대를 제작하고, 조명 계획을 새로 세운 현장입니다.", url: "#" },
  { title: "송파 빌라 24평 전체 리모델링", date: "2026.11.30", tag: "주거", summary: "오래된 전기 배선과 도배, 바닥재를 모두 새로 시공해 완전히 새집처럼 바꿨습니다.", url: "#" },
  { title: "신촌 학원 2개 층 리모델링", date: "2026.11.26", tag: "상업", summary: "강의실과 로비 두 층을 동시에 공사해 일정에 맞춰 개강 전 마무리했습니다.", url: "#" },
  { title: "용인 단독주택 거실 확장 공사", date: "2026.11.22", tag: "주거", summary: "베란다를 확장해 거실을 넓히고, 단열과 창호까지 함께 보강한 현장입니다.", url: "#" },
  { title: "여의도 병원 대기실 인테리어", date: "2026.11.18", tag: "상업", summary: "환자 동선과 대기 공간을 고려해 가구 배치와 마감재를 새로 계획했습니다.", url: "#" },
  { title: "마포 아파트 중문 · 붙박이장 시공", date: "2026.11.14", tag: "주거", summary: "현관 중문과 안방 붙박이장을 제작 설치해 수납과 단열을 동시에 해결했습니다.", url: "#" },
  { title: "잠실 음식점 주방 · 홀 리모델링", date: "2026.11.10", tag: "상업", summary: "주방 설비와 홀 좌석 배치를 함께 바꿔 운영 효율과 손님 동선을 모두 개선했습니다.", url: "#" },
  { title: "수원 아파트 40평 올수리", date: "2026.11.06", tag: "주거", summary: "방 3개와 거실, 주방을 전체 리모델링하며 수납 공간을 대폭 늘렸습니다.", url: "#" },
  { title: "건대 사무공간 회의실 신설", date: "2026.11.02", tag: "상업", summary: "유휴 공간을 활용해 방음 회의실 2개를 새로 만든 현장입니다.", url: "#" },
  { title: "광교 신축 입주 인테리어", date: "2026.10.29", tag: "주거", summary: "입주 전 바닥재 업그레이드와 조명, 중문 공사를 한 번에 진행했습니다.", url: "#" },
  { title: "이태원 매장 외관 · 내부 공사", date: "2026.10.25", tag: "상업", summary: "외관 간판 자리부터 내부 인테리어까지 매장 전체를 새로 단장했습니다.", url: "#" },
  { title: "하남 아파트 발코니 확장 리모델링", date: "2026.10.21", tag: "주거", summary: "발코니를 확장해 거실을 넓히고 단열 보강까지 함께 진행한 현장입니다.", url: "#" },
  { title: "종로 사무실 전체 리뉴얼", date: "2026.10.17", tag: "상업", summary: "바닥, 조명, 가구를 모두 교체해 오래된 사무실 분위기를 완전히 새롭게 바꿨습니다.", url: "#" },
];

/** 고객리뷰 더미 데이터 (최대 10개) — 네이버 블로그 연동 전 임시 콘텐츠 */
const DUMMY_REVIEW_POSTS: BlogPost[] = [
  { title: "꼼꼼하게 시공해주셔서 만족스러워요", date: "2026.12.22", tag: "주거", summary: "작은 부분까지 신경 써주시고 일정도 딱 맞춰주셔서 믿고 맡길 수 있었습니다. 다음에도 또 부탁드리고 싶어요.", url: "#" },
  { title: "일정 그대로 깔끔하게 마무리됐습니다", date: "2026.12.14", tag: "상업", summary: "오픈 일정이 급했는데 약속한 날짜에 맞춰 꼼꼼하게 마무리해주셔서 정말 감사했습니다.", url: "#" },
  { title: "욕실이 완전히 달라졌어요", date: "2026.12.06", tag: "주거", summary: "낡았던 욕실이 호텔처럼 바뀌었어요. 자재 추천부터 시공까지 전부 만족스러웠습니다.", url: "#" },
  { title: "매장 분위기가 확 살았습니다", date: "2026.11.28", tag: "상업", summary: "손님들이 매장 분위기가 좋아졌다고 먼저 말씀해주세요. 디자인 제안도 좋았습니다.", url: "#" },
  { title: "상담부터 시공까지 믿음이 갔어요", date: "2026.11.20", tag: "주거", summary: "처음 상담할 때부터 꼼꼼히 설명해주셔서 안심하고 맡겼고, 결과물도 기대 이상이었습니다.", url: "#" },
  { title: "사무실이 훨씬 넓어 보여요", date: "2026.11.12", tag: "상업", summary: "파티션 배치를 바꾸니 같은 면적인데도 훨씬 넓고 쾌적해졌습니다.", url: "#" },
  { title: "예산 안에서 원하는 걸 다 해주셨어요", date: "2026.11.04", tag: "주거", summary: "예산이 넉넉하지 않았는데도 우선순위를 잘 조율해서 원하는 부분을 다 반영해주셨습니다.", url: "#" },
  { title: "오픈 일정 맞춰서 완성해주셨습니다", date: "2026.10.27", tag: "상업", summary: "오픈일에 맞춰 공정을 빠르고 정확하게 진행해주셔서 예정대로 오픈할 수 있었습니다.", url: "#" },
  { title: "작은 부분까지 신경 써주셔서 좋았어요", date: "2026.10.19", tag: "주거", summary: "눈에 잘 안 띄는 부분까지 마감을 꼼꼼히 해주셔서 살면서 계속 만족하고 있습니다.", url: "#" },
  { title: "재시공 없이 한 번에 만족했습니다", date: "2026.10.11", tag: "상업", summary: "하자 없이 한 번에 깔끔하게 끝나서 추가 비용이나 재시공 걱정이 전혀 없었어요.", url: "#" },
];

/** 인스타그램 더미 데이터 (최대 12개) — 인스타그램 연동 전 임시 콘텐츠. likes/comments는 더미 숫자입니다. */
const DUMMY_INSTAGRAM_POSTS: InstagramPost[] = [
  { caption: "거실 전체가 밝아졌어요 ☀️ #주거인테리어 #리모델링", image: "", url: "#", likes: 128, comments: 6 },
  { caption: "카페 오픈 준비 중 ☕ #상업인테리어 #카페인테리어", image: "", url: "#", likes: 94, comments: 4 },
  { caption: "욕실 타일만 바꿔도 분위기가 달라집니다 #욕실리모델링", image: "", url: "#", likes: 76, comments: 2 },
  { caption: "사무실 파티션 공사 현장 #사무실인테리어", image: "", url: "#", likes: 61, comments: 3 },
  { caption: "주방 수납공간 새로 계획했어요 #주방리모델링", image: "", url: "#", likes: 103, comments: 5 },
  { caption: "매장 오픈 D-3 #매장인테리어 #성수동", image: "", url: "#", likes: 142, comments: 9 },
  { caption: "거실 확장 공사 전/후 #인테리어", image: "", url: "#", likes: 88, comments: 3 },
  { caption: "학원 교실 리모델링 현장 #학원인테리어", image: "", url: "#", likes: 57, comments: 1 },
  { caption: "중문 시공 완료 #중문 #붙박이장", image: "", url: "#", likes: 71, comments: 2 },
  { caption: "음식점 주방 공사 마무리 #음식점인테리어", image: "", url: "#", likes: 65, comments: 2 },
  { caption: "아파트 올수리 현장 스케치 #올수리 #아파트인테리어", image: "", url: "#", likes: 119, comments: 7 },
  { caption: "회의실 신설 공사 #사무공간", image: "", url: "#", likes: 48, comments: 1 },
];

/** 네이버 블로그 "시공현장" 카테고리 글 (연동 전: 더미 데이터) */
export async function getProjectPosts(): Promise<BlogPost[]> {
  return DUMMY_PROJECT_POSTS;
}

/** 네이버 블로그 "고객리뷰" 카테고리 글 (연동 전: 더미 데이터) */
export async function getReviewPosts(): Promise<BlogPost[]> {
  return DUMMY_REVIEW_POSTS;
}

/** 인스타그램 최신 게시물 (연동 전: 더미 데이터) */
export async function getInstagramPosts(): Promise<InstagramPost[]> {
  return DUMMY_INSTAGRAM_POSTS;
}
