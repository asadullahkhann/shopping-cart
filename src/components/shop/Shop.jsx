import { useOutletContext } from "react-router";
import { useState } from "react";
import Card from "./Card";
import styles from './Shop.module.css';

function Input({onClick, inputId}) {
  const [qty, setQty] = useState('');
  return (
    <>
      <label htmlFor={inputId}>Quantity</label>
      <div className={styles.quantityInputWrapper}>
        <button
          className={styles.btn}
          aria-label="subtract 1 from the quantity"
          onClick={() => setQty(Math.max(1, Number(qty) - 1))}>—</button>
        <input
          id={inputId}
          name="quantity"
          min={1}
          value={qty}
          onChange={e => setQty(e.target.value)}
          type="number"
        />
        <button
          className={styles.btn}
          aria-label="add 1 to the quantity"
          onClick={() => setQty(+qty + 1)}>＋</button>
      </div>
      <button 
      className={`${styles.btn} ${styles.primary}`}
      onClick={() => onClick(qty)}>Add to cart</button>
    </>
  )
}

function Shop() {
  const {products, setProducts, loading, error} = useOutletContext();
  if (loading) return <div className={styles.state}>Loading...</div>
  if (error) return <div className={styles.state}><p>{error.message}</p></div>

  return (
    <div className={styles.shop}>
      {products.map(product => {
        return (
          <Card 
            key={product.id} 
            title={product.title}
            price={product.price}
            image={product.image}
            children={<Input inputId={product.id} onClick={qty => {
              product.qty = qty || 1;
              setProducts([...products])
            }}/>}
          />
        )
      })}
    </div>
  )
}

export default Shop;