import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CssBaseline } from '@mui/material';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import { LoginPage } from './pages/LoginPage.jsx';
import { ResetPasswordPage } from './pages/ResetPasswordPage.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { PermissionsPage } from './pages/PermissionsPage.jsx';
import { GroupsPage } from './pages/GroupsPage.jsx';
import { UsersPage } from './pages/UsersPage.jsx';
import Layout from './components/Layout.jsx';

function App() {
  return (
    <ThemeProvider>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="permissions" element={<ProtectedRoute requiredPermission="permissions.read"><PermissionsPage /></ProtectedRoute>} />
              <Route path="groups" element={<ProtectedRoute requiredPermission="groups.read"><GroupsPage /></ProtectedRoute>} />
              <Route path="users" element={<ProtectedRoute requiredPermission="users.read"><UsersPage /></ProtectedRoute>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
