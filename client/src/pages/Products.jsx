import { useMemo, useState } from 'react'
import ProductCard from '../components/product/ProductCard.jsx'
import { products } from '../data/products.js'
import '../assets/styles/shop.css'

const PRODUCTS_PER_PAGE = 9

function Products() {
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const [search, setSearch] = useState('')
  const [wishlist, setWishlist] = useState([])
  const [page, setPage] = useState(1)

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const categoryMatches = category === 'All' || product.category === category
      const searchMatches = product.name.toLowerCase().includes(search.toLowerCase())
      return categoryMatches && searchMatches
    })

    return [...filtered].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'rating') return b.rating - a.rating
      return 0
    })
  }, [category, search, sort])

  const pageCount = Math.ceil(visibleProducts.length / PRODUCTS_PER_PAGE)
  const paginatedProducts = visibleProducts.slice(
    (page - 1) * PRODUCTS_PER_PAGE,
    page * PRODUCTS_PER_PAGE,
  )

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  return (
    <div className="shop-page">
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">The latest edit</span>
          <h1>Shop every look.</h1>
          <p>Thoughtful pieces for every day, selected for comfort, quality, and effortless style.</p>
        </div>
      </header>

      <main className="page-content">
        <div className="container">
          <div className="shop-toolbar">
            <div>
              <strong>{visibleProducts.length}</strong> products
            </div>
            <div className="d-flex flex-column flex-sm-row gap-2">
              <input
                className="form-control"
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value)
                  setPage(1)
                }}
                placeholder="Search products..."
                aria-label="Search products"
              />
              <select
                className="form-select"
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value)
                  setPage(1)
                }}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to high</option>
                <option value="price-high">Price: High to low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>
          </div>

          <div className="row g-4">
            <aside className="col-lg-3">
              <div className="filter-panel">
                <h2>Categories</h2>
                {['All', 'Streetwear', 'Activewear', 'Essentials', 'Accessories'].map((item) => (
                  <div className="form-check mb-2" key={item}>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="category"
                      id={`category-${item}`}
                      checked={category === item}
                      onChange={() => {
                        setCategory(item)
                        setPage(1)
                      }}
                    />
                    <label className="form-check-label" htmlFor={`category-${item}`}>{item}</label>
                  </div>
                ))}
              </div>
            </aside>

            <div className="col-lg-9">
              {visibleProducts.length ? (
                <div className="row g-4">
                  {paginatedProducts.map((product) => (
                    <div className="col-sm-6 col-xl-4" key={product.id}>
                      <ProductCard
                        {...product}
                        onWishlist={toggleWishlist}
                        wishlist={wishlist.includes(product.id)}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <h2>No products found</h2>
                  <p>Try a different search or category.</p>
                </div>
              )}

              {pageCount > 1 && (
                <nav className="product-pagination" aria-label="Product pages">
                  <ul className="pagination">
                    <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                      <button
                        type="button"
                        className="page-link"
                        onClick={() => setPage((current) => Math.max(1, current - 1))}
                        disabled={page === 1}
                        aria-label="Previous page"
                      >
                        Previous
                      </button>
                    </li>
                    {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                      <li
                        className={`page-item ${page === pageNumber ? 'active' : ''}`}
                        key={pageNumber}
                      >
                        <button
                          type="button"
                          className="page-link"
                          onClick={() => setPage(pageNumber)}
                          aria-current={page === pageNumber ? 'page' : undefined}
                          aria-label={`Page ${pageNumber}`}
                        >
                          {pageNumber}
                        </button>
                      </li>
                    ))}
                    <li className={`page-item ${page === pageCount ? 'disabled' : ''}`}>
                      <button
                        type="button"
                        className="page-link"
                        onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
                        disabled={page === pageCount}
                        aria-label="Next page"
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Products