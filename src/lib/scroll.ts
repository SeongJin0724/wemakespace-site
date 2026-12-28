/**
 * 네비게이션 클릭 시 섹션으로 부드럽게 스크롤 이동시킵니다.
 * 브라우저 기본 smooth scroll(behavior:'smooth')은 OS의 "애니메이션 줄이기" 설정이나
 * 브라우저에 따라 순간이동처럼 처리되는 경우가 있어, 직접 requestAnimationFrame으로
 * 애니메이션을 그려서 항상 동일하게 부드럽게 움직이도록 했습니다.
 */
function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function smoothScrollToId(id: string, duration = 650) {
  const el = document.getElementById(id);
  if (!el) return;

  const header = document.querySelector(".header") as HTMLElement | null;
  const offset = (header?.offsetHeight ?? 0) + 8;

  const startY = window.scrollY;
  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  const targetY = Math.min(Math.max(el.getBoundingClientRect().top + startY - offset, 0), maxY);
  const diff = targetY - startY;

  if (Math.abs(diff) < 2) return;

  // behavior:"auto"를 명시해 CSS의 scroll-behavior:smooth와 겹쳐 애니메이션이
  // 두 번 섞이는 것(버벅임의 원인)을 막습니다. 매 프레임은 즉시 이동, 부드러움은
  // 이 함수의 easing이 전부 담당합니다.
  const t0 = performance.now();
  function step(now: number) {
    const t = Math.min((now - t0) / duration, 1);
    window.scrollTo({ top: startY + diff * easeInOutCubic(t), left: 0, behavior: "auto" });
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
