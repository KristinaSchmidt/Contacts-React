import Group from "../../assets/Group 25.svg";
import Facebook from "../../assets/g10.svg";
import XIcon from "../../assets/x_icon.jpeg.svg";
import styles from "./styles.module.css";

function Contacts () {
    return (
        <section className={styles.container}>
  <h1 className={styles.title}>Контакты</h1>
  <div className={styles.hr}></div>

  <div className={styles.layout}>
    {/* Linker Block */}
    <div className={styles.left}>
      <ul className={styles.infoList}>
        <li>+7 900 000 00 00</li>
        <li>example@gmail.com</li>
      </ul>

      <form className={styles.formPaper}>
  <div className={styles.formRow}>
    <input className={styles.input} type="email" placeholder="Ваш email" />
    <input className={styles.input} type="text" placeholder="Ваше имя" />
  </div>

  <textarea
    className={styles.textarea}
    placeholder="Введите сообщение"
  />

  <button type="submit" className={styles.submitButton}>
    Отправить
  </button>
</form>
    </div>

    {/* Rechter Block */}
    <aside className={styles.right}>
      <p>Найдите нас на:</p>
      <div className={styles.socials}>
        <a href="#!" className={styles.social}>
          <img src={Group} alt="Snapchat" />
        </a>
        <a href="#!" className={styles.social}>
          <img src={Facebook} alt="Facebook" />
        </a>
        <a href="#!" className={styles.social}>
          <img src={XIcon} alt="X" />
        </a>
      </div>
    </aside>
  </div>
</section>
    )
}

export default Contacts;