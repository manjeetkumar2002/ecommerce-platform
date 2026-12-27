import { useTheme } from '../../context/useTheme.js'
import profileAvatar from '../../assets/images/profile-avatar.svg'
import { useDispatch } from 'react-redux'
import { logoutUser } from '../../features/auth/authThunk.js'
import { Link, useNavigate } from 'react-router-dom'
function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const handleLogout = ()=>{
    dispatch(logoutUser())
    navigate("/login")
  }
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

        .profile-dropdown-toggle {
          border: 2px solid transparent;
          border-radius: 50%;
          height: 2.7rem;
          padding: 0;
          transition: border-color 0.2s ease;
          width: 2.7rem;
        }

        .profile-dropdown-toggle:hover,
        .profile-dropdown-toggle:focus {
          border-color: #ff5a36;
          box-shadow: none;
        }

        .profile-dropdown-toggle::after {
          display: none;
        }

        .profile-avatar {
          border-radius: 50%;
          height: 100%;
          object-fit: cover;
          width: 100%;
        }

        .profile-dropdown-menu {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 0.85rem;
          box-shadow: 0 12px 35px rgba(25, 25, 25, 0.16);
          min-width: 11rem;
          padding: 0.45rem;
        }

        .profile-dropdown-menu .dropdown-item {
          border-radius: 0.55rem;
          color: var(--text);
          font-weight: 600;
          padding: 0.65rem 0.85rem;
        }

        .profile-dropdown-menu .dropdown-item:hover,
        .profile-dropdown-menu .dropdown-item:focus {
          background: var(--surface);
          color: #ff5a36;
        }

        .profile-dropdown-menu .dropdown-divider {
          border-color: var(--border);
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
              <div className="dropdown">
                <button
                  type="button"
                  className="btn profile-dropdown-toggle dropdown-toggle"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  aria-label="Open profile menu"
                >
                  <img
                    className="profile-avatar"
                    src={profileAvatar}
                    alt="User profile"
                  />
                </button>
                <ul className="dropdown-menu dropdown-menu-end profile-dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/profile">
                      Profile
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <button onClick={handleLogout} className="dropdown-item" >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar