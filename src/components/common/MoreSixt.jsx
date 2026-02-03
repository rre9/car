import styles from "../../styles/MoreSixt.module.css";

export default function MoreSixt({ title, description, buttonText, image }) {
  return (
    
    <div className={styles.moreSixtCard}>
      <div className={styles.cardContent}>
        <h2>{title}</h2>
        <p>{description}</p>
        <button className={styles.learnMore}>{buttonText}</button>
      </div>
      <div className={styles.cardImage}>
        <img src={image} alt={title} />
      </div>
    </div>
  );
}
