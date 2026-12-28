"use client";

import { useState } from "react";
import Logo from "./Logo";
import { ChatIcon, CloseIcon, MenuIcon, PhoneIcon } from "./icons";
import { kakaoHref, site, telHref } from "@/config/site";

const NAV = [
  { href: "#services", label: "서비스" },
  { href: "#projects", label: "시공현장" },
  { href: "#reviews", label: "고객리뷰" },
  { href: "#instagram", label: "인스타그램" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const external = kakaoHref.startsWith("http");
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#top" aria-label={`${site.name} 홈`}>
          <Logo />
        </a>

        <nav className="header__nav" aria-label="주요 메뉴">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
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
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>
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
