import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import { formatPrice, products } from '../data/products.js'
import '../assets/styles/shop.css'

function Orders() {
  const orders = [
    { id: 'PM-10482', date: 'Dec 18, 2026', status: 'Shipped', total: products[0].price, product: products[0] },
    { id: 'PM-10311', date: 'Nov 27, 2026', status: 'Delivered', total: products[1].price * 2, product: products[1] },
  ]

  return (
    <div className="shop-page">
      <Navbar />
      <main className="page-content"><div className="container">
        <div className="d-flex justify-content-between align-items-end mb-4"><div><span className="eyebrow">Your account</span><h1 className="fw-bold">Order history</h1></div><Link to="/profile" className="btn btn-outline-dark">Account settings</Link></div>
        <div className="d-grid gap-3">
          {orders.map((order) => (
            <article className="account-card" key={order.id}>
              <div className="d-flex flex-column flex-md-row justify-content-between gap-3">
                <div className="d-flex gap-3 align-items-center"><img src={order.product.image} alt="" width="72" height="72" style={{ objectFit: 'cover', borderRadius: '.65rem' }} /><div><strong>{order.product.name}</strong><p className="text-secondary small mb-0">Order {order.id} · {order.date}</p></div></div>
                <div className="text-md-end"><span className="order-status">{order.status}</span><p className="fw-bold mt-2 mb-0">{formatPrice(order.total)}</p></div>
              </div>
            </article>
          ))}
        </div>
      </div></main>
      <Footer />
    </div>
  )
}

export default Orders