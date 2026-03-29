import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import useAuthStore from '../context/authStore'
import LoadingSpinner from './LoadingSpinner'

const ProtectedRoute = ({ isAdmin = false }) => {
  const { user, loading } = useAuthStore()

  if (loading) return <LoadingSpinner />

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (isAdmin && user.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
