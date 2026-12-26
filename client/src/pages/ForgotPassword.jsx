import '../assets/styles/auth.css'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { forgetPassword } from '../features/auth/authThunk'
function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const dispatch = useDispatch()
  const handleSubmit = (event) => {
    event.preventDefault()
    dispatch(forgetPassword(email))
    setSubmitted(true)
  }

  return (
    <main className="auth-page auth-page--login d-flex align-items-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">
            <div className="card auth-card">
              <div className="card-body p-4 p-sm-5">
                <p className="auth-kicker text-center mb-2">PixelMart</p>
                <h2 className="text-center fw-bold mb-2">Forgot Password?</h2>
                <p className="text-center text-secondary mb-4">
                  Enter your email address and we&apos;ll help you reset your password.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="forgot-email" className="form-label fw-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="forgot-email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-danger w-100">
                    Reset Password
                  </button>

                  {submitted && (
                    <p className="text-success text-center mt-3 mb-0" aria-live="polite">
                      Password reset instructions have been sent to {email}.
                    </p>
                  )}
                </form>

                <p className="text-center mt-4 mb-0">
                  Remember your password? <Link to="/login">Back to login</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ForgotPassword
