import { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import { formatPrice, products } from '../data/products.js'
import '../assets/styles/shop.css'

function Cart() {
  const [cartItems, setCartItems] = useState([
    { ...products[0], quantity: 1, size: 'M', color: 'Black' },
    { ...products[1], quantity: 2, size: 'S', color: 'Sand' },
  ])

  const updateQuantity = (id, change) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item,
      ),
    )
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal >= 75 ? 0 : 8

  return (
    <div className="shop-page">
      <Navbar />
      <header className="page-hero">
        <div className="container"><h1>Your cart.</h1><p>Review your pieces before heading to checkout.</p></div>
      </header>
      <main className="page-content">
        <div className="container">
          {cartItems.length ? (
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="cart-table">
                  {cartItems.map((item) => (
                    <article className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div>
                        <span className="text-secondary small">{item.category}</span>
                        <h2 className="h5 fw-bold mb-1">{item.name}</h2>
                        <p className="text-secondary small mb-2">{item.color} · {item.size}</p>
                        <div className="quantity-control">
                          <button type="button" onClick={() => updateQuantity(item.id, -1)}>−</button>
                          <span>{item.quantity}</span>
                          <button type="button" onClick={() => updateQuantity(item.id, 1)}>+</button>
                        </div>
                      </div>
                      <div className="cart-item-actions text-end">
                        <strong>{formatPrice(item.price * item.quantity)}</strong>
                        <button type="button" className="btn btn-link text-danger d-block ms-auto" onClick={() => setCartItems((items) => items.filter((entry) => entry.id !== item.id))}>Remove</button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <aside className="col-lg-4">
                <div className="checkout-card">
                  <h2 className="h4 fw-bold">Order summary</h2>
                  <div className="summary-row mt-4"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
                  <div className="summary-row"><span>Shipping</span><strong>{shipping ? formatPrice(shipping) : 'Free'}</strong></div>
                  <div className="summary-row total"><span>Total</span><strong>{formatPrice(subtotal + shipping)}</strong></div>
                  <Link className="primary-action d-block text-center text-decoration-none mt-4" to="/checkout">Proceed to checkout</Link>
                  <Link className="btn btn-link d-block mt-2" to="/products">Continue shopping</Link>
                </div>
              </aside>
            </div>
          ) : (
            <div className="empty-state"><h2>Your cart is empty</h2><p>Discover something you will love.</p><Link className="primary-action text-decoration-none" to="/products">Shop products</Link></div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Cart