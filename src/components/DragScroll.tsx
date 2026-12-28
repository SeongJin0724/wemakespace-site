"use client";

import { useRef } from "react";

type Props = {
  axis?: "x" | "y";
  className?: string;
  children: React.ReactNode;
};

/**
 * 마우스로 클릭한 채 드래그하면 스크롤되는 영역입니다. (휠 스크롤 대신 클릭-드래그)
 * 터치(모바일)는 원래 하던 대로 손가락 스와이프로 그대로 스크롤됩니다.
 */
export default function DragScroll({ axis = "x", className = "", children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, start: 0, startScroll: 0, moved: false });

  const pos = (e: { clientX: number; clientY: number }) => (axis === "x" ? e.clientX : e.clientY);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return; // 터치는 네이티브 스와이프 유지
    const el = ref.current;
    if (!el) return;
    drag.current.active = true;
    drag.current.moved = false;
    drag.current.start = pos(e);
    drag.current.startScroll = axis === "x" ? el.scrollLeft : el.scrollTop;
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !drag.current.active) return;
    const delta = pos(e) - drag.current.start;
    if (Math.abs(delta) > 3) drag.current.moved = true;
    if (axis === "x") el.scrollLeft = drag.current.startScroll - delta;
    else el.scrollTop = drag.current.startScroll - delta;
  };

  const endDrag = () => {
    drag.current.active = false;
  };

  // 드래그 후 손을 뗄 때 안쪽 링크가 클릭되어 이동해버리는 것을 막습니다.
  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div
      ref={ref}
      className={`drag-scroll ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
      onClickCapture={onClickCapture}
    >
      {children}
    </div>
  );
}
