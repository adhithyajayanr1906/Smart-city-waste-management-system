import React, { useState, useEffect } from 'react'
import Layout from '../components/layout/Layout'
import complaintService from '../services/complaintService'
import driverService from '../services/driverService'
import { useAuth } from '../contexts/AuthContext'
import Loader from '../components/common/Loader'
import { PlusCircle, Search, RefreshCw, X, CheckSquare, UserPlus } from 'lucide-react'

const ComplaintsPage = () => {
  const { user } = useAuth()
  const [complaints, setComplaints] = useState([])
  const [drivers, setDrivers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  
  // Modals state
  const [isFileModalOpen, setIsFileModalOpen] = useState(false)
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false)
  const [isResolveModalOpen, setIsResolveModalOpen] = useState(false)
  const [selectedComplaint, setSelectedComplaint] = useState(null)
  
  // Forms state
  const [complaintForm, setComplaintForm] = useState({
    title: '',
    description: '',
    category: 'OVERFLOW',
    priority: 'MEDIUM'
  })
  const [selectedDriverId, setSelectedDriverId] = useState('')
  const [resolutionDetails, setResolutionDetails] = useState('')

  const fetchComplaints = async () => {
    setLoading(true)
    setError(null)
    try {
      let data = []
      if (user.role === 'CITIZEN') {
        // Fetch only complaints filed by this citizen
        data = await complaintService.getComplaintsByUser(user.id)
      } else {
        // Admins and Drivers fetch all to display or filter
        data = await complaintService.getComplaints()
      }
      setComplaints(data)
    } catch (err) {
      setError("Failed to load trouble tickets collection.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchDrivers = async () => {
    try {
      const data = await driverService.getDrivers()
      setDrivers(data.filter(d => d.status === 'AVAILABLE'))
      if (data.length > 0) {
        setSelectedDriverId(data[0].id)
      }
    } catch (err) {
      console.error("Could not fetch drivers for assignment dropdown", err)
    }
  }

  useEffect(() => {
    fetchComplaints()
    if (user.role === 'ADMIN' || user.role === 'OPERATOR') {
      fetchDrivers()
    }
  }, [user])

  const handleComplaintSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...complaintForm,
        userId: user.id
      }
      await complaintService.createComplaint(payload)
      setIsFileModalOpen(false)
      setComplaintForm({
        title: '',
        description: '',
        category: 'OVERFLOW',
        priority: 'MEDIUM'
      })
      fetchComplaints()
    } catch (err) {
      alert("Error raising complaint: " + (err.response?.data?.message || err.message))
    }
  }

  const handleAssignDriver = async (e) => {
    e.preventDefault()
    if (!selectedComplaint || !selectedDriverId) return
    try {
      await complaintService.assignDriver(selectedComplaint.id, selectedDriverId)
      setIsAssignModalOpen(false)
      setSelectedComplaint(null)
      fetchComplaints()
    } catch (err) {
      alert("Assignment failed: " + (err.response?.data?.message || err.message))
    }
  }

  const handleResolveComplaint = async (e) => {
    e.preventDefault()
    if (!selectedComplaint) return
    try {
      await complaintService.resolveComplaint(selectedComplaint.id, resolutionDetails)
      setIsResolveModalOpen(false)
      setResolutionDetails('')
      setSelectedComplaint(null)
      fetchComplaints()
    } catch (err) {
      alert("Resolution submission failed: " + (err.response?.data?.message || err.message))
    }
  }

  // Drivers only see complaints assigned to them, or all open ones for dynamic intake
  const displayedComplaints = complaints.filter(comp => {
    const matchesSearch = 
      comp.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      comp.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comp.category?.toLowerCase().includes(searchTerm.toLowerCase());
      
    if (user.role === 'DRIVER') {
      // Show open complaints or assigned to this driver name/id
      return matchesSearch && (comp.assignedDriverId === user.id || comp.assignedDriverId === null || comp.status === 'OPEN');
    }
    return matchesSearch;
  })

  return (
    <Layout title="Citizen Feedback Logs">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: '700' }}>Trouble Tickets Registry</h1>
          <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {user.role === 'CITIZEN' 
              ? "Track your submitted reports and raise new concerns." 
              : "Review complaints, assign drivers, and resolve spillages."
            }
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={fetchComplaints} className="btn-logout" style={{ width: 'auto', display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem' }}>
            <RefreshCw size={16} />
            <span>Sync</span>
          </button>
          {user.role === 'CITIZEN' && (
            <button onClick={() => setIsFileModalOpen(true)} className="btn-primary" style={{ width: 'auto', display: 'flex', gap: '0.5rem', padding: '0.5rem 1.25rem' }}>
              <PlusCircle size={18} />
              <span>File Complaint</span>
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', maxWidth: '400px' }}>
        <div className="search-bar" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', padding: '0.5rem 1rem', border: '1px solid var(--border-glass)', borderRadius: '8px', background: 'rgba(255,255,255,0.02)' }}>
          <Search size={18} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search complaints title, category..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ background: 'none', border: 'none', outline: 'none', color: '#fff', width: '100%' }}
          />
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', height: '40vh', alignItems: 'center', justifyContent: 'center' }}>
          <Loader text="Opening citizen concern repository..." />
        </div>
      ) : error ? (
        <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--status-danger)', margin: 0 }}>{error}</p>
          <button className="btn-primary" onClick={fetchComplaints} style={{ marginTop: '1rem', width: 'auto' }}>Retry</button>
        </div>
      ) : (
        <div className="glass-card">
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Topic Title</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Raised Time</th>
                  <th>Status</th>
                  {(user.role === 'ADMIN' || user.role === 'OPERATOR' || user.role === 'DRIVER') && (
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {displayedComplaints.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ height: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No reported complaints in this category.
                    </td>
                  </tr>
                ) : (
                  displayedComplaints.map((comp) => (
                    <tr key={comp.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                      <td style={{ fontWeight: '600' }}>{comp.title}</td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '300px' }}>
                          <span style={{ fontSize: '0.85rem' }}>{comp.description}</span>
                          {comp.resolutionDetails && (
                            <span style={{ fontSize: '0.8rem', color: 'var(--status-active)', marginTop: '0.25rem' }}>
                              ✅ Resolution: {comp.resolutionDetails}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <span className="status-pill info" style={{ fontSize: '0.7rem' }}>{comp.category}</span>
                      </td>
                      <td>
                        <span style={{ 
                          fontSize: '0.8rem', 
                          fontWeight: '700', 
                          color: comp.priority === 'HIGH' ? 'var(--status-danger)' : comp.priority === 'MEDIUM' ? 'var(--status-warning)' : 'var(--status-active)'
                        }}>
                          {comp.priority}
                        </span>
                      </td>
                      <td style={{ fontSize: '0.8rem' }}>{comp.createdAt ? new Date(comp.createdAt).toLocaleDateString() : 'Just Now'}</td>
                      <td>
                        <span className={`status-pill ${
                          comp.status === 'RESOLVED' ? 'success' : comp.status === 'IN_PROGRESS' ? 'info' : 'warning'
                        }`}>
                          {comp.status}
                        </span>
                      </td>
                      
                      {/* ROLE ACTIONS FOR ADMIN AND DRIVERS */}
                      {(user.role === 'ADMIN' || user.role === 'OPERATOR' || user.role === 'DRIVER') && (
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            {/* Admins assign drivers */}
                            {(user.role === 'ADMIN' || user.role === 'OPERATOR') && comp.status === 'OPEN' && (
                              <button 
                                onClick={() => { setSelectedComplaint(comp); setIsAssignModalOpen(true); }}
                                className="btn-primary" 
                                style={{ padding: '0.35rem 0.6rem', width: 'auto', display: 'flex', gap: '0.25rem', alignItems: 'center', fontSize: '0.8rem' }}
                                title="Assign Driver"
                              >
                                <UserPlus size={14} />
                                <span>Assign</span>
                              </button>
                            )}
                            
                            {/* Drivers (or admins) mark as resolved */}
                            {comp.status !== 'RESOLVED' && (user.role === 'DRIVER' || user.role === 'ADMIN' || user.role === 'OPERATOR') && (
                              <button 
                                onClick={() => { setSelectedComplaint(comp); setIsResolveModalOpen(true); }}
                                className="btn-primary" 
                                style={{ padding: '0.35rem 0.6rem', width: 'auto', background: 'linear-gradient(135deg, #10b981, #059669)', border: 'none', display: 'flex', gap: '0.25rem', alignItems: 'center', fontSize: '0.8rem' }}
                                title="Resolve"
                              >
                                <CheckSquare size={14} />
                                <span>Resolve</span>
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- FILE BRAND NEW COMPLAINT MODAL (CITIZEN) --- */}
      {isFileModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '2rem', border: '1px solid var(--border-glass)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.5rem' }}>File Spillage Help Ticket</h2>
              <button onClick={() => setIsFileModalOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleComplaintSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Ticket Title</label>
                <input 
                  type="text" 
                  value={complaintForm.title} 
                  onChange={(e) => setComplaintForm(prev => ({ ...prev, title: e.target.value }))}
                  required 
                  placeholder="e.g. Overflowing garbage bin" 
                  style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Details Description</label>
                <textarea 
                  value={complaintForm.description} 
                  onChange={(e) => setComplaintForm(prev => ({ ...prev, description: e.target.value }))}
                  required 
                  rows="3"
                  placeholder="Describe the spillage severity or odors..." 
                  style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff', resize: 'vertical' }} 
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Category</label>
                  <select 
                    value={complaintForm.category} 
                    onChange={(e) => setComplaintForm(prev => ({ ...prev, category: e.target.value }))}
                    style={{ width: '100%', padding: '0.6rem', background: 'rgba(5, 10, 20, 0.95)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }}
                  >
                    <option value="OVERFLOW">Waste Overflow</option>
                    <option value="ODOR">Strong Odor</option>
                    <option value="DAMAGE">Bin Damage</option>
                    <option value="SENSOR">Sensor Error</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Priority</label>
                  <select 
                    value={complaintForm.priority} 
                    onChange={(e) => setComplaintForm(prev => ({ ...prev, priority: e.target.value }))}
                    style={{ width: '100%', padding: '0.6rem', background: 'rgba(5, 10, 20, 0.95)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }}
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>File Feedback Ticket</button>
            </form>
          </div>
        </div>
      )}

      {/* --- ASSIGN DRIVER MODAL (ADMIN) --- */}
      {isAssignModalOpen && selectedComplaint && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '2rem', border: '1px solid var(--border-glass)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Assign Dispatch Driver</h2>
              <button onClick={() => { setIsAssignModalOpen(false); setSelectedComplaint(null); }} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleAssignDriver} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Select an active, available fleet driver to assign to: <strong style={{ color: '#fff' }}>{selectedComplaint.title}</strong>
              </p>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Available Drivers</label>
                {drivers.length === 0 ? (
                  <p style={{ color: 'var(--status-warning)', fontSize: '0.9rem', margin: 0 }}>No drivers currently marked: AVAILABLE</p>
                ) : (
                  <select 
                    value={selectedDriverId} 
                    onChange={(e) => setSelectedDriverId(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem', background: 'rgba(5, 10, 20, 0.95)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff' }}
                  >
                    {drivers.map(drv => (
                      <option key={drv.id} value={drv.id}>{drv.name} ({drv.vehicleType.replace('_', ' ')})</option>
                    ))}
                  </select>
                )}
              </div>

              <button 
                type="submit" 
                className="btn-primary" 
                disabled={drivers.length === 0}
                style={{ marginTop: '1rem' }}
              >
                Dispatch Assignment
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- RESOLVE COMPLAINT MODAL (DRIVERS) --- */}
      {isResolveModalOpen && selectedComplaint && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '2rem', border: '1px solid var(--border-glass)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Resolve Feedback Ticket</h2>
              <button onClick={() => { setIsResolveModalOpen(false); setSelectedComplaint(null); }} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleResolveComplaint} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Detail the action taken to clean or clear up the concern: <strong style={{ color: '#fff' }}>{selectedComplaint.title}</strong>
              </p>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Resolution Summary</label>
                <textarea 
                  value={resolutionDetails} 
                  onChange={(e) => setResolutionDetails(e.target.value)}
                  required 
                  rows="3"
                  placeholder="e.g. Dispatched dumper and empty-cleared the overflowing smart bin..." 
                  style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px', color: '#fff', resize: 'vertical' }} 
                />
              </div>

              <button 
                type="submit" 
                className="btn-primary" 
                style={{ marginTop: '1rem', background: 'linear-gradient(135deg, #10b981, #059669)' }}
              >
                Mark Ticket Resolved
              </button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  )
}

export default ComplaintsPage
