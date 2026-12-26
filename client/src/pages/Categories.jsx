import { Link } from 'react-router-dom'
import { categories } from '../data/products.js'
import '../assets/styles/shop.css'

function Categories() {
  return (
    <div className="shop-page">
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Find your style</span>
          <h1>Shop by category.</h1>
          <p>Curated collections for every mood, moment, and part of your day.</p>
        </div>
      </header>
      <main className="page-content">
        <div className="container">
          <div className="row g-4">
            {categories.map((category) => (
              <div className="col-md-6" key={category.name}>
                <Link to="/products" className="category-grid-card d-block text-decoration-none">
                  <img src={category.image} alt={category.name} />
                  <div><h2>{category.name}</h2><span>{category.count} pieces · Shop now →</span></div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Categories
