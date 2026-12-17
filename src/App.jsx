import { useState, useEffect } from 'react'
import { Outlet } from 'react-router'
import './App.css'
import githubIcon from './assets/icons/github-mark-white.svg'
import Header from './components/header/Header'
import Footer from './components/footer/Footer'

function App() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const cartLength = products.filter(product => product.qty).length;

  useEffect(() => {
    fetch('https://fakestoreapi.com/products').then(response => {
      if (response.status >= 400) {
        throw new Error('Server error')
      }
      return response.json()
    }).then(response => setProducts(response))
      .catch(error => setError(error))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <Header cartLength={cartLength}/>
      <main>
        <Outlet context={{products, setProducts, loading, error}}/>
      </main>
      <Footer githubIcon={githubIcon}/>
    </>
  )
}

export default App
