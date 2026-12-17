import shoppingImg1 from '../../assets/jpgs/shopping-1.jpg'
import shoppingImg2 from '../../assets/jpgs/shopping-2.jpg'
import shoppingImg3 from '../../assets/jpgs/shopping-3.jpg'
import shoppingImg4 from '../../assets/jpgs/shopping-4.jpg'
import shoppingImg5 from '../../assets/jpgs/shopping-5.jpg'
import shoppingImg6 from '../../assets/jpgs/shopping-6.jpg'
import shoppingImg7 from '../../assets/jpgs/shopping-7.jpg'
import shoppingImg8 from '../../assets/jpgs/shopping-8.jpg'
import styles from './Home.module.css'


function Home() {
  return (
    <div className={styles.home}>
      <div>
        <p>Shop all beauty & care</p>
        <img src={shoppingImg1} alt="" width="300" height="300"/>
      </div>
      <div>
        <p>Tech Must-Haves</p>
        <img src={shoppingImg2} alt="" width="300" height="300"/>
      </div>
      <div>
        <p>Kitchen needs</p>
        <img src={shoppingImg3} alt="" width="300" height="300"/>
      </div>
      <div>
        <p>Shop fashion</p>
        <img src={shoppingImg4} alt="" width="300" height="300"/>
      </div>
      <div>
        <p>K-Beauty</p>
        <img src={shoppingImg5} alt="" width="300" height="300"/>
      </div>
      <div>
        <p>Discover books you can't put down</p>
        <img src={shoppingImg6} alt="" width="300" height="300"/>
      </div>
      <div>
        <p>Shop toys for kids</p>
        <img src={shoppingImg7} alt="" width="300" height="300"/>
      </div>
      <div>
        <p>Curated Home Essentials</p>
        <img src={shoppingImg8} alt="" width="300" height="300"/>
      </div>
    </div>
  )
}

export default Home;