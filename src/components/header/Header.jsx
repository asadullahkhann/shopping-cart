import Navbar from "../navbar/Navbar";
import styles from './Header.module.css'
import cartImg from '../../assets/icons/cart-shopping.svg'

function Header({cartLength}) {
  return (
    <header className={styles.header}>
      <h1><img src={cartImg} alt="" width="30" height="30"/> Flying Cart</h1>
      <Navbar cartLength={cartLength}/>
    </header>
  )
}

export default Header;