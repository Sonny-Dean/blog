import styles from "./Topbar.module.css";
import { Link } from "react-router";

export default function Topbar() {
  return (
    <topbar className={styles.topbar}>
      <h1 className={styles.title}>
        Untitled
      </h1>
      <nav className={styles.navbar}>
        <Link to="/">Home</ Link>
        <Link to="/about">About</Link>
      </nav>
    </topbar>
  )
}
