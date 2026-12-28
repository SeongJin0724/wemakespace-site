"use client";

import { useState } from "react";
import Logo from "./Logo";
import { ChatIcon, CloseIcon, MenuIcon, PhoneIcon } from "./icons";
import { kakaoHref, site, telHref } from "@/config/site";
import { smoothScrollToId } from "@/lib/scroll";

const NAV = [
  { href: "#services", label: "서비스" },
  { href: "#projects", label: "시공현장" },
  { href: "#reviews", label: "고객리뷰" },
  { href: "#instagram", label: "인스타그램" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const external = kakaoHref.startsWith("http");

  // 네비 클릭 시 해당 섹션으로 부드럽게 스크롤 이동합니다.
  // 모바일 메뉴가 열려 있던 경우, 메뉴가 닫혀 레이아웃이 자리잡은 뒤에 스크롤해야
  // 목표 위치가 어긋나지 않습니다. (닫기 → 다음 프레임에 스크롤)
  const goTo = (hash: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    const id = hash.slice(1);
    if (!id) return;
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    const run = () => smoothScrollToId(id);
    if (wasOpen) requestAnimationFrame(() => requestAnimationFrame(run));
    else run();
  };

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#top" aria-label={`${site.name} 홈`} onClick={goTo("#top")}>
          <Logo />
        </a>

        <nav className="header__nav" aria-label="주요 메뉴">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={goTo(n.href)}>
              {n.label}
            </a>
          ))}
          <a className="btn btn--kakao" href={kakaoHref} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <ChatIcon /> 카카오톡 상담
          </a>
        </nav>

        <div className="header__mobile">
          <a className="icon-btn" href={kakaoHref} aria-label="카카오톡 상담" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <ChatIcon size={20} />
          </a>
          <button type="button" className="icon-btn" aria-label={open ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-menu" aria-label="모바일 메뉴">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={goTo(n.href)}>
              {n.label}
            </a>
          ))}
          <a href="#contact" onClick={goTo("#contact")}>
            상담 문의
          </a>
          <a className="mobile-menu__tel" href={telHref}>
            <PhoneIcon /> {site.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
