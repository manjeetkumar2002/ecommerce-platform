import { useMemo, useState } from 'react'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import ProductCard from '../components/product/ProductCard.jsx'
import { products } from '../data/products.js'
import '../assets/styles/shop.css'

function Products() {
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const [search, setSearch] = useState('')
  const [wishlist, setWishlist] = useState([])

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

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  return (
    <div className="shop-page">
      <Navbar />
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
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
              />
              <select className="form-select" value={sort} onChange={(event) => setSort(event.target.value)}>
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
                      onChange={() => setCategory(item)}
                    />
                    <label className="form-check-label" htmlFor={`category-${item}`}>{item}</label>
                  </div>
                ))}
              </div>
            </aside>

            <div className="col-lg-9">
              {visibleProducts.length ? (
                <div className="row g-4">
                  {visibleProducts.map((product) => (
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
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Products