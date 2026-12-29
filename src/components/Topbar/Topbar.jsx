import ThemeToggle from "../ThemeToggle/ThemeToggle";
import styles from "./Topbar.module.css";
import { NavLink, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { faBars } from "@fortawesome/free-solid-svg-icons";



export default function Topbar(/*{ darkMode, setDarkMode }*/) { // TEMPORARY PROP DRILLING

  // --- For responsive design
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation(); // We'll trigger resetting menuOpen when this changes

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]); // closes menu every time we move to a new "page" (pathname changes)
  // -------------------------

  return (
    <header className={styles.topbar}>
      <h1 className={styles.title}>Untitled</h1>

        
        {/* prettier-ignore */}
        <nav className={`${styles.navbar} ${menuOpen ? styles.open : ""}`}>
          <NavLink to="/" end className={({ isActive }) => (isActive ? styles.active : "")}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? styles.active : "")}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? styles.active : "")}>Contact</NavLink>
        </nav>  {/* Random: ctrl + shift + p --> Join Lines will put your selection on one line */}

        <div className={styles.rightGroup}>
          <div className={styles.toggle}><ThemeToggle /*darkMode={darkMode} setDarkMode={setDarkMode}*/ /></div>
          <button 
            type="button"
            className={styles.hamburger}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars}/>
          </button>
        </div>

    </header>
  );
}
