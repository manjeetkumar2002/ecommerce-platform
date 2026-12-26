import '../assets/styles/auth.css'
import fashionModel from '../assets/images/fashion-model.jpg'
import {useDispatch,useSelector} from "react-redux"
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../features/auth/authThunk'
function Register() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {loading,error} = useSelector(state=>state.auth)
  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  
  const handleSubmit = async (e)=>{
    e.preventDefault()
    try {
      const result = await dispatch(registerUser({name,email,password}))
      console.log("Register successfull ",result)
      navigate("/")
    } catch (error) {
      console.log(error)
    }
  }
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
                onChange={(e)=>setName(e.target.value)}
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
                onChange={(e)=>setEmail(e.target.value)}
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
                onChange={(e)=>setPassword(e.target.value)}
              />
            </div>

            <button onClick={handleSubmit} type="submit" className="btn register-submit w-100">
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