import styles from "./Header.module.css"
import { useEffect, useState } from "react";
import HeaderPhoto from "./headerPhoto.avif";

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
          <h1 className={styles.title}>Untitled</h1>
          <div className={styles.subtitle}>The untitled subtitle</div>
        </div>
      </div>
      <div className={styles.imgWrapper}><img className={styles.headerImg} src={HeaderPhoto} alt="Picture of antique books" /></div>

    </header>
  )
}
