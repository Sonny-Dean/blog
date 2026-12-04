import { useParams, Link } from "react-router";
import Markdown from "react-markdown";
import { posts } from "../lib/posts";
import styles from "./Post.module.css";
import { formatDate } from "../lib/formatDate";
import PostNav from "../components/PostNav/PostNav";

export default function Post() {
  const { slug } = useParams();
  const index = posts.findIndex((p) => p.slug === slug);
  const post = posts[index];

  if (!post) {
    return (
      <main>
        <h1>Post not found</h1>
        <Link to="/">Back to home</Link>
      </main>
    );
  }

  const olderPost = posts[index + 1];
  const newerPost = posts[index - 1];

  return (
    <main className={styles.post}>
      <article className={styles.article}>
        <header className={styles.header}>
          <h1>{post.title}</h1>
          <p>{post.summary}</p>
          <time>{formatDate(post.date)}</time>
        </header>
        <div className={styles.body}>
          <img className={styles.img} src={post.image} alt={post.altImg} />
          <Markdown>{post.body}</Markdown>
        </div>
      </article>
      <PostNav key={slug} olderPost={olderPost} newerPost={newerPost} />
    </main>    // Makes React treat each PostNav with a different slug as a different component


  );
}
