import React, { useState, useEffect } from 'react'
import Layout from '../components/layout/Layout'
import driverService from '../services/driverService'
import Loader from '../components/common/Loader'
import { PlusCircle, Search, RefreshCw, Star, Trash2, X } from 'lucide-react'

const DriversPage = () => {
  const [drivers, setDrivers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const [form, setForm] = useState({
    name: '',
    licenseNumber: '',
    phone: '',
    vehicleType: 'HEAVY_TRUCK'
  })

  const fetchDrivers = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await driverService.getDrivers()
      setDrivers(data)
    } catch (err) {
      setError("Failed to fetch drivers catalog.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDrivers()
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleRegisterDriver = async (e) => {
    e.preventDefault()
    try {
      await driverService.createDriver(form)
      setIsModalOpen(false)
      setForm({
        name: '',
        licenseNumber: '',
        phone: '',
        vehicleType: 'HEAVY_TRUCK'
      })
      fetchDrivers()
    } catch (err) {
      alert("Registration failed: " + (err.response?.data?.message || err.message))
    }
  }

  const handleDeleteDriver = async (id) => {
    if (window.confirm("Are you sure you want to remove this driver from the fleet?")) {
      try {
        await driverService.deleteDriver(id)
        fetchDrivers()
      } catch (err) {
        alert("Deletion failed.")
      }
    }
  }

  const filteredDrivers = drivers.filter(drv => 
    drv.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    drv.licenseNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    drv.phone?.includes(searchTerm)
  )

  return (
    <Layout title="Drivers Directory">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: '700' }}>Fleet Drivers Log</h1>
          <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Manage staff profiles, route allocations, licensing records, and driver feedback.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={fetchDrivers} className="btn-logout" style={{ width: 'auto', display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem' }}>
            <RefreshCw size={16} />
            <span>Sync</span>
          </button>
          <button onClick={() => setIsModalOpen(true)} className="btn-primary" style={{ width: 'auto', display: 'flex', gap: '0.5rem', padding: '0.5rem 1.25rem' }}>
            <PlusCircle size={18} />
            <span>Register Driver</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', maxWidth: '400px' }}>
        <div className="search-bar" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', padding: '0.5rem 1rem', border: '1px solid var(--border-glass)', borderRadius: '8px', background: 'rgba(255,255,255,0.02)' }}>
          <Search size={18} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search by driver name, license, phone..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ background: 'none', border: 'none', outline: 'none', color: '#fff', width: '100%' }}
          />
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', height: '40vh', alignItems: 'center', justifyContent: 'center' }}>
          <Loader text="Loading operator fleet logs..." />
        </div>
      ) : error ? (
        <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--status-danger)', margin: 0 }}>{error}</p>
          <button className="btn-primary" onClick={fetchDrivers} style={{ marginTop: '1rem', width: 'auto' }}>Retry</button>
        </div>
      ) : (
        <div className="glass-card">
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Driver Name</th>
                  <th>License Number</th>
                  <th>Contact Phone</th>
                  <th>Vehicle Specialist</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDrivers.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ height: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No active driver profiles registered.
                    </td>
                  </tr>
                ) : (
                  filteredDrivers.map((drv) => (
                    <tr key={drv.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                      <td style={{ fontWeight: '600' }}>{drv.name}</td>
                      <td style={{ fontFamily: 'monospace' }}>{drv.licenseNumber}</td>
                      <td>{drv.phone}</td>
                      <td>{drv.vehicleType ? drv.vehicleType.replace('_', ' ') : 'HEAVY TRUCK'}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#ffb300' }}>
                          <Star size={16} fill="#ffb300" />
                          <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>{drv.rating ? drv.rating.toFixed(1) : '5.0'}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`status-pill ${
                          drv.status === 'AVAILABLE' ? 'success' : drv.status === 'ON_ROUTE' ? 'info' : 'warning'
                        }`}>
                          {drv.status ? drv.status.replace('_', ' ') : 'AVAILABLE'}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button 
                          onClick={() => handleDeleteDriver(drv.id)} 
                          className="btn-logout" 
                          style={{ padding: '0.35rem 0.6rem', width: 'auto', border: '1px solid var(--status-danger)', color: 'var(--status-danger)' }}
                          title="Unregister Driver"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- ADD NEW DRIVER MODAL --- */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '2rem', border: '1px solid var(--border-glass)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Register Fleet Driver</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleRegisterDriver} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Driver Full Name</label>
                <input type="text" name="name" value={form.name} onChange={handleInputChange} required placeholder="e.g. Anand Kumar" style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>License Number</label>
                <input type="text" name="licenseNumber" value={form.licenseNumber} onChange={handleInputChange} required placeholder="e.g. DL-14202300098" style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Phone Number</label>
                <input type="text" name="phone" value={form.phone} onChange={handleInputChange} required placeholder="e.g. 9876543210" style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Vehicle Specialist Type</label>
                <select name="vehicleType" value={form.vehicleType} onChange={handleInputChange} style={{ width: '100%', padding: '0.6rem', background: 'rgba(5, 10, 20, 0.95)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }}>
                  <option value="HEAVY_TRUCK">Heavy Compactor Truck</option>
                  <option value="COMPACTOR">Standard Compactor</option>
                  <option value="MINI_DUMPER">Mini Dumper</option>
                  <option value="RECYCLING_LOADER">Recycling Loader</option>
                </select>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Register Driver profile</button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  )
}

export default DriversPage
