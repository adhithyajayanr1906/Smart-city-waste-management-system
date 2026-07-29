import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Loader from '../components/common/Loader'
import '../styles/app.css'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldError, setFieldError] = useState('')
  const { login, user, loading, error, setError } = useAuth()
  
  const navigate = useNavigate()
  const location = useLocation()

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, navigate])

  // Handle expired token message
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    if (params.get('expired')) {
      setError('Your session has expired. Please sign in again.')
    }
  }, [location, setError])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFieldError('')
    setError(null)

    if (!email.trim() || !password.trim()) {
      setFieldError('Email and password are required.')
      return
    }

    try {
      await login(email.trim(), password)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      // Error is stored globally in AuthContext
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="glass-card auth-card">
        <div className="auth-brand">
          <div className="auth-logo">♻️</div>
          <h1 className="auth-title">EcoSync Portal</h1>
          <p className="auth-subtitle">Smart Waste Management System</p>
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
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="operator@ecosync.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.75rem' }}>
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <Loader size="small" color="#0b0f19" /> : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account? 
          <a href="/register" className="auth-link">Create Account</a>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
