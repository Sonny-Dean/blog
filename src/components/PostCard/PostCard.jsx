import styles from "./PostCard.module.css";
import { Link } from "react-router";

export default function PostCard({
  title,
  date,
  summary,
  slug,
  image,
  altImg,
}) {
  return (
    <Link to={`/posts/${slug}`} className={styles.cardLink}><div className={styles.postCard}>
      <div className={styles.imgWrapper}><img className={styles.cardImg} src={image} alt={altImg} /></div>
      <div className={styles.cardInfo}>
        <h2 className={styles.title}>{title}</h2>
        <time className={styles.date}>
        {new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "UTC",
        })}
        </time> 
        
        <p className={styles.summary}>{summary}</p>
          
      </div>
    </div></Link>
  );
}
