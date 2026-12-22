import { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import '../assets/styles/shop.css'

function Profile() {
  const [saved, setSaved] = useState(false)

  return (
    <div className="shop-page">
      <Navbar />
      <main className="page-content"><div className="container">
        <h1 className="fw-bold mb-4">My account</h1>
        <div className="row g-4">
          <aside className="col-lg-3"><div className="account-sidebar"><Link className="active" to="/profile">Profile</Link><Link to="/orders">Orders</Link><Link to="/wishlist">Wishlist</Link><Link to="/login">Sign out</Link></div></aside>
          <div className="col-lg-9">
            <form className="account-card" onSubmit={(event) => { event.preventDefault(); setSaved(true) }}>
              <h2 className="h4 fw-bold">Personal information</h2>
              <p className="text-secondary">Update your details and delivery preferences.</p>
              <div className="row g-3 mt-2">
                <div className="col-md-6"><label className="form-label">Full name</label><input className="form-control" defaultValue="Maya Shah" /></div>
                <div className="col-md-6"><label className="form-label">Email</label><input className="form-control" type="email" defaultValue="maya@example.com" /></div>
                <div className="col-md-6"><label className="form-label">Phone</label><input className="form-control" defaultValue="+1 555 0100" /></div>
                <div className="col-md-6"><label className="form-label">Birthday</label><input className="form-control" type="date" /></div>
              </div>
              <button className="primary-action mt-4" type="submit">Save changes</button>
              {saved && <span className="ms-3 text-success fw-bold">Changes saved</span>}
            </form>
          </div>
        </div>
      </div></main>
      <Footer />
    </div>
  )
}

export default Profile