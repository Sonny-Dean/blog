import { useParams, Link } from "react-router";
import Markdown from "react-markdown";
import { posts } from "../lib/posts";
import styles from "./Post.module.css";
import { formatDate } from "../lib/formatDate";

export default function Post() {
    const { slug } = useParams();
    const post = posts.find((p) => p.slug === slug);

    if (!post) {
        return (
            <main>
                <h1>Post not found</h1>
                <Link to="/">Back to home</Link>
            </main>
        );
    }

    return (
        <main >
            <article className={styles.article}>
                <header className={styles.header}>
                    <h1>{post.title}</h1>
                    <p>{post.summary}</p>
                    <time>{formatDate(post.date)}</time>
                </header>
                <div className={styles.body}>
                    <img className={styles.img} src={post.image} alt={post.altImg}/>
                    <Markdown>{post.body}</Markdown>
                </div>
            </article>

        </main>
  )
}
