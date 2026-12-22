import '../assets/styles/home.css'
import fashionHero from '../assets/images/fashion-hero.jpg'
import fashionModel from '../assets/images/fashion-model.jpg'
import storeImage from '../assets/images/hero.jpg'
import Hero from '../components/Home/Hero.jsx'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import ProductCard from '../components/product/ProductCard.jsx'

const products = [
  {
    id: 'modern-layered-jacket',
    image: fashionModel,
    category: 'Streetwear',
    name: 'Modern Layered Jacket',
    price: 79,
  },
  {
    id: 'everyday-comfort-set',
    image: fashionHero,
    category: 'Activewear',
    name: 'Everyday Comfort Set',
    price: 64,
  },
  {
    id: 'curated-wardrobe-edit',
    image: storeImage,
    category: 'Essentials',
    name: 'Curated Wardrobe Edit',
    price: 89,
  },
  {
    id: 'statement-weekend-look',
    image: fashionModel,
    category: 'Accessories',
    name: 'Statement Weekend Look',
    price: 54,
  },
]

function Home() {
  return (
    <div className="home-page">
      <Navbar />
      <main>
        <Hero />

        <section className="benefit-strip">
          <div className="container">
            <div className="row g-0">
              <div className="col-md-4 benefit-item">
                <strong>Free Shipping</strong>
                <span>On orders over $75</span>
              </div>
              <div className="col-md-4 benefit-item">
                <strong>Easy Returns</strong>
                <span>30-day hassle-free returns</span>
              </div>
              <div className="col-md-4 benefit-item">
                <strong>Secure Checkout</strong>
                <span>Safe and protected payments</span>
              </div>
            </div>
          </div>
        </section>

        <section className="home-section">
          <div className="container">
            <div className="home-section-heading text-center mx-auto">
              <span className="eyebrow">Shop your style</span>
              <h2>Explore Our Collections</h2>
              <p className="mx-auto">
                Discover versatile pieces designed to move with you from casual
                weekends to confident everyday moments.
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <article className="category-card">
                  <img src={fashionModel} alt="Modern streetwear collection" />
                  <div className="category-card-content">
                    <h3>Streetwear</h3>
                    <a href="/products">Shop collection →</a>
                  </div>
                </article>
              </div>
              <div className="col-md-4">
                <article className="category-card">
                  <img src={fashionHero} alt="Comfortable activewear collection" />
                  <div className="category-card-content">
                    <h3>Activewear</h3>
                    <a href="/products">Shop collection →</a>
                  </div>
                </article>
              </div>
              <div className="col-md-4">
                <article className="category-card">
                  <img src={storeImage} alt="Curated wardrobe essentials" />
                  <div className="category-card-content">
                    <h3>Essentials</h3>
                    <a href="/products">Shop collection →</a>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="home-section bg-white">
          <div className="container">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 home-section-heading">
              <div>
                <span className="eyebrow">Fresh arrivals</span>
                <h2>Featured Products</h2>
                <p>
                  A handpicked edit of the season&apos;s most wanted styles.
                </p>
              </div>
              <a className="btn btn-outline-dark rounded-pill px-4" href="/products">
                View all products
              </a>
            </div>

            <div className="row g-4">
              {products.map((product) => (
                <div className="col-sm-6 col-lg-3" key={product.name}>
                  <ProductCard {...product} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="story-section">
          <div className="row g-0 align-items-center">
            <div className="col-lg-6">
              <img src={storeImage} alt="PixelMart fashion store" />
            </div>
            <div className="col-lg-6">
              <div className="story-content">
                <span className="eyebrow">Our story</span>
                <h2>Style should feel as good as it looks.</h2>
                <p>
                  PixelMart brings together considered fabrics, modern silhouettes,
                  and everyday versatility. We make fashion easy to wear, easy to
                  love, and ready for every part of your life.
                </p>
                <a className="btn btn-danger" href="/about">
                  Discover our story
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="newsletter-section home-section">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <h2>Stay in the loop.</h2>
                <p className="mb-0">
                  Get first access to new drops, limited offers, and style
                  inspiration.
                </p>
              </div>
              <div className="col-lg-6">
                <form className="newsletter-form">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email address"
                    aria-label="Email address"
                  />
                  <button type="submit" className="btn btn-dark">
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Home