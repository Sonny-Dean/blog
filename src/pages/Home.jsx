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
 
  {

    return (
      <>
        <Header/>
        <main className={styles.main}>
          <SearchBar query={query} setQuery={setQuery} />
          {results.length === 0 ? (
            <div className={styles.noResults}><p role="status">No results for "{query}"</p></div>
          ) : (
                results.map((post) => {
                  const [before, match, after] = getSnippet(post.body, q);
                  const snippet = <>{before}<span>{match}</span>{after}</>;

                      return (
                        <PostCard
                          key={post.slug}
                          title={post.title}
                          date={post.date}
                          summary={query === "" ? post.summary : snippet}
                          slug={post.slug}
                          image={post.image}
                          altImg={post.altImg}
                        />
                      );
                })
             ) 
          }
        </main>
      </>
    );
  }
}

