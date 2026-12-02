import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import styles from "./PostNav.module.css";

export default function PostNav({ olderPost, newerPost }) {
  const navRef = useRef(null); // a handle on the real HTML element
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver( // Detects when DOM element enters or leaves viewport
      ([entry]) => {
        // destructuring; the browser passes in an array of entries, 1st being "isIntersectiong: true"
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(navRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      ref={navRef}
      className={`${styles.postNav} ${visible ? styles.visible : ""}`}
    >
      {olderPost && (
        <Link to={`/posts/${olderPost.slug}`} className={styles.older}>
          ← Previous post
          <span className={styles.postTitle}>{olderPost.title}</span>
        </Link>
      )}
      {newerPost && (
        <Link to={`/posts/${newerPost.slug}`} className={styles.newer}>
          Next post →<span className={styles.postTitle}>{newerPost.title}</span>
        </Link>
      )}
    </nav>
  );
}
