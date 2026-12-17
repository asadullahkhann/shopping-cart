import { useOutletContext } from "react-router";
import { useState } from "react";
import Card from "../shop/Card";
import styles from '../shop/Shop.module.css'
import emptyCartImage from '../../assets/icons/empty-cart.svg'

function Input({onClick, initialQty}) {
  const [qty, setQty] = useState(initialQty);

  return (
    <p className={styles.editQuantity}>
      <button 
        className={styles.btn}
        aria-label="subtract 1 from the quantity" 
        onClick={() => {onClick(qty - 1); setQty(qty - 1)}}>—</button>
      <span aria-label="quantity">{qty}</span>
      <button
        className={styles.btn}
        aria-label="add 1 to the quantity" 
        onClick={() => {onClick(qty + 1); setQty(qty + 1)}}>＋</button>
    </p>
  )
}

function Cart() {
  const {products, setProducts} = useOutletContext();
  const cart = products.filter(product => product.qty);

  if (cart.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <p>Your cart is empty</p>
        <img src={emptyCartImage} alt="" width="200" height="200"/>
      </div>
    )
  }

  return (
    <div className={styles.shop}>
      {cart.map(product => {
        return (
          <Card 
            key={product.id} 
            title={product.title}
            price={product.price}
            image={product.image}
            inputValue={product.qty}
            children={<Input onClick={qty => {
              product.qty = +qty;
              setProducts([...products])
            }} initialQty={product.qty}/>}
          />
        )
      })}
    </div>
  )
}

export default Cart;