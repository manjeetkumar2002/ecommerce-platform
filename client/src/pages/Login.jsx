import '../assets/styles/auth.css'
import { loginUser } from '../features/auth/authThunk'
import {useDispatch,useSelector} from "react-redux"
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {loading,error} = useSelector(state=>state.auth)
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  
  const handleSubmit = async (e)=>{
    e.preventDefault()
    try {
      const result = await dispatch(loginUser({email,password}))
      console.log("Login successfull ",result)
      navigate("/")
    } catch (error) {
      console.log(error)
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
                <h2 className="text-center fw-bold mb-2">Welcome Back</h2>
                <p className="text-center text-secondary mb-4">
                  Sign in to continue your shopping journey.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="Enter your email"
                      onChange={(e)=>setEmail(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label fw-semibold">
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      placeholder="Enter your password"
                      onChange={(e)=>setPassword(e.target.value)}
                    />
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="rememberMe"
                      />
                      <label htmlFor="rememberMe" className="form-check-label">
                        Remember me
                      </label>
                    </div>
                    <Link to="/forgot-password">Forgot password?</Link>
                  </div>

                  <button disabled={loading} type="submit" className="btn btn-danger w-100">
                     {loading ? "Logging in..." : "Login"}
                  </button>
                   {error && <p className='text-danger'>{error}</p>}
                </form>

                <p className="text-center mt-4 mb-0">
                  Don&apos;t have an account? <a href="/register">Register</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Login