import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { Layout } from './components/Layout'
import { DashboardLayout } from './components/DashboardLayout'
import { Login } from './pages/Login'
import { CustomerDashboard } from './pages/customer/CustomerDashboard'
import { CustomerRequests } from './pages/customer/CustomerRequests'
import { CustomerStatus } from './pages/customer/CustomerStatus'
import { CustomerProfile } from './pages/customer/CustomerProfile'
import { RequestNew } from './pages/customer/RequestNew'
import { RequestDetail } from './pages/customer/RequestDetail'
import { TechnicianDashboard } from './pages/technician/TechnicianDashboard'
import { AdminDashboard } from './pages/admin/AdminDashboard'
import { SettingsPage } from './pages/common/SettingsPage'

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route path="customer" element={<Outlet />}>
                <Route index element={<CustomerDashboard />} />
                <Route path="requests" element={<CustomerRequests />} />
                <Route path="status" element={<CustomerStatus />} />
                <Route path="profile" element={<CustomerProfile />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
              <Route path="technician" element={<Outlet />}>
                <Route index element={<TechnicianDashboard />} />
                <Route path="new" element={<TechnicianDashboard />} />
                <Route path="accepted" element={<TechnicianDashboard />} />
                <Route path="history" element={<TechnicianDashboard />} />
                <Route path="profile" element={<TechnicianDashboard />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
              <Route path="admin" element={<Outlet />}>
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<AdminDashboard />} />
                <Route path="technicians" element={<AdminDashboard />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
            </Route>

            <Route path="/request" element={<DashboardLayout />}>
              <Route path="new" element={<RequestNew />} />
              <Route path=":id" element={<RequestDetail />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
