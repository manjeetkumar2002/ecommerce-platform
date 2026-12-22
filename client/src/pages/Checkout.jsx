import { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import { formatPrice, products } from '../data/products.js'
import '../assets/styles/shop.css'

function Checkout() {
  const [complete, setComplete] = useState(false)
  const total = products[0].price + products[1].price * 2

  if (complete) {
    return (
      <div className="shop-page"><Navbar /><main className="page-content"><div className="container"><div className="empty-state"><span className="display-4">✓</span><h1>Order confirmed!</h1><p>Thanks for shopping with PixelMart. Your demo order is complete.</p><Link className="primary-action text-decoration-none" to="/orders">View orders</Link></div></div></main><Footer /></div>
    )
  }

  return (
    <div className="shop-page">
      <Navbar />
      <main className="page-content">
        <div className="container">
          <h1 className="fw-bold mb-4">Secure checkout</h1>
          <form className="row g-4" onSubmit={(event) => { event.preventDefault(); setComplete(true) }}>
            <div className="col-lg-8">
              <div className="checkout-card mb-4">
                <h2 className="h4 fw-bold">Contact information</h2>
                <div className="row g-3 mt-1">
                  <div className="col-md-6"><label className="form-label">Email</label><input className="form-control" type="email" required placeholder="you@example.com" /></div>
                  <div className="col-md-6"><label className="form-label">Phone</label><input className="form-control" type="tel" required placeholder="+1 555 0100" /></div>
                </div>
              </div>
              <div className="checkout-card">
                <h2 className="h4 fw-bold">Shipping address</h2>
                <div className="row g-3 mt-1">
                  <div className="col-md-6"><label className="form-label">First name</label><input className="form-control" required /></div>
                  <div className="col-md-6"><label className="form-label">Last name</label><input className="form-control" required /></div>
                  <div className="col-12"><label className="form-label">Address</label><input className="form-control" required /></div>
                  <div className="col-md-6"><label className="form-label">City</label><input className="form-control" required /></div>
                  <div className="col-md-3"><label className="form-label">State</label><input className="form-control" required /></div>
                  <div className="col-md-3"><label className="form-label">ZIP</label><input className="form-control" required /></div>
                </div>
              </div>
            </div>
            <aside className="col-lg-4">
              <div className="checkout-card">
                <h2 className="h4 fw-bold">Payment</h2>
                <div className="mb-3"><label className="form-label">Card number</label><input className="form-control" placeholder="4242 4242 4242 4242" required /></div>
                <div className="row g-3 mb-4"><div className="col-6"><label className="form-label">Expiry</label><input className="form-control" placeholder="MM/YY" required /></div><div className="col-6"><label className="form-label">CVC</label><input className="form-control" placeholder="123" required /></div></div>
                <div className="summary-row"><span>Total</span><strong>{formatPrice(total)}</strong></div>
                <button className="primary-action w-100 mt-3" type="submit">Place order</button>
              </div>
            </aside>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Checkout