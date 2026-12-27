import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import About from './pages/About.jsx'
import Cart from './pages/Cart.jsx'
import Categories from './pages/Categories.jsx'
import Checkout from './pages/Checkout.jsx'
import Contact from './pages/Contact.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import NotFound from './pages/NotFound.jsx'
import Orders from './pages/Orders.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import Products from './pages/Products.jsx'
import Profile from './pages/Profile.jsx'
import Register from './pages/Register.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import Wishlist from './pages/Wishlist.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { isAuth } from './features/auth/authThunk.js'
import {useEffect} from "react"
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
function App() {
  const {isAuthenticated, loading} = useSelector(state=>state.auth)
  const dispatch = useDispatch()
  function checkAuth(){
    dispatch(isAuth())
  }
  useEffect(()=>{
    checkAuth()
  },[])

  if (loading) {
    return <div className="d-flex justify-content-center p-5">Loading...</div>
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={isAuthenticated ? <Home /> : <Navigate to="/login" replace />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:productId" element={<ProductDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={isAuthenticated ? <Cart /> : <Navigate to="/login" replace />} />
        <Route path="/checkout" element={isAuthenticated ? <Checkout /> : <Navigate to="/login" replace />} />
        <Route path="/wishlist" element={isAuthenticated ? <Wishlist /> : <Navigate to="/login" replace />} />
        <Route path="/orders" element={isAuthenticated ? <Orders /> : <Navigate to="/login" replace />} />
        <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" replace />} />
        <Route path="/register" element={isAuthenticated ?  <Navigate to="/" replace />:<Register /> } />
        <Route path="/login" element={isAuthenticated ?  <Navigate to="/" replace />:<Login />} />
        <Route path="/forgot-password" element={isAuthenticated ? <Navigate to="/" replace /> : <ForgotPassword />} />
        <Route path="/reset-password/:token" element={isAuthenticated ? <Navigate to="/" replace /> : <ResetPassword />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
