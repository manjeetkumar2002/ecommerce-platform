import { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import ProductCard from '../components/product/ProductCard.jsx'
import { products } from '../data/products.js'
import '../assets/styles/shop.css'

function Wishlist() {
  const [wishlist, setWishlist] = useState(products.slice(0, 3).map((item) => item.id))
  const toggle = (id) => setWishlist((items) => items.filter((item) => item !== id))

  return (
    <div className="shop-page">
      <Navbar />
      <header className="page-hero"><div className="container"><h1>Your wishlist.</h1><p>All the pieces you are saving for later.</p></div></header>
      <main className="page-content">
        <div className="container">
          {wishlist.length ? (
            <div className="row g-4">
              {products.filter((item) => wishlist.includes(item.id)).map((product) => (
                <div className="col-sm-6 col-lg-4" key={product.id}><ProductCard {...product} wishlist onWishlist={toggle} /></div>
              ))}
            </div>
          ) : (
            <div className="empty-state"><h2>Your wishlist is empty</h2><p>Save pieces you love and find them here.</p><Link className="primary-action text-decoration-none" to="/products">Explore products</Link></div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Wishlist