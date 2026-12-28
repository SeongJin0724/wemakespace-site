type Props = { dark?: boolean; small?: boolean };

/** 명함의 육각 마크 + 세 줄 워드마크 (W·M·S 첫 글자 색 강조) */
export default function Logo({ dark = false, small = false }: Props) {
  const h = small ? 36 : 44;
  const w = Math.round((h * 192) / 220);
  return (
    <span className={`logo ${dark ? "logo--dark" : ""} ${small ? "logo--small" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dark ? "/brand/mark-white.png" : "/brand/mark-black.png"} alt="" width={w} height={h} />
      <span className="logo__word" aria-label="We Make Space">
        <span><b className="c-w">W</b>e</span>
        <span><b className="c-m">M</b>ake</span>
        <span><b className="c-s">S</b>pace</span>
      </span>
    </span>
  );
}
