import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  addAddress,
  deleteAddress,
  deleteProfile,
  getProfile,
  updateAddress,
} from '../services/userService.js'
import '../assets/styles/shop.css'

const emptyAddress = {
  street: '',
  city: '',
  state: '',
  zipcode: '',
  country: '',
}

function Profile() {
  const [user, setUser] = useState(null)
  const [address, setAddress] = useState(emptyAddress)
  const [addressId, setAddressId] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await getProfile()
        const profile = response.data.user
        const primaryAddress = Array.isArray(profile.address)
          ? profile.address[0]
          : profile.address

        setUser(profile)
        if (primaryAddress) {
          setAddress({
            street: primaryAddress.street || '',
            city: primaryAddress.city || '',
            state: primaryAddress.state || '',
            zipcode: primaryAddress.zipcode || '',
            country: primaryAddress.country || '',
          })
          setAddressId(primaryAddress._id || '')
        }
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Unable to load profile')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [])

  const handleAddressChange = (event) => {
    const { name, value } = event.target
    setAddress((current) => ({ ...current, [name]: value }))
  }

  const saveAddress = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      if (addressId) {
        await updateAddress(addressId, address)
      } else {
        await addAddress(address)
      }

      const response = await getProfile()
      const profile = response.data.user
      const primaryAddress = Array.isArray(profile.address)
        ? profile.address[0]
        : profile.address

      setUser(profile)
      setAddressId(primaryAddress?._id || '')
      setSuccess('Address saved successfully')
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to save address')
    } finally {
      setSaving(false)
    }
  }

  const removeAddress = async () => {
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      await deleteAddress(addressId || 'current')
      setAddress(emptyAddress)
      setAddressId('')
      setUser((current) => ({ ...current, address: [] }))
      setSuccess('Address deleted successfully')
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete address')
    } finally {
      setSaving(false)
    }
  }

  const removeAccount = async () => {
    if (!window.confirm('Delete your account permanently?')) return

    setSaving(true)
    setError('')

    try {
      await deleteProfile()
      window.location.href = '/login'
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete account')
      setSaving(false)
    }
  }

  return (
    <div className="shop-page">
      <main className="page-content"><div className="container">
        <h1 className="fw-bold mb-4">My account</h1>
        <div className="row g-4">
          <aside className="col-lg-3"><div className="account-sidebar"><Link className="active" to="/profile">Profile</Link><Link to="/orders">Orders</Link><Link to="/wishlist">Wishlist</Link><Link to="/login">Sign out</Link></div></aside>
          <div className="col-lg-9">
            {loading ? (
              <div className="account-card">Loading profile...</div>
            ) : (
              <>
                {error && <div className="alert alert-danger">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <section className="account-card mb-4">
                  <h2 className="h4 fw-bold">Personal information</h2>
                  <p className="text-secondary">Your account details from the server.</p>
                  <div className="row g-3 mt-2">
                    <div className="col-md-6"><label className="form-label">Full name</label><input className="form-control" value={user?.name || ''} readOnly /></div>
                    <div className="col-md-6"><label className="form-label">Email</label><input className="form-control" type="email" value={user?.email || ''} readOnly /></div>
                    <div className="col-md-6"><label className="form-label">Phone</label><input className="form-control" value={user?.phone || 'Not added'} readOnly /></div>
                    <div className="col-md-6"><label className="form-label">Role</label><input className="form-control" value={user?.role || ''} readOnly /></div>
                  </div>
                </section>

                <form className="account-card mb-4" onSubmit={saveAddress}>
                  <h2 className="h4 fw-bold">Delivery address</h2>
                  <p className="text-secondary">Add or update your default delivery address.</p>
                  <div className="row g-3 mt-2">
                    <div className="col-12"><label className="form-label">Street</label><input className="form-control" name="street" value={address.street} onChange={handleAddressChange} required /></div>
                    <div className="col-md-6"><label className="form-label">City</label><input className="form-control" name="city" value={address.city} onChange={handleAddressChange} required /></div>
                    <div className="col-md-6"><label className="form-label">State</label><input className="form-control" name="state" value={address.state} onChange={handleAddressChange} required /></div>
                    <div className="col-md-6"><label className="form-label">Zip code</label><input className="form-control" name="zipcode" value={address.zipcode} onChange={handleAddressChange} required /></div>
                    <div className="col-md-6"><label className="form-label">Country</label><input className="form-control" name="country" value={address.country} onChange={handleAddressChange} required /></div>
                  </div>
                  <button className="primary-action mt-4" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save address'}</button>
                  {addressId && <button className="btn btn-outline-danger mt-4 ms-3" type="button" onClick={removeAddress} disabled={saving}>Delete address</button>}
                </form>

                <section className="account-card">
                  <h2 className="h4 fw-bold text-danger">Delete account</h2>
                  <p className="text-secondary">This permanently deletes your account.</p>
                  <button className="btn btn-outline-danger" type="button" onClick={removeAccount} disabled={saving}>Delete account</button>
                </section>
              </>
            )}
          </div>
        </div>
      </div></main>
    </div>
  )
}

export default Profile