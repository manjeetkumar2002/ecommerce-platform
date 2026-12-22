function ProductCard({ image, category, name, price }) {
  return (
    <article className="card product-card-home h-100">
      <div className="product-image">
        <img src={image} alt={name} />
      </div>
      <div className="card-body d-flex flex-column">
        <span className="product-category">{category}</span>
        <h3>{name}</h3>
        <div className="d-flex align-items-center justify-content-between mt-auto">
          <span className="price">{price}</span>
          <a className="btn btn-outline-dark" href="/products">
            View
          </a>
        </div>
      </div>
    </article>
  )
}

export default ProductCard