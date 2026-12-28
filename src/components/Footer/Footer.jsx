import styles from "./Footer.module.css";
import githubIcon from "./github-icon.webp";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faArrowUp } from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  let currentYear = new Date().getFullYear();
  return (
    <div className={styles.footer}>
      <div className={styles.title}>
        <h1>Untitled Blog</h1>
        <p>Lorem, Ipsum, and Other Important Matters</p>
      </div>
      <div className={styles.horizontalLine}></div>
      <div className={styles.bottom}>
        {currentYear === 2026 ? <p>© 2026</p> : <p>© 2026 - {currentYear}</p>}
        <div className={styles.verticalLine}></div>
        <a className={styles.githubLink} target="_blank" href="https://github.com/Sonny-Dean/blog">
            <img src={githubIcon} className={styles.icon}></img>
            <div className={styles.ad}><span>Built with React</span> <span>•</span> <span>View on GitHub</span></div> 
        </a>
        <div className={styles.verticalLine}></div>     
        <a className={styles.backToTop} href="#top"><FontAwesomeIcon icon={faArrowUp} />Back to top</a> 
      </div>                              {/* ↑ fragment link; # means "a spot on this page", and "top" is the id of the element (a bult-in HTML standard) */} 
    </div>
  )
}

/* React alternative for the "back to top" feature:
    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        ↑ Back to top
    </button>
*/