import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'

// Import all pages
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import DashboardPage from '../pages/DashboardPage'
import BinsPage from '../pages/BinsPage'
import DriversPage from '../pages/DriversPage'
import TrucksPage from '../pages/TrucksPage'
import ComplaintsPage from '../pages/ComplaintsPage'

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public auth paths */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected resource panels */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/bins" 
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OPERATOR']}>
            <BinsPage />
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/drivers" 
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OPERATOR']}>
            <DriversPage />
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/trucks" 
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OPERATOR']}>
            <TrucksPage />
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/complaints" 
        element={
          <ProtectedRoute>
            <ComplaintsPage />
          </ProtectedRoute>
        } 
      />

      {/* Fallback pattern matching */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default AppRoutes
