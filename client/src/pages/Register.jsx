import '../assets/styles/auth.css'
import fashionModel from '../assets/images/fashion-model.jpg'

function Register() {
  return (
    <main className="register-split-page">
      <section className="register-form-panel">
        <a className="register-brand" href="/">
          <span className="register-brand-mark">PM</span>
          <span>PixelMart</span>
        </a>

        <div className="register-form-wrap">
          <p className="register-eyebrow">Join PixelMart</p>
          <h1>Sign Up</h1>
          <p className="register-subtitle">
            Join us today and start shopping!
          </p>

          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Full name
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="Enter your full name"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter your email"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                placeholder="Create a password"
              />
            </div>

            <button type="submit" className="btn register-submit w-100">
              Sign Up
            </button>
          </form>

          <div className="register-divider">
            <span>or</span>
          </div>

          <button type="button" className="btn register-google w-100">
            <span className="google-letter">G</span>
            Sign up with Google
          </button>

          <p className="register-login">
            Have an account already? <a href="/login">Sign in</a>
          </p>
        </div>
      </section>

      <section className="register-image-panel">
        <img src={fashionModel} alt="Fashion model wearing a modern outfit" />
        <div className="register-image-overlay"></div>
        <blockquote className="register-testimonial">
          <p>
            “The collection is fresh, the quality is excellent, and every piece
            makes getting dressed feel effortless.”
          </p>
          <footer>— Maya Shah, PixelMart Customer</footer>
        </blockquote>
      </section>
    </main>
  )
}

export default Register