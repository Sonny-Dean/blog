import Header from "../components/Header/Header";
import PostCard from "../components/PostCard/PostCard";
import SearchBar from "../components/SearchBar/SearchBar";
import { posts } from "../lib/posts";
import styles from "./Home.module.css";


export default function Home() {
  const [query, setQuery] = useState("");
  const q = query.toLowerCase();

  const results = posts.filter((post) =>
    post.title.toLowerCase().includes(q) ||
    post.body.toLowerCase().includes(q)
  );

  return (
    <>
      <Header/>
      <main className={styles.main}>
        <SearchBar query={query} setQuery={setQuery}/>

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
