import Header from "@/components/Header";
import { Contact, Footer, Hero, Instagram, Process, Projects, Reviews, Services } from "@/components/Sections";
import { getInstagramPosts, getProjectPosts, getReviewPosts } from "@/lib/feeds";

// 블로그 · 인스타 게시물을 1시간마다 새로 가져옵니다 (연동 후 적용).
export const revalidate = 3600;

export default async function Home() {
  const [projects, reviews, insta] = await Promise.all([getProjectPosts(), getReviewPosts(), getInstagramPosts()]);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects posts={projects} />
        <Reviews posts={reviews} />
        <Instagram posts={insta} />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
