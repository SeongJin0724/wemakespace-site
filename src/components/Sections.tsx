import Photo from "./Photo";
import Logo from "./Logo";
import DragScroll from "./DragScroll";
import { ArrowIcon, CameraIcon, ChatIcon, CommentIcon, HeartIcon, PhoneIcon, QuoteIcon } from "./icons";
import { blogHref, instagramHref, kakaoHref, site, telHref } from "@/config/site";
import type { BlogPost, InstagramPost } from "@/lib/feeds";

const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

function SectionHead({ label, title, sub, right }: { label: string; title: string; sub?: string; right?: React.ReactNode }) {
  return (
    <div className="sec-head">
      <div className="sec-head__text">
        <div className="eyebrow">{label}</div>
        <h2 className="h2">{title}</h2>
        {sub ? <p className="sec-head__sub">{sub}</p> : null}
      </div>
      {right ? <div className="sec-head__right">{right}</div> : null}
    </div>
  );
}

function FeedNote({ text }: { text: string }) {
  return (
    <div className="feed-note">
      <span className="feed-note__dot" aria-hidden="true" />
      {text}
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="text-link" href={href} {...ext(href)}>
      {children} <ArrowIcon />
    </a>
  );
}

/* ---------------- Hero ---------------- */
export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__text">
          <div className="eyebrow eyebrow--wide">WHOLE INTERIOR SERVICE</div>
          <h1 className="h1">
            공간을 만드는 일,
            <br />
            처음부터 끝까지.
          </h1>
          <p className="hero__lead">{site.description}</p>
          <div className="btn-row">
            <a className="btn btn--kakao" href={kakaoHref} {...ext(kakaoHref)}>
              <ChatIcon /> 카카오톡 상담
            </a>
            <a className="btn btn--outline" href="#projects">
              시공현장 보기
            </a>
          </div>
        </div>
        <Photo className="hero__photo" label="대표 시공 사진" />
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
const SERVICES = [
  {
    title: "주거 인테리어",
    photo: "주거 공간 사진",
    desc: "살고 계신 집에 맞춰 전체 또는 필요한 공간만 시공합니다.",
    items: ["아파트 · 주택 전체 리모델링", "욕실 · 주방 부분 시공", "도배 · 바닥 · 조명 · 전기", "중문 · 붙박이장 · 수납"],
  },
  {
    title: "상업 인테리어",
    photo: "상업 공간 사진",
    desc: "업종과 동선에 맞춰 기획부터 시공까지 진행합니다.",
    items: ["상가 · 매장", "카페 · 음식점", "사무실 · 업무 공간", "학원 · 병원 등 기타 업장"],
  },
];

export function Services() {
  return (
    <section className="section section--line" id="services">
      <div className="container">
        <SectionHead label="SERVICES" title="주거 · 상업 인테리어" sub="집 전체 리모델링부터 매장 공사까지, 공간의 종류에 맞춰 진행합니다." />
        <div className="services">
          {SERVICES.map((s) => (
            <div className="service" key={s.title}>
              <Photo label={s.photo} ratio="16 / 10" />
              <div className="service__head">
                <h3 className="h3-serif">{s.title}</h3>
                <p className="muted">{s.desc}</p>
              </div>
              <ul className="service__list">
                {s.items.map((i) => (
                  <li key={i}>
                    <span className="dot" aria-hidden="true" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects (네이버 블로그 시공현장) ---------------- */
const PROJECTS_MAX = 18;

export function Projects({ posts }: { posts: BlogPost[] }) {
  const empty = posts.length === 0;
  const list: (BlogPost | null)[] = empty ? Array(6).fill(null) : posts.slice(0, PROJECTS_MAX);
  return (
    <section className="section section--alt" id="projects">
      <div className="container">
        <SectionHead
          label="PROJECTS"
          title="시공현장"
          right={
            <>
              <FeedNote text="네이버 블로그 시공현장 글이 자동으로 올라와요" />
              <TextLink href={blogHref}>네이버 블로그에서 더 보기</TextLink>
            </>
          }
        />
        <DragScroll axis="y" className="cards cards--projects">
          {list.map((p, i) =>
            p ? (
              <a className="post" key={p.url + i} href={p.url} {...ext(p.url)}>
                <Photo src={p.image} alt="" label="시공현장" ratio="4 / 3" className="photo--alt" />
                <div className="post__body">
                  <div className="post__meta">
                    {p.tag ? `${p.tag} · ` : ""}
                    {p.date}
                  </div>
                  <h3 className="post__title">{p.title}</h3>
                  <p className="post__summary">{p.summary}</p>
                </div>
              </a>
            ) : (
              <div className={`post post--empty ${i >= 3 ? "hide-mobile" : ""}`} key={i}>
                <Photo label="시공현장 사진" ratio="4 / 3" className="photo--alt" />
                <div className="post__body">
                  <div className="post__meta">준비 중</div>
                  <h3 className="post__title">새 시공현장이 곧 올라옵니다</h3>
                  <p className="post__summary">네이버 블로그에 올라온 시공현장이 이곳에 표시됩니다.</p>
                </div>
              </div>
            ),
          )}
        </DragScroll>
        <a className="btn btn--outline btn--block show-mobile" href={blogHref} {...ext(blogHref)}>
          시공현장 더 보러가기
        </a>
      </div>
    </section>
  );
}

/* ---------------- Reviews (네이버 블로그 고객리뷰) ---------------- */
const REVIEWS_MAX = 10;

export function Reviews({ posts }: { posts: BlogPost[] }) {
  const empty = posts.length === 0;
  const list: (BlogPost | null)[] = empty ? Array(3).fill(null) : posts.slice(0, REVIEWS_MAX);
  return (
    <section className="section" id="reviews">
      <div className="container">
        <SectionHead
          label="REVIEWS"
          title="고객리뷰"
          right={
            <>
              <FeedNote text="네이버 블로그 고객리뷰 글이 자동으로 올라와요" />
              <TextLink href={blogHref}>리뷰 전체 보기</TextLink>
            </>
          }
        />
        <DragScroll axis="x" className="cards cards--reviews">
          {list.map((p, i) => {
            const inner = (
              <>
                <div className="review__quote">
                  <QuoteIcon />
                </div>
                <h3 className="post__title">{p ? p.title : "고객님의 후기를 기다리고 있어요"}</h3>
                <p className="post__summary">{p ? p.summary : "네이버 블로그에 올라온 고객리뷰가 이곳에 표시됩니다."}</p>
                <div className="review__foot">
                  <Photo src={p?.image} label="" className="review__avatar" />
                  <div>
                    <div className="review__type">{p?.tag || "WeMakeSpace"}</div>
                    <div className="muted small">{p ? p.date : "준비 중"}</div>
                  </div>
                </div>
              </>
            );
            return p ? (
              <a className="review" key={p.url + i} href={p.url} {...ext(p.url)}>
                {inner}
              </a>
            ) : (
              <div className="review" key={i}>
                {inner}
              </div>
            );
          })}
        </DragScroll>
        <a className="btn btn--outline btn--block show-mobile" href={blogHref} {...ext(blogHref)}>
          리뷰 전체 보기
        </a>
      </div>
    </section>
  );
}

/* ---------------- Instagram ---------------- */
const INSTAGRAM_MAX = 12;

export function Instagram({ posts }: { posts: InstagramPost[] }) {
  const list: (InstagramPost | null)[] = posts.length ? posts.slice(0, INSTAGRAM_MAX) : Array(6).fill(null);
  const handle = site.instagramHandle ? `@${site.instagramHandle}` : "인스타그램";
  return (
    <section className="section section--alt" id="instagram">
      <div className="container">
        <SectionHead
          label="INSTAGRAM"
          title="인스타그램"
          right={
            <>
              <div className="insta-handle">
                <CameraIcon /> {handle}
              </div>
              <TextLink href={instagramHref}>인스타그램 보러가기</TextLink>
            </>
          }
        />
        <div className="insta-handle show-mobile insta-handle--m">
          <CameraIcon /> {handle}
        </div>
        <DragScroll axis="x" className="insta-grid">
          {list.map((p, i) =>
            p ? (
              <a className="insta-item" key={p.url + i} href={p.url} {...ext(p.url)} aria-label={p.caption || "인스타그램 게시물"}>
                <div className="insta-item__head">
                  <span className="insta-item__avatar" aria-hidden="true" />
                  <span className="insta-item__handle">{handle}</span>
                </div>
                <Photo src={p.image} ratio="1 / 1" className="photo--alt" label="인스타그램" />
                <div className="insta-item__actions">
                  <HeartIcon size={20} />
                  <CommentIcon size={19} />
                </div>
                {typeof p.likes === "number" ? <div className="insta-item__likes">좋아요 {p.likes.toLocaleString()}개</div> : null}
                {p.caption ? (
                  <p className="insta-cap">
                    <b>{handle}</b> {p.caption}
                  </p>
                ) : null}
              </a>
            ) : (
              <div className="insta-item" key={i}>
                <Photo ratio="1 / 1" className="photo--alt" label="" />
              </div>
            ),
          )}
        </DragScroll>
        <a className="btn btn--outline btn--block show-mobile" href={instagramHref} {...ext(instagramHref)}>
          인스타그램 보러가기
        </a>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
const STEPS = [
  ["상담 문의", "카카오톡 · 전화로 공간과 일정을 알려주세요."],
  ["현장 실측", "직접 방문해 치수와 현장 상태를 확인합니다."],
  ["견적 · 디자인", "공정별 견적과 디자인 방향을 함께 정합니다."],
  ["시공 · 마감", "일정대로 시공하고 함께 마감을 점검합니다."],
];

export function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <SectionHead label="PROCESS" title="진행 과정" />
        <ol className="steps">
          {STEPS.map(([t, d], i) => (
            <li className="step" key={t}>
              <div className="step__num">0{i + 1}</div>
              <div>
                <h3 className="step__title">{t}</h3>
                <p className="muted">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="h2 contact__title">
          어떤 공간이든,
          <br />
          먼저 편하게 물어보세요.
        </h2>
        <p className="contact__sub">카카오톡 채널 또는 전화로 상담 가능합니다. <span className="nowrap">전화 {site.phone}</span></p>
        <div className="btn-row btn-row--contact">
          <a className="btn btn--kakao" href={kakaoHref} {...ext(kakaoHref)}>
            <ChatIcon /> 카카오톡 채널 상담
          </a>
          <a className="btn btn--outline" href={telHref}>
            <PhoneIcon /> 전화 상담
          </a>
          <a className="btn btn--outline" href={blogHref} {...ext(blogHref)}>
            네이버 블로그
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <div className="footer__logo">
            <Logo dark small />
          </div>
          <div>
            {site.name} ({site.shortName}) · 대표 {site.representative}
          </div>
          {site.businessNumber ? <div>사업자등록번호 {site.businessNumber}</div> : null}
          {site.address ? <div>주소 {site.address}</div> : null}
          <div>
            문의 <a href={telHref}>{site.phone}</a>
          </div>
        </div>
        <div className="footer__right">
          <div className="footer__links">
            <a href={kakaoHref} {...ext(kakaoHref)}>카카오톡 채널</a>
            <a href={blogHref} {...ext(blogHref)}>네이버 블로그</a>
            <a href={instagramHref} {...ext(instagramHref)}>인스타그램</a>
          </div>
          <div>© {new Date().getFullYear()} {site.name}</div>
        </div>
      </div>
    </footer>
  );
}
