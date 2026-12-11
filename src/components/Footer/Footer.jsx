import styles from "./Footer.module.css";
import githubIcon from "./github-icon.webp";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function Footer() {
  let currentYear = new Date().getFullYear();
  return (
    <div className={styles.footer}>
      <h2>Untitled Blog</h2>
      <h6>Lorem, Ipsum, and Other Important Matters</h6>
      <div className={styles.horizontalLine}></div>
      <div className={styles.bottom}>
        {currentYear === 2026 ? <p>©2026</p> : <p>©2026 - {currentYear}</p>}
        <div className={styles.verticalLine}></div>
        <img src={githubIcon} className={styles.icon}></img>
        <p>Built with React • View on GitHub</p> {/*MAKE THIS A LINK*/}
        <div className={styles.verticalLine}></div> 

        

      </div>
    </div>
  )
}
