import { Routes, Route, useNavigate } from 'react-router-dom'

import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import AddContact from './pages/AddContact'
import EditContact from './pages/EditContact'
import NotFound from './pages/NotFound'

import ProtectedRoute from './components/ProtectedRoute'
import { useEffect } from 'react'

function App() {
  return (
    <Routes>
      {/* Public Routes */}

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      {/* Protected Routes */}

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-contact"
        element={
          <ProtectedRoute>
            <AddContact />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-contact/:id"
        element={
          <ProtectedRoute>
            <EditContact />
          </ProtectedRoute>
        }
      />

      {/* 404 */}

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
