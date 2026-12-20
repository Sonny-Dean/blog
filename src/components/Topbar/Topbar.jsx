import ThemeToggle from "../ThemeToggle/ThemeToggle";
import styles from "./Topbar.module.css";
import { NavLink, Link } from "react-router";


export default function Topbar({darkMode, setDarkMode}) { // TEMPORARY PROP DRILLING
  return (
    <header className={styles.topbar}>
      <h1 className={styles.title}>
        Untitled
      </h1>
      <nav className={styles.navbar}>
        <NavLink to="/" end className={({ isActive}) => (isActive ? styles.active : "")}>Home</ NavLink>
        <NavLink to="/about" className={({ isActive}) => (isActive ? styles.active : "")}>About</NavLink>
        <NavLink to="/contact" className={({ isActive}) => (isActive ? styles.active : "")}>Contact</NavLink>
      </nav>
      <div className={styles.toggle}>
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode}/>
      </div>
    </header>
  )
}
