import { useState } from 'react'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import '../assets/styles/shop.css'

function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <div className="shop-page">
      <Navbar />
      <main className="page-content">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <span className="eyebrow">Contact us</span>
              <h1 className="display-4 fw-bold">We are here to help.</h1>
              <p className="text-secondary lead">Questions about an order, sizing, or our collections? Send us a note.</p>
              <p><strong>Email:</strong> hello@pixelmart.example<br /><strong>Hours:</strong> Mon–Fri, 9am–6pm</p>
            </div>
            <div className="col-lg-7">
              <form className="checkout-card" onSubmit={(event) => { event.preventDefault(); setSent(true) }}>
                <div className="row g-3">
                  <div className="col-md-6"><label className="form-label">Name</label><input className="form-control" required /></div>
                  <div className="col-md-6"><label className="form-label">Email</label><input className="form-control" type="email" required /></div>
                  <div className="col-12"><label className="form-label">Subject</label><input className="form-control" required /></div>
                  <div className="col-12"><label className="form-label">Message</label><textarea className="form-control" rows="5" required></textarea></div>
                </div>
                <button className="primary-action mt-4" type="submit">Send message</button>
                {sent && <span className="ms-3 text-success fw-bold">Message received</span>}
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Contact
