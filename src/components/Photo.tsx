type Props = {
  src?: string;
  alt?: string;
  label?: string;
  ratio?: string; // CSS aspect-ratio, 예: "4 / 3"
  height?: number;
  className?: string;
};

/**
 * 사진이 있으면 사진을, 없으면 회색 자리표시를 보여줍니다.
 * 실제 사진은 public/images 에 넣고 src="/images/파일명.jpg" 로 지정하세요.
 */
export default function Photo({ src, alt = "", label, ratio, height, className = "" }: Props) {
  const style: React.CSSProperties = {};
  if (ratio) style.aspectRatio = ratio;
  if (height) style.height = height;
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className={`photo ${className}`} src={src} alt={alt} style={style} loading="lazy" />
    );
  }
  return (
    <div className={`photo photo--empty ${className}`} style={style} role="img" aria-label={label || "사진 준비 중"}>
      {label ? <span>{label}</span> : null}
    </div>
  );
}
