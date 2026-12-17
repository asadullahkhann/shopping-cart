import { Link } from 'react-router'
import styles from './Navbar.module.css'
import homeImg from '../../assets/icons/home.svg'
import bagImg from '../../assets/icons/bag.svg'
import cartImg from '../../assets/icons/shopping-cart.svg'

function Navbar({cartLength}) {
  return (
    <nav>
      <ul className={styles.list}>
        <li>
          <Link to="/home">
            <img src={homeImg} alt="" width="20" height="20" />
            Home
          </Link>
        </li>
        <li>
          <Link to="/shop">
            <img src={bagImg} alt="" width="20" height="20" />
            Shop
          </Link>
        </li>
        <li>
          <Link to="/cart">
            <span>{cartLength}</span>
            <img src={cartImg} alt="" width="20" height="20" />
            Cart
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar;