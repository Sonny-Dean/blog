import styles from "./About.module.css";
import wellImage from "./kevin-gnutzmans-well-low.jpg";

export default function About() {
  return (
    <div>
        <div className={styles.about}>
            <h1>About</h1>
            <p>About the author and this project</p>
        </div>
        <img className={styles.abtImg} src={wellImage} alt="I don't remember"/>

        <div className={styles.left}>

            <div className={styles.perspective}>
                <h2>My Perspective</h2>
                <p>Every little girl would like to be the fairy on the Christmas tree.  Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima, nobis ullam. Impedit ab at quibusdam cupiditate corrupti, beatae atque ut suscipit, perspiciatis aliquam eum aliquid. Inventore architecto rerum beatae quae?</p>
            </div>

            <div className={styles.why}>
                <h2>Why I Care</h2>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quam, explicabo, aspernatur quod iure facilis quia dignissimos enim velit cumque dolores fugiat, nihil deleniti impedit fuga. Laborum, enim aliquid. Eveniet, esse!</p>
            </div>
        </div> 

        <div className={styles.right}>

        </div>
    </div>
  )
}
