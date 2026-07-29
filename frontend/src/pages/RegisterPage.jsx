import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Loader from '../components/common/Loader'
import '../styles/app.css'

const RegisterPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('CITIZEN')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  
  const [fieldError, setFieldError] = useState('')
  const { register, user, loading, error, setError } = useAuth()
  
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFieldError('')
    setError(null)

    if (!name.trim() || !email.trim() || !password.trim()) {
      setFieldError('Name, email, and password are required.')
      return
    }

    if (password.length < 6) {
      setFieldError('Password must be at least 6 characters.')
      return
    }

    try {
      await register(name.trim(), email.trim(), password, role, phone.trim(), address.trim(), city.trim())
      navigate('/dashboard', { replace: true })
    } catch (err) {}
  }

  return (
    <div className="auth-wrapper">
      <div className="glass-card auth-card" style={{ maxWidth: '480px' }}>
        <div className="auth-brand" style={{ marginBottom: '1.5rem' }}>
          <div className="auth-logo">♻️</div>
          <h1 className="auth-title">Register Account</h1>
          <p className="auth-subtitle">Join the Smart Waste Management network</p>
        </div>

        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            color: 'var(--status-danger)',
            padding: '0.75rem',
            borderRadius: '8px',
            fontSize: '0.85rem',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        {fieldError && (
          <div style={{
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            color: 'var(--status-warning)',
            padding: '0.75rem',
            borderRadius: '8px',
            fontSize: '0.85rem',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            {fieldError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Adhitya Jayan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="example@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select 
                className="form-input"
                style={{ appearance: 'none', background: 'rgba(255,255,255,0.03)', color: '#fff' }}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                disabled={loading}
              >
                <option value="CITIZEN" style={{ background: '#131b2e' }}>Citizen</option>
                <option value="OPERATOR" style={{ background: '#131b2e' }}>Operator</option>
                <option value="ADMIN" style={{ background: '#131b2e' }}>Administrator</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label className="form-label">City</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Ernakulam"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label">Address</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Street, Area details"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              disabled={loading}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <Loader size="small" color="#0b0f19" /> : 'Register'}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? 
          <a href="/login" className="auth-link">Sign In</a>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
