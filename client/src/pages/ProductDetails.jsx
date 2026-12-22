import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import { formatPrice, products } from '../data/products.js'
import '../assets/styles/shop.css'

function ProductDetails() {
  const { productId } = useParams()
  const product = products.find((item) => item.id === productId) || products[0]
  const [size, setSize] = useState(product.sizes[0])
  const [color, setColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="shop-page">
      <Navbar />
      <main className="page-content">
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-4">
            <Link to="/products" className="text-decoration-none text-secondary">Products</Link>
            <span className="mx-2 text-secondary">/</span>
            <span>{product.name}</span>
          </nav>
          <div className="row g-5 align-items-start">
            <div className="col-lg-7">
              <img className="detail-image" src={product.image} alt={product.name} />
            </div>
            <div className="col-lg-5">
              <div className="detail-copy">
                <span className="eyebrow">{product.category}</span>
                <h1>{product.name}</h1>
                <p className="text-secondary mb-2">★★★★★ <span className="small">{product.rating} ({product.reviews} reviews)</span></p>
                <div className="detail-price">
                  {formatPrice(product.price)}
                  <del>{formatPrice(product.originalPrice)}</del>
                </div>
                <p className="mt-4 text-secondary">{product.description}</p>

                <p className="option-label">Color: <strong>{color}</strong></p>
                <div className="option-group">
                  {product.colors.map((item) => (
                    <button key={item} type="button" className={`option-button ${color === item ? 'active' : ''}`} onClick={() => setColor(item)}>{item}</button>
                  ))}
                </div>

                <p className="option-label">Size: <strong>{size}</strong></p>
                <div className="option-group">
                  {product.sizes.map((item) => (
                    <button key={item} type="button" className={`option-button ${size === item ? 'active' : ''}`} onClick={() => setSize(item)}>{item}</button>
                  ))}
                </div>

                <div className="d-flex align-items-center gap-3 mt-4">
                  <div className="quantity-control">
                    <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                    <span>{quantity}</span>
                    <button type="button" onClick={() => setQuantity(quantity + 1)}>+</button>
                  </div>
                  <Link className="primary-action text-decoration-none text-center flex-grow-1" to="/cart">Add to cart</Link>
                </div>
                <div className="mt-4 text-secondary small">
                  <p className="mb-2">✓ Free shipping on orders over $75</p>
                  <p className="mb-2">✓ 30-day easy returns</p>
                  <p>✓ Secure checkout</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default ProductDetails