import styles from "./ThemeToggle.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon } from "@fortawesome/free-regular-svg-icons";
import { faSun } from "@fortawesome/free-regular-svg-icons";

export default function ThemeToggle() {
  return (
    <div className={styles.toggle}>
      <input type="checkbox" id="toggle"/>
      <span className={styles.slider}>
        <span className={styles.left}><FontAwesomeIcon icon={faSun}/></span>
        <span className={styles.right}><FontAwesomeIcon icon={faMoon}/></span>
      </span>
    </div>
  )
}
