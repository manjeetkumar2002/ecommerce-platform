import { useState } from 'react'
import ProductCard from './ProductCard.jsx'

function TrendingProducts({ products }) {
  const [startIndex, setStartIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const cycle = (nextDirection) => {
    setDirection(nextDirection)
    setStartIndex(
      (current) => (current + nextDirection + products.length) % products.length,
    )
  }

  const visibleProducts = Array.from(
    { length: Math.min(3, products.length) },
    (_, offset) => products[(startIndex + offset) % products.length],
  )

  return (
    <section className="home-section trending-products-section">
      <div className="container">
        <div className="d-flex justify-content-between align-items-end gap-3 home-section-heading">
          <div>
            <span className="eyebrow">Trending now</span>
            <h2>Trending Products</h2>
            <p>Popular pieces our community is loving right now.</p>
          </div>
        </div>

        <div className="trending-products-stage">
          <button
            type="button"
            className="trending-products-arrow trending-products-arrow-prev"
            onClick={() => cycle(-1)}
            aria-label="Show previous trending products"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div
            className={`row g-4 trending-products-carousel trending-products-carousel-${direction}`}
            key={`${startIndex}-${direction}`}
            aria-live="polite"
            aria-roledescription="carousel"
          >
            {visibleProducts.map((product) => (
              <div className="col-sm-6 col-lg-4" key={product.id}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>

          <button
            type="button"
            className="trending-products-arrow trending-products-arrow-next"
            onClick={() => cycle(1)}
            aria-label="Show next trending products"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default TrendingProducts
