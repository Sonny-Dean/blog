import React from 'react'
import styles from "./SearchBar.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

export default function SearchBar({ query, setQuery}) {
  


  return (
    <div className={styles.container}>
        {query === "" ? <h1>Articles</h1> : <h1>Search Results</h1>}
        <div className={styles.searchBar}>
            <FontAwesomeIcon className={styles.magnifyingGlass} icon={faMagnifyingGlass}/>
            <input className={styles.input} type="search" aria-label="Search posts" value={query} placeholder="Search" onChange={(e) => setQuery(e.target.value.toLowerCase())}/>
            {query && <button className={styles.x} type="button" aria-label="Clear search" onClick={() => setQuery("")}><FontAwesomeIcon icon={faXmark}/></button>}
        </div>
    </div>
  )
}
