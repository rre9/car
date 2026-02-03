import styles from "../../styles/Pinfet.module.css";

export default function Pinfet({ icon, title, description }) {
  return (
    <div className={styles.pinfetContainer}>
      <div>
        <div className={styles.icon}>{icon}</div>
        <span className={styles.title}>{title}</span>
      </div>
      <div className={styles.description}>{description}</div>
    </div>
  );
}
