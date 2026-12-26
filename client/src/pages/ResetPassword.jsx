import '../assets/styles/auth.css'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { resetPassword } from '../features/auth/authThunk'

function ResetPassword() {
  const { token } = useParams()
  const dispatch = useDispatch()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setSubmitting(true)
    try {
      const result = await dispatch(resetPassword({ token, password })).unwrap()
      setSuccess(result.message)
      setPassword('')
      setConfirmPassword('')
    } catch (message) {
      setError(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="auth-page auth-page--login d-flex align-items-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">
            <div className="card auth-card">
              <div className="card-body p-4 p-sm-5">
                <p className="auth-kicker text-center mb-2">PixelMart</p>
                <h2 className="text-center fw-bold mb-2">Reset Password</h2>
                <p className="text-center text-secondary mb-4">
                  Enter your new password below.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="new-password" className="form-label fw-semibold">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="new-password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="confirm-password" className="form-label fw-semibold">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="confirm-password"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-danger w-100"
                    disabled={submitting}
                  >
                    {submitting ? 'Resetting...' : 'Reset Password'}
                  </button>

                  {error && (
                    <p className="text-danger text-center mt-3 mb-0" role="alert">
                      {error}
                    </p>
                  )}
                  {success && (
                    <p className="text-success text-center mt-3 mb-0" role="status">
                      {success}
                    </p>
                  )}
                </form>

                <p className="text-center mt-4 mb-0">
                  <Link to="/login">Back to login</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ResetPassword
