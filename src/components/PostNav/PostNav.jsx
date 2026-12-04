import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import styles from "./PostNav.module.css";

export default function PostNav({ olderPost, newerPost }) {
  const navRef = useRef(null); // a handle on the real <nav> element on the page
  const [visible, setVisible] = useState(false);

  useEffect(() => { // This code runs after React has finished updating the page.
    const observer = new IntersectionObserver( // Detects when DOM element enters or leaves viewport
      ([entry]) => {
        // destructuring; the browser passes in an array of entries, 1st being "isIntersectiong: true"
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // cleanup after footer scrolls into view; doesn't keep running after user leaves page
        }
      },
      { threshold: 0.5 }, // how much has to be visible (half of the footer is visible), default is 0
    );

    observer.observe(navRef.current); // tells the observer what to watch; "start watching the footer."
    return () => observer.disconnect(); // cleanup for if the component is removed before footer scrolls into view (life if reader clicks away)
    // When an effect starts something that keeps running, it should return a function that stops it.
    
  }, []);

  return (
    <nav
      ref={navRef} // When you attach a ref created with useRef, React puts the actual DOM node into thatRef.current.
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
