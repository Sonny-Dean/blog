import React from 'react'
import styles from "./SearchBar.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

export default function SearchBar({ query, setQuery}) {
  

  return (
    <div className={styles.container}>
        <h1>Articles</h1>
        <div className={styles.searchBar}>
            <FontAwesomeIcon icon={faMagnifyingGlass}/>
            <input className={styles.input} type="text" placeholder="Search"/>
        </div>
    </div>
  )
}
