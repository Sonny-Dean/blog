import Header from "../components/Header/Header";
import PostCard from "../components/PostCard/PostCard";
import { posts } from "../lib/posts";

export default function Home() {
  return (
    <>
      <Header/>
      <main>
        {posts.map((post) => (
          <PostCard
            key={post.slug}
            title={post.title}
            date={post.date}
            summary={post.summary}
            slug={post.slug}
            image={post.image}
            altImg={post.altImg}
          />
        ))}
      </main>
    </>
  )
}
