import Header from "../components/Header/Header";
import PostCard from "../components/PostCard/PostCard";
import SearchBar from "../components/SearchBar/SearchBar";
import { posts } from "../lib/posts";
import styles from "./Home.module.css";
import { useState } from "react";
import { getSnippet } from "../lib/getSnippet";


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
        <SearchBar query={query} setQuery={setQuery} />
      
          {results.map((result) => (
            <PostCard
              key={result.slug}
              title={result.title}
              date={result.date}
              summary={query === "" ? (result.summary) : (getSnippet(result.body, query))}
              slug={result.slug}
              image={result.image}
              altImg={result.altImg}
            />
          ))}

      </main>
    </>
  )
}

