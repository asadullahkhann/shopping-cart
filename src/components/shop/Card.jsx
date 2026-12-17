import styles from './Shop.module.css'

function Card({title, price, image, children}) {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={image} alt="" width="230" height="230"/>
      </div>
      <div className={styles.detailsWrapper}>
        <div className={styles.row}>
          <h2>{title}</h2>
          <p className={styles.price}>${price}</p>
        </div>
        <div className={styles.row}>{children}</div>
      </div>
    </div>
  )
}

export default Card;