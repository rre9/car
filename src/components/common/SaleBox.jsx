import styles from "../../styles/SaleBox.module.css";

export default function SaleBox({
  image,
  discount,
  title,
  description,
  buttonText,
}) {
  return (
    <div
      className={styles.saleBox}
      style={{ backgroundImage: `url(${image})` }}//اسوي متغير لصوره 
    >
      <div className={styles.discount}>
        <span>UP TO</span>
        <div>
          <h2>
            {discount}
            <span> DISCOUNT</span>
          </h2>
        </div>
      </div>
      <h1>{title}</h1>
      <p>{description}</p>
      <button className={styles.findOutMore}>{buttonText}</button>
    </div>
  );
}
