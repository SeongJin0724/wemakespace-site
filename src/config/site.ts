/**
 * 회사 정보와 외부 링크를 한곳에서 관리합니다.
 * 빈 문자열("")로 둔 항목은 사이트에서 자동으로 숨기거나 대체 동작을 합니다.
 */
export const site = {
  name: "WeMakeSpace",
  shortName: "WMS",
  slogan: "whole interior service",
  description: "주거 공간부터 상가 · 사무실까지. 기획, 시공, 마감을 WeMakeSpace가 한 번에 책임집니다.",
  representative: "김지웅",
  phone: "010-9085-1609",

  // 나중에 채울 정보
  businessNumber: "", // 사업자등록번호
  address: "", // 주소

  links: {
    kakaoChannel: "", // 예: https://pf.kakao.com/_xxxxxx/chat  (비어 있으면 카카오톡 버튼이 전화 연결로 대체됩니다)
    naverBlog: "", // 예: https://blog.naver.com/블로그아이디
    instagram: "", // 예: https://www.instagram.com/계정
  },
  instagramHandle: "", // 예: wemakespace (앞의 @ 없이)
} as const;

export const telHref = `tel:${site.phone.replace(/[^0-9]/g, "")}`;

/** 카카오톡 채널이 아직 없으면 전화 연결로 대신합니다. */
export const kakaoHref = site.links.kakaoChannel || telHref;
export const blogHref = site.links.naverBlog || "#projects";
export const instagramHref = site.links.instagram || "#instagram";
