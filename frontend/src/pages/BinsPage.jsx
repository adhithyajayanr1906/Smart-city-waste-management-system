import React, { useState, useEffect } from 'react'
import Layout from '../components/layout/Layout'
import binService from '../services/binService'
import Loader from '../components/common/Loader'
import { PlusCircle, Search, RefreshCw, Trash2, Edit2, Zap, X } from 'lucide-react'

const BinsPage = () => {
  const [bins, setBins] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  
  // Show / Hide Modal
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSimulationOpen, setIsSimulationOpen] = useState(false)
  const [selectedBin, setSelectedBin] = useState(null)
  
  // Form states
  const [form, setForm] = useState({
    binCode: '',
    name: '',
    type: 'SMART',
    capacityLiters: 120,
    area: '',
    city: '',
    latitude: 9.9816,
    longitude: 76.2625
  })
  
  // Simulation level state
  const [simLevel, setSimLevel] = useState(50)

  const fetchBins = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await binService.getBins()
      setBins(data)
    } catch (err) {
      setError("Failed to fetch bins from server.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBins()
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: name === 'capacityLiters' || name === 'latitude' || name === 'longitude' ? parseFloat(value) : value
    }))
  }

  const handleCreateBin = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        binCode: form.binCode,
        name: form.name,
        type: form.type,
        capacityLiters: form.capacityLiters,
        area: form.area,
        city: form.city,
        location: [form.longitude, form.latitude]
      }
      await binService.createBin(payload)
      setIsModalOpen(false)
      // Reset form
      setForm({
        binCode: '',
        name: '',
        type: 'SMART',
        capacityLiters: 120,
        area: '',
        city: '',
        latitude: 9.9816,
        longitude: 76.2625
      })
      fetchBins()
    } catch (err) {
      alert("Error adding smart bin: " + (err.response?.data?.message || err.message))
    }
  }

  const handleDeleteBin = async (id) => {
    if (window.confirm("Are you sure you want to decommission this bin?")) {
      try {
        await binService.deleteBin(id)
        fetchBins()
      } catch (err) {
        alert("Error decommissioning bin.")
      }
    }
  }

  const handleSimulateFill = async () => {
    if (!selectedBin) return
    try {
      await binService.updateFillLevel(selectedBin.id, simLevel)
      setIsSimulationOpen(false)
      setSelectedBin(null)
      fetchBins()
    } catch (err) {
      alert("Error simulating fill level: " + (err.response?.data?.message || err.message))
    }
  }

  const filteredBins = bins.filter(bin => 
    bin.binCode?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    bin.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bin.area?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bin.city?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <Layout title="Smart Waste Bins">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: '700' }}>Smart Bin Network</h1>
          <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Monitor and configure IoT fill level sensors and dispatch routes
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={fetchBins} className="btn-logout" style={{ width: 'auto', display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem' }}>
            <RefreshCw size={16} />
            <span>Sync</span>
          </button>
          <button onClick={() => setIsModalOpen(true)} className="btn-primary" style={{ width: 'auto', display: 'flex', gap: '0.5rem', padding: '0.5rem 1.25rem' }}>
            <PlusCircle size={18} />
            <span>Add New Bin</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', maxWidth: '400px' }}>
        <div className="search-bar" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', padding: '0.5rem 1rem', border: '1px solid var(--border-glass)', borderRadius: '8px', background: 'rgba(255,255,255,0.02)' }}>
          <Search size={18} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search by code, location, area..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ background: 'none', border: 'none', outline: 'none', color: '#fff', width: '100%' }}
          />
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', height: '40vh', alignItems: 'center', justifyContent: 'center' }}>
          <Loader text="Fetching active IoT nodes..." />
        </div>
      ) : error ? (
        <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--status-danger)', margin: 0 }}>{error}</p>
          <button className="btn-primary" onClick={fetchBins} style={{ marginTop: '1rem', width: 'auto' }}>Retry</button>
        </div>
      ) : (
        <div className="glass-card">
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Bin Code</th>
                  <th>Location Name</th>
                  <th>Type</th>
                  <th>Capacity</th>
                  <th>Coordinates</th>
                  <th>Fill Level</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBins.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ textHeight: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No bins found matching description.
                    </td>
                  </tr>
                ) : (
                  filteredBins.map((bin) => (
                    <tr key={bin.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                      <td style={{ fontWeight: '600' }}>{bin.binCode}</td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span>{bin.name}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{bin.area}, {bin.city}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`status-pill ${bin.type === 'SMART' ? 'info' : 'primary'}`} style={{ fontSize: '0.7rem' }}>{bin.type}</span>
                      </td>
                      <td>{bin.capacityLiters} L</td>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>
                        {bin.location ? `${bin.location[1].toFixed(4)}, ${bin.location[0].toFixed(4)}` : 'N/A'}
                      </td>
                      <td style={{ width: '180px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <span style={{ fontWeight: '700', fontSize: '0.85rem', width: '32px' }}>{Math.round(bin.currentFillLevel)}%</span>
                          <div className="fill-level-outer" style={{ margin: 0, flex: 1 }}>
                            <div 
                              className="fill-level-inner" 
                              style={{ 
                                width: `${Math.min(100, Math.max(0, bin.currentFillLevel))}%`, 
                                background: bin.currentFillLevel >= 80 ? 'var(--status-danger)' : bin.currentFillLevel >= 50 ? 'var(--status-warning)' : 'var(--status-active)'
                              }}
                            />
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`status-pill ${bin.status === 'ACTIVE' ? 'success' : 'danger'}`}>
                          {bin.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          <button 
                            onClick={() => { setSelectedBin(bin); setSimLevel(Math.round(bin.currentFillLevel)); setIsSimulationOpen(true); }}
                            className="btn-primary" 
                            title="Simulate Telemetry"
                            style={{ padding: '0.35rem 0.6rem', width: 'auto', background: 'linear-gradient(135rem, #f59e0b, #d97706)' }}
                          >
                            <Zap size={14} />
                          </button>
                          <button 
                            onClick={() => handleDeleteBin(bin.id)} 
                            className="btn-logout" 
                            title="Decommission"
                            style={{ padding: '0.35rem 0.6rem', width: 'auto', border: '1px solid var(--status-danger)', color: 'var(--status-danger)' }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- ADD NEW BIN MODAL --- */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '500px', padding: '2rem', border: '1px solid var(--border-glass)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Add Smart Waste Bin</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleCreateBin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Bin Code</label>
                  <input type="text" name="binCode" value={form.binCode} onChange={handleInputChange} required placeholder="BIN-501" style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Capacity (Liters)</label>
                  <input type="number" name="capacityLiters" value={form.capacityLiters} onChange={handleInputChange} required style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Location Name</label>
                <input type="text" name="name" value={form.name} onChange={handleInputChange} required placeholder="e.g. Park Gate Central" style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Type</label>
                  <select name="type" value={form.type} onChange={handleInputChange} style={{ width: '100%', padding: '0.6rem', background: 'rgba(5, 10, 20, 0.95)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }}>
                    <option value="SMART">Smart (IoT Telemetry)</option>
                    <option value="MUNICIPAL">Municipal (Standard)</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Area Neighborhood</label>
                  <input type="text" name="area" value={form.area} onChange={handleInputChange} required placeholder="Downtown" style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>City</label>
                  <input type="text" name="city" value={form.city} onChange={handleInputChange} required placeholder="Ernakulam" style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Latitude / Longitude</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input type="number" step="any" name="latitude" value={form.latitude} onChange={handleInputChange} placeholder="Lat" style={{ width: '50%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
                    <input type="number" step="any" name="longitude" value={form.longitude} onChange={handleInputChange} placeholder="Lng" style={{ width: '50%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} />
                  </div>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Create Smart Node</button>
            </form>
          </div>
        </div>
      )}

      {/* --- IoT SIMULATION MODAL --- */}
      {isSimulationOpen && selectedBin && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '2rem', border: '1px solid var(--border-glass)', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>IoT Sensor Level Simulation</h2>
              <button onClick={() => { setIsSimulationOpen(false); setSelectedBin(null); }} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Manually override the telemetric fill status for node: <strong style={{ color: '#fff' }}>{selectedBin.binCode}</strong>
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
              <div>
                <span style={{ fontSize: '2.5rem', fontWeight: '800', background: 'linear-gradient(135deg, #38bdf8, #0284c7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {simLevel}%
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Selected Waste Height</span>
              </div>

              <input 
                type="range" 
                min="0" 
                max="100" 
                value={simLevel} 
                onChange={(e) => setSimLevel(parseInt(e.target.value))} 
                style={{ width: '100%', cursor: 'pointer' }}
              />

              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                <button type="button" onClick={() => setSimLevel(0)} className="btn-logout" style={{ width: 'auto', padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>0% (Empty)</button>
                <button type="button" onClick={() => setSimLevel(50)} className="btn-logout" style={{ width: 'auto', padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>50%</button>
                <button type="button" onClick={() => setSimLevel(95)} className="btn-logout" style={{ width: 'auto', padding: '0.4rem 0.8rem', fontSize: '0.8rem', border: '1px solid var(--status-danger)', color: 'var(--status-danger)' }}>95% (Full)</button>
              </div>
            </div>

            <button onClick={handleSimulateFill} className="btn-primary" style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', alignItems: 'center' }}>
              <Zap size={16} />
              <span>Broadcast Telemetry</span>
            </button>
          </div>
        </div>
      )}
    </Layout>
  )
}

export default BinsPage
