import React, { useState, useEffect } from 'react'
import Layout from '../components/layout/Layout'
import truckService from '../services/truckService'
import Loader from '../components/common/Loader'
import { PlusCircle, Search, RefreshCw, Trash2, X } from 'lucide-react'

const TrucksPage = () => {
  const [trucks, setTrucks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const [form, setForm] = useState({
    truckNumber: '',
    model: '',
    capacityKg: 3500,
    fuelType: 'DIESEL'
  })

  const fetchTrucks = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await truckService.getTrucks()
      setTrucks(data)
    } catch (err) {
      setError("Failed to fetch vehicles collection database.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTrucks()
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: name === 'capacityKg' ? parseFloat(value) : value
    }))
  }

  const handleAddTruck = async (e) => {
    e.preventDefault()
    try {
      await truckService.createTruck(form)
      setIsModalOpen(false)
      setForm({
        truckNumber: '',
        model: '',
        capacityKg: 3500,
        fuelType: 'DIESEL'
      })
      fetchTrucks()
    } catch (err) {
      alert("Error adding vehicle: " + (err.response?.data?.message || err.message))
    }
  }

  const handleDeleteTruck = async (id) => {
    if (window.confirm("Are you sure you want to decommission this vehicle?")) {
      try {
        await truckService.deleteTruck(id)
        fetchTrucks()
      } catch (err) {
        alert("Deletion failed.")
      }
    }
  }

  const filteredTrucks = trucks.filter(trk => 
    trk.truckNumber?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    trk.model?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trk.fuelType?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <Layout title="Garbage Trucks Fleet">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: '700' }}>Active Fleet Trucks</h1>
          <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Monitor truck numbers, payload capacity limits, fuel specifications, and vehicle maintenance status.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={fetchTrucks} className="btn-logout" style={{ width: 'auto', display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem' }}>
            <RefreshCw size={16} />
            <span>Sync</span>
          </button>
          <button onClick={() => setIsModalOpen(true)} className="btn-primary" style={{ width: 'auto', display: 'flex', gap: '0.5rem', padding: '0.5rem 1.25rem' }}>
            <PlusCircle size={18} />
            <span>Add Truck</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', maxWidth: '400px' }}>
        <div className="search-bar" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', padding: '0.5rem 1rem', border: '1px solid var(--border-glass)', borderRadius: '8px', background: 'rgba(255,255,255,0.02)' }}>
          <Search size={18} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search by truck number, model, fuel..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ background: 'none', border: 'none', outline: 'none', color: '#fff', width: '100%' }}
          />
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', height: '40vh', alignItems: 'center', justifyContent: 'center' }}>
          <Loader text="Accessing vehicle diagnostic registers..." />
        </div>
      ) : error ? (
        <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--status-danger)', margin: 0 }}>{error}</p>
          <button className="btn-primary" onClick={fetchTrucks} style={{ marginTop: '1rem', width: 'auto' }}>Retry</button>
        </div>
      ) : (
        <div className="glass-card">
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Vehicle Number</th>
                  <th>Model / Build</th>
                  <th>Payload Limit (KG)</th>
                  <th>Propulsion Fuel</th>
                  <th>Maintenance Log</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTrucks.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ height: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No fleet trucks registered yet.
                    </td>
                  </tr>
                ) : (
                  filteredTrucks.map((trk) => (
                    <tr key={trk.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                      <td style={{ fontWeight: '600', fontFamily: 'monospace' }}>{trk.truckNumber}</td>
                      <td>{trk.model}</td>
                      <td>{trk.capacityKg ? trk.capacityKg.toLocaleString() : '3,500'} kg</td>
                      <td>
                        <span style={{ 
                          fontSize: '0.8rem', 
                          fontWeight: '600', 
                          color: trk.fuelType === 'ELECTRIC' ? 'var(--status-active)' : trk.fuelType === 'CNG' ? 'var(--status-info)' : 'var(--text-muted)'
                        }}>
                          {trk.fuelType || 'DIESEL'}
                        </span>
                      </td>
                      <td>{trk.lastMaintenanceAt ? new Date(trk.lastMaintenanceAt).toLocaleDateString() : 'No Schedule'}</td>
                      <td>
                        <span className={`status-pill ${
                          trk.status === 'ACTIVE' ? 'success' : trk.status === 'IN_MAINTENANCE' ? 'warning' : 'danger'
                        }`}>
                          {trk.status ? trk.status.replace('_', ' ') : 'ACTIVE'}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button 
                          onClick={() => handleDeleteTruck(trk.id)} 
                          className="btn-logout" 
                          style={{ padding: '0.35rem 0.6rem', width: 'auto', border: '1px solid var(--status-danger)', color: 'var(--status-danger)' }}
                          title="Decommission vehicle"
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

      {/* --- ADD NEW TRUCK MODAL --- */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '2rem', border: '1px solid var(--border-glass)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Register Fleet Vehicle</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleAddTruck} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Truck Registration Number</label>
                <input type="text" name="truckNumber" value={form.truckNumber} onChange={handleInputChange} required placeholder="e.g. KL-07-CD-9012" style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Model / Build Manufacturer</label>
                <input type="text" name="model" value={form.model} onChange={handleInputChange} required placeholder="e.g. Tata Ultra T.7" style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Payload Limit (kg)</label>
                  <input type="number" name="capacityKg" value={form.capacityKg} onChange={handleInputChange} required style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Fuel / Propulsion Type</label>
                  <select name="fuelType" value={form.fuelType} onChange={handleInputChange} style={{ width: '100%', padding: '0.6rem', background: 'rgba(5, 10, 20, 0.95)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }}>
                    <option value="DIESEL">Diesel</option>
                    <option value="CNG">Compressed Natural Gas (CNG)</option>
                    <option value="ELECTRIC">Electric Drive (BEV)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Add active truck to fleet</button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  )
}

export default TrucksPage
