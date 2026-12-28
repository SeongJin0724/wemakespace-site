/**
 * 네이버 블로그 / 인스타그램 게시물을 가져오는 자리입니다.
 * 지금은 연동 전이라 빈 목록을 돌려주고, 화면에는 "준비 중" 카드가 표시됩니다.
 * 연동할 때는 이 파일의 함수 안쪽만 바꾸면 되도록 만들어 두었습니다.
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
};

/** 네이버 블로그 "시공현장" 카테고리 글 (연동 예정) */
export async function getProjectPosts(): Promise<BlogPost[]> {
  return [];
}

/** 네이버 블로그 "고객리뷰" 카테고리 글 (연동 예정) */
export async function getReviewPosts(): Promise<BlogPost[]> {
  return [];
}

/** 인스타그램 최신 게시물 (연동 예정) */
export async function getInstagramPosts(): Promise<InstagramPost[]> {
  return [];
}
