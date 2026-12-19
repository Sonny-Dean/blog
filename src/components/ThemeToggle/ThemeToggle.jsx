import styles from "./ThemeToggle.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon } from "@fortawesome/free-regular-svg-icons";
import { faSun } from "@fortawesome/free-regular-svg-icons";

export default function ThemeToggle() {
  return (
    <div className={styles.container}>
      <input type="checkbox" id={styles.checkbox} className={styles.checkbox}/>
      <label for={styles.checkbox} className={styles.toggle}>
        <span className={styles.left} aria-label="Light mode"><FontAwesomeIcon icon={faSun}/></span>
        <span className={styles.right} aria-label="Dark mode"><FontAwesomeIcon icon={faMoon}/></span>
      </label>
    </div>
  )
}
