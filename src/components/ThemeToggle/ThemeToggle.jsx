import styles from "./ThemeToggle.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon } from "@fortawesome/free-regular-svg-icons";
import { faSun } from "@fortawesome/free-regular-svg-icons";
import { useEffect } from "react";
import { ThemeContext } from "../../lib/ThemeContext";
import { useContext } from "react";

export default function ThemeToggle(/*{darkMode, setDarkMode}*/) { // TEMPORARY PROP DRILLING

  const { darkMode, setDarkMode } = useContext(ThemeContext);

  function toggleTheme(e) {
    setDarkMode(e.target.checked);
    console.log(darkMode);  // FOR DEBUGGING
  }

  useEffect(() => {
    const theme = darkMode ? "dark" : "light";
    document.documentElement.dataset.theme = theme; /* See below for explanation */
    localStorage.setItem("theme", theme);
  }, [darkMode]);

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


/* Line by line:

    1) document is the whole page's DOM. That's where you're "getting" <html> from.
    2) .documentElement is the <html> element.
    3) .dataset.theme = ... sets its data-theme attribute. dataset gives you easy access to all of an element's data- attributes: dataset.theme is data-theme. It does the same thing as setAttribute("data-theme", ...), with shorter code.
    4) [darkMode] re-runs it every time the toggle changes.

    About .theme and how it ties in with the data-theme variable in CSS:

    Every HTML element in the DOM has a dataset property: an object holding all 
    of that element's data- attributes. Each attribute becomes a property, named 
    after whatever comes after data-.  So for this element:

      <html data-theme="dark" data-font-size="large">

    its dataset looks like this:

      document.documentElement.dataset
      // → { theme: "dark", fontSize: "large" }

      data-theme becomes .theme, which is why your line ends in .theme: 
      it's the data-theme attribute.

      Part	            Meaning
      document	        the whole page
      .documentElement	its <html> element
      .dataset	        that element's data- attributes
      .theme	          specifically, data-theme

      Two rules to know:

      1. Hyphenated names become camelCase. JavaScript property names can't 
      contain hyphens (the same reason you write styles.siteTitle, not 
      styles.site-title), so a hyphenated attribute name is converted:

      data-theme      →  dataset.theme
      data-font-size  →  dataset.fontSize

      2. Values are always strings. Like localStorage, dataset stores only text. 
      dataset.count = 5 stores "5". That's another reason to use "dark" and "light" 
      instead of true and false.

  */