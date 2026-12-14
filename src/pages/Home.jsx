import Header from "../components/Header/Header";
import PostCard from "../components/PostCard/PostCard";
import SearchBar from "../components/SearchBar/SearchBar";
import { posts } from "../lib/posts";
import styles from "./Home.module.css";


export default function Home() {
  return (
    <>
      <Header/>
      <main className={styles.main}>
        <SearchBar />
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
