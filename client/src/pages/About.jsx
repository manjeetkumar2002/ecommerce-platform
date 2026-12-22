import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import Testimonial from '../components/about/Testimonial.jsx'
import storeImage from '../assets/images/hero.jpg'
import '../assets/styles/shop.css'

function About() {
  return (
    <div className="shop-page">
      <Navbar />
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Our story</span>
          <h1>Style that moves with life.</h1>
          <p>PixelMart exists to make getting dressed feel simple, expressive, and genuinely comfortable.</p>
        </div>
      </header>
      <main className="page-content">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6"><img className="detail-image" src={storeImage} alt="PixelMart store" /></div>
            <div className="col-lg-6">
              <h2 className="display-5 fw-bold">Considered fashion, made for real days.</h2>
              <p className="text-secondary lead">We bring together modern silhouettes, purposeful fabrics, and a relaxed point of view.</p>
              <p className="text-secondary">Every piece is selected to work harder in your wardrobe and feel better on your body.</p>
              <Link className="primary-action text-decoration-none" to="/products">Explore the collection</Link>
            </div>
          </div>
        </div>
      </main>
      <Testimonial />
      <Footer />
    </div>
  )
}

export default About
