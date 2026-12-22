import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import '../assets/styles/shop.css'

function NotFound() {
  return (
    <div className="shop-page">
      <Navbar />
      <main className="page-content">
        <div className="container">
          <div className="empty-state">
            <span className="display-1 fw-bold text-danger">404</span>
            <h1>Page not found</h1>
            <p>The page you requested does not exist.</p>
            <Link className="primary-action text-decoration-none" to="/">Back to home</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default NotFound