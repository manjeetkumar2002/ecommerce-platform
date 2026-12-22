function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <h3>PixelMart</h3>
            <p>
              Modern fashion made for everyday movement, confidence, and
              effortless style.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h3>Shop</h3>
            <ul>
              <li><a href="/products">All Products</a></li>
              <li><a href="/categories">Categories</a></li>
              <li><a href="/products">New Arrivals</a></li>
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h3>Company</h3>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="/about">Our Story</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          <div className="col-lg-4">
            <h3>Customer Care</h3>
            <ul>
              <li><a href="/login">My Account</a></li>
              <li><a href="/orders">Track Order</a></li>
              <li><a href="/contact">Shipping & Returns</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom d-flex flex-column flex-sm-row justify-content-between gap-2">
          <span>&copy; 2026 PixelMart. All rights reserved.</span>
          <span>Style for every day.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer