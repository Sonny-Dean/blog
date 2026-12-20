import styles from "./ThemeToggle.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon } from "@fortawesome/free-regular-svg-icons";
import { faSun } from "@fortawesome/free-regular-svg-icons";

export default function ThemeToggle({darkMode, setDarkMode}) { // TEMPORARY PROP DRILLING
  function toggleTheme() {
    setDarkMode(true);
  }

  return (
    <div className={styles.container}>
      <input type="checkbox" id={styles.checkbox} className={styles.checkbox} aria-label="Dark Mode"/>
      <label for={styles.checkbox} className={styles.toggle} checked={darkMode} onChange={toggleTheme}>
        <span className={styles.left} aria-label="Light mode"><FontAwesomeIcon icon={faSun}/></span>
        <span className={styles.right} aria-label="Dark mode"><FontAwesomeIcon icon={faMoon}/></span>
      </label>
    </div>
  )
}
