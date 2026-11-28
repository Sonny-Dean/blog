import styles from "./Topbar.module.css";

export default function Topbar() {
  return (
    <topbar className={styles.topbar}>
      <div className={styles.title}>
        Untitled
      </div>
      <nav className={styles.navbar}>
        Home   About   Contact
      </nav>
    </topbar>
  )
}
