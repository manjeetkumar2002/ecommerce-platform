import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/product/ProductCard.jsx'
import { getWishlist, removeFromWishlist } from '../services/userService.js'
import '../assets/styles/shop.css'

function Wishlist() {
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadWishlist = async () => {
      try {
        const response = await getWishlist()
        setWishlist(response.data.wishlist || [])
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Unable to load wishlist')
      } finally {
        setLoading(false)
      }
    }

    loadWishlist()
  }, [])

  const removeProduct = async (productId) => {
    setError('')

    try {
      await removeFromWishlist(productId)
      setWishlist((items) =>
        items.filter((product) => product._id !== productId)
      )
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to remove product')
    }
  }

  return (
    <div className="shop-page">
      <header className="page-hero"><div className="container"><h1>Your wishlist.</h1><p>All the pieces you are saving for later.</p></div></header>
      <main className="page-content">
        <div className="container">
          {error && <div className="alert alert-danger">{error}</div>}
          {loading ? (
            <div className="empty-state"><h2>Loading wishlist...</h2></div>
          ) : wishlist.length ? (
            <div className="row g-4">
              {wishlist.map((product) => (
                <div className="col-sm-6 col-lg-4" key={product._id}>
                  <ProductCard
                    id={product._id}
                    image={product.images?.[0]?.url || ''}
                    category={product.category || 'Product'}
                    name={product.name}
                    price={product.price}
                    wishlist
                    onWishlist={removeProduct}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state"><h2>Your wishlist is empty</h2><p>Save pieces you love and find them here.</p><Link className="primary-action text-decoration-none" to="/products">Explore products</Link></div>
          )}
        </div>
      </main>
    </div>
  )
}

export default Wishlist