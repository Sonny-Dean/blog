import styles from "./About.module.css";
import wellImage from "../kevin-gnutzmans-well-low.jpg";
import portrait from "../Portrait from Cup Runneth Over.jpg";

export default function About() {
  return (
    <div className={styles.aboutPage}>
        <div className={styles.about}>
            <h1>About</h1>
            <p>About the author and this project</p>
        </div>
        <img className={styles.abtImg} src={wellImage} alt="I don't remember" width="100%"/>
        <div className={styles.info}>
            <div className={styles.left}>

                <div className={styles.section}>
                    <h2>My Perspective</h2>
                    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vitae, nulla provident optio aperiam unde laudantium saepe error laborum asperiores deserunt, cupiditate quasi exercitationem minus ut esse, dolore assumenda dolor debitis quidem reprehenderit voluptate? Deleniti sed eos similique, eius provident cumque quasi nemo quidem dolor at molestiae, commodi alias omnis. Sapiente adipisci nisi beatae quaerat dolor voluptatem molestiae optio dignissimos sed fugit nemo rerum aliquam officiis, est vero quasi laborum error ipsum ad a nesciunt quisquam. Sequi fugiat distinctio sed soluta hic, veniam tenetur voluptatem necessitatibus incidunt, culpa assumenda ut aperiam iure illum non repellat corrupti ipsum perferendis voluptatum inventore laudantium.</p>
                </div>

                <div className={styles.section}>
                    <h2>Why I Care</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, rerum neque dolores officia explicabo ducimus voluptatibus ratione facere deleniti, corporis laborum soluta porro et molestias alias provident! Facilis, rem? Magnam obcaecati dignissimos laboriosam officiis sequi iure accusamus aut, facilis commodi laborum eum! Deserunt id optio dolorum accusantium sunt! Voluptatem quos alias quo architecto tempora. Deleniti, accusamus praesentium ea unde corrupti minus, delectus labore cumque ipsa, architecto at neque cum soluta consequuntur voluptatem cupiditate beatae repudiandae nihil quidem eius autem laboriosam fugit quas modi. Nam debitis architecto molestias et, nesciunt vel sed recusandae itaque eum eos eius ad in corporis. Libero laudantium saepe quia illo et suscipit dolor debitis. Eius illum officiis, expedita quia quibusdam odio perferendis earum inventore harum reprehenderit, ex optio consequuntur ullam distinctio saepe, doloribus nisi cum provident laborum cumque. Iure cum non earum architecto ipsam optio in dolores, autem cupiditate minima eligendi eveniet, et nesciunt sequi vel voluptas. Corrupti a eius, maxime, non ipsum exercitationem nam magnam repudiandae dignissimos eligendi nostrum sit deleniti nihil ducimus omnis ab officiis inventore quisquam consectetur corporis id! Ullam, laudantium similique excepturi voluptates labore beatae facere veritatis quos architecto cupiditate ab, delectus voluptatibus inventore tenetur sapiente repellat. Quos quae corporis optio aliquid?</p>
                </div>
            </div> 

            <div className={styles.right}>
                <img src={portrait} alt="picture of meeee" width="100%"/>
                <div className={styles.section}>
                    <h2>About the Author</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste impedit ducimus quae! Ea accusamus eligendi aliquam ex sed hic tenetur, maxime inventore dolorem ipsa, nemo, dignissimos tempora quia accusantium non.</p>
                </div>
            </div>
        </div>
    </div>
  )
}
