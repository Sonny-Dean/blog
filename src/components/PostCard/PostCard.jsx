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
    <div className={styles.postCard}>
      <img className={styles.cardImg} src={image} alt={altImg} />
      <div className={styles.cardInfo}>
        <h2 className={styles.title}>
          <Link to={`/posts/${slug}`}>{title}</Link>
        </h2>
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
    </div>
  );
}
