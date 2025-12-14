import './reset.css'
import './App.css'
import Header from './components/Header'
import Banner from './components/Banner'
import ProductList from './components/ProductList'
import Footer from './components/Footer'
// import { useState } from 'react'
import { CartProvider } from './cart/CartContext'

function App() {
  // const [cartCount, setCartCount] = useState(0);
  // const handleAddToCart = ()=>{
  //   setCartCount((c)=>c+1);
  // }
  return (
    <CartProvider>
      {/* <Header cartCount={cartCount}/> */}
      <Header/>
      <main>
        <Banner/>
        {/* <ProductList onAddToCart={handleAddToCart}/> */}
        <ProductList/>
      </main>
      <Footer/>
    </CartProvider>
  )
}

export default App
