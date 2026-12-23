import styles from "./ThemeToggle.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon } from "@fortawesome/free-regular-svg-icons";
import { faSun } from "@fortawesome/free-regular-svg-icons";
import { useEffect } from "react";

export default function ThemeToggle({darkMode, setDarkMode}) { // TEMPORARY PROP DRILLING
  function toggleTheme(e) {
    setDarkMode(e.target.checked);
    console.log(darkMode);
  }

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
  }, [darkMode]);

  /* Line by line:

    1) document is the whole page's DOM. That's where you're "getting" <html> from.
    2) .documentElement is the <html> element.
    3) .dataset.theme = ... sets its data-theme attribute. dataset gives you easy access to all of an element's data- attributes: dataset.theme is data-theme. It does the same thing as setAttribute("data-theme", ...), with shorter code.
    4) [darkMode] re-runs it every time the toggle changes.

  */

  return (
    <div className={styles.container}>
      <input type="checkbox" id="themeToggle" className={styles.checkbox} aria-label="Dark Mode" checked={darkMode} onChange={toggleTheme}/>
      <label htmlFor="themeToggle" className={styles.toggle} >
        <span className={styles.left}><FontAwesomeIcon icon={faSun}/></span>
        <span className={styles.right}><FontAwesomeIcon icon={faMoon}/></span>
      </label>
    </div>
  )
}
