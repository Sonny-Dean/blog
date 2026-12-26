import styles from "./Header.module.css"
import { useEffect, useState } from "react";

export default function Header() {
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => setFontsReady(true));
  }, []);

  return (
    <header className={styles.header}>
      <div className={`${styles.headingText} ${fontsReady ? styles.ready : ""}`}>
        <div className={styles.prefaceTotal}>
          <div className={styles.line} aria-hidden="true"></div>
          <div className={styles.preface}>
            <span>Lorem</span>
            <span aria-hidden="true">•</span>
            <span>Ipsum</span>
            <span aria-hidden="true">•</span>
            <span>Dolorem</span>
          </div>
          <div className={styles.line} aria-hidden="true"></div>
        </div>
        <div className={styles.lowerText}>
          <div className={styles.title}>Untitled</div>
          <div className={styles.subtitle}>The untitled subtitle</div>
        </div>
      </div>
      <div className={styles.imgWrapper}><img className={styles.headerImg} src="https://images.unsplash.com/photo-1785707022940-648a55d2ab6f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Picture of antique books" /></div>

    </header>
  )
}
