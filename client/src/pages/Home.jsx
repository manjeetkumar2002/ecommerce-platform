import '../assets/styles/home.css'
import ourStoryImage from '../assets/images/our-story.png'
import Hero from '../components/Home/Hero.jsx'
import ProductCard from '../components/product/ProductCard.jsx'
import TrendingProducts from '../components/product/TrendingProducts.jsx'
import { categories, products as productData } from '../data/products.js'

const featuredProducts = productData.slice(0, 4)

const featuredCategories = [
  ...categories.map((category) => ({
    name: category.name,
    image: category.image,
    alt: `${category.name} collection`,
  })),
  {
    name: 'Everyday Edit',
    image: productData[4].image,
    alt: 'Everyday fashion edit',
  },
  {
    name: 'New Arrivals',
    image: productData[5].image,
    alt: 'New fashion arrivals',
  },
]

function Home() {
  return (
    <div className="home-page">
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

            <div className="featured-category-grid">
              {featuredCategories.map((category) => (
                <article className="category-card" key={category.name}>
                  <img src={category.image} alt={category.alt} />
                  <div className="category-card-content">
                    <h3>{category.name}</h3>
                    <a href="/products">View more</a>
                  </div>
                </article>
              ))}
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
              {featuredProducts.map((product) => (
                <div className="col-sm-6 col-lg-3" key={product.name}>
                  <ProductCard {...product} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <TrendingProducts products={featuredProducts} />

        <section className="story-section">
          <div className="row g-0 align-items-center">
            <div className="col-lg-6">
              <img src={ourStoryImage} alt="PixelMart clothing and accessories collection" />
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
    </div>
  )
}

export default Home