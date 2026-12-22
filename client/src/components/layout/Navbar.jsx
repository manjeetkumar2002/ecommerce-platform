import { useTheme } from '../../context/useTheme.js'

function Navbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <style>{`
        .pixelmart-navbar {
          background: var(--surface);
          border-bottom: 1px solid var(--border);
        }

        .pixelmart-navbar .navbar-brand,
        .pixelmart-navbar .nav-link {
          color: var(--text);
        }

        .pixelmart-navbar .nav-link.active,
        .pixelmart-navbar .nav-link:hover {
          color: #ff5a36;
        }

        .pixelmart-navbar .btn-outline-dark {
          border-color: var(--text);
          color: var(--text);
        }

        .pixelmart-navbar .btn-outline-dark:hover {
          background: var(--text);
          color: var(--surface);
        }

        .pixelmart-navbar .btn-danger {
          background: #ff5a36;
          border-color: #ff5a36;
        }

        .pixelmart-navbar .btn-danger:hover {
          background: #d94a2e;
          border-color: #c43f27;
        }

        .theme-toggle {
          border: 1px solid var(--border);
          border-radius: 999px;
          color: var(--text);
          font-size: 1.1rem;
          height: 2.4rem;
          line-height: 1;
          padding: 0;
          width: 2.4rem;
        }

        .theme-toggle:hover {
          background: var(--text);
          color: var(--surface);
        }
      `}</style>

      <nav className="navbar navbar-expand-lg navbar-light pixelmart-navbar shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold" href="/">
            PixelMart
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="/">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/products">
                Products
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/categories">
                Categories
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/about">
                About
              </a>
            </li>
            </ul>

            <form className="d-flex me-lg-3 mb-3 mb-lg-0" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search products"
                aria-label="Search"
              />
              <button className="btn btn-outline-dark" type="submit">
                Search
              </button>
            </form>

            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="btn theme-toggle"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              >
                {theme === 'light' ? '☾' : '☀'}
              </button>
              <a className="btn btn-outline-dark" href="/cart">
                Cart
              </a>
              <a className="btn btn-outline-dark" href="/login">
                Login
              </a>
              <a className="btn btn-danger" href="/register">
                Register
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar