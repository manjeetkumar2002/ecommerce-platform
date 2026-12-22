import { Link } from 'react-router-dom'
import { formatPrice } from '../../data/products.js'

function ProductCard({ id, image, category, name, price, badge, onWishlist, wishlist }) {
  return (
    <article className="card product-card-home h-100">
      <div className="product-image">
        <img src={image} alt={name} />
        {badge && <span className="product-badge">{badge}</span>}
        {onWishlist && (
          <button
            type="button"
            className={`wishlist-button ${wishlist ? 'active' : ''}`}
            onClick={() => onWishlist(id)}
            aria-label={`Toggle ${name} wishlist`}
          >
            ♡
          </button>
        )}
      </div>
      <div className="card-body d-flex flex-column">
        <span className="product-category">{category}</span>
        <h3>{name}</h3>
        <div className="d-flex align-items-center justify-content-between mt-auto">
          <span className="price">{formatPrice(price)}</span>
          <Link className="btn btn-outline-dark" to={`/products/${id}`}>
            View
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProductCard