"use client";

import { useEffect, useState } from "react";
import { CloseIcon } from "./icons";

const STORAGE_KEY = "wms-notice-hide-until";

const PARAGRAPHS = [
  "안녕하세요, WeMakeSpace(WMS) 인테리어입니다.",
  "새롭게 다시 시작하는 WMS에 관심을 가져주셔서 진심으로 감사드립니다.",
  "저희는 약 10년 전부터 인테리어 일을 해왔습니다. 예술의전당을 비롯해 여러 팝업스토어와 상가 등 상업 공간을 만들어 왔고, 잠시 다른 사업에 몸담았다가 다시 이 자리로 돌아왔습니다. 지금은 상업 공간과 함께 주거 인테리어까지 하고 있습니다.",
  "새 출발인 만큼 아직은 보여드릴 포트폴리오가 많지 않고, 믿음을 드릴 만한 기록도 부족합니다. 그래서 더 정직한 상담과 꼼꼼한 견적으로 한 분 한 분께 신뢰를 쌓아가겠습니다.",
  "맡겨주시는 공간 하나하나를 내 집처럼 정성껏 만들겠습니다. 고객님께서 만족하실 때까지 끝까지 책임지겠습니다.",
  "감사합니다.",
];

/**
 * 사이트 첫 방문 시 뜨는 공지 팝업입니다.
 * "오늘 다시보지않기"를 누르면 오늘 하루만 다시 안 보이고(localStorage에 오늘 날짜 저장),
 * "닫기" / 우측 상단 X는 그냥 지금만 닫습니다 (다음 방문 시 다시 노출).
 */
export default function NoticePopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const hideUntil = localStorage.getItem(STORAGE_KEY);
      if (hideUntil === new Date().toDateString()) return;
    } catch {
      // localStorage를 못 쓰는 환경이면 그냥 보여줍니다.
    }
    setOpen(true);
  }, []);

  if (!open) return null;

  const close = () => setOpen(false);
  const hideToday = () => {
    try {
      localStorage.setItem(STORAGE_KEY, new Date().toDateString());
    } catch {}
    setOpen(false);
  };

  return (
    <div className="notice-overlay" onClick={close}>
      <div className="notice" role="dialog" aria-modal="true" aria-label="공지사항" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="notice__close" aria-label="닫기" onClick={close}>
          <CloseIcon size={18} />
        </button>
        <div className="notice__body">
          <h3 className="notice__title">
            다시, 새롭게
            <br />
            시작합니다
          </h3>
          {PARAGRAPHS.map((p, i) => (
            <p className="notice__text" key={i}>
              {p}
            </p>
          ))}
          <p className="notice__sign">WeMakeSpace 드림</p>
        </div>
        <div className="notice__foot">
          <button type="button" className="notice__dismiss" onClick={hideToday}>
            오늘 다시보지않기
          </button>
          <button type="button" className="btn btn--outline notice__ok" onClick={close}>
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
