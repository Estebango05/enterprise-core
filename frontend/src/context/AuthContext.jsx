import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService.js';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = authService.getUser();
    if (storedUser) {
      // Asegurar que los permisos sean un array
      if (!Array.isArray(storedUser.permisos)) {
        storedUser.permisos = [];
      }
      setUser(storedUser);
    }
    setLoading(false);

    // Escuchar actualizaciones del usuario cuando se refresca el token
    const handleUserUpdate = (event) => {
      const updatedUser = event.detail;
      // Asegurar que los permisos sean un array
      if (!Array.isArray(updatedUser.permisos)) {
        updatedUser.permisos = [];
      }
      setUser(updatedUser);
    };

    window.addEventListener('userUpdated', handleUserUpdate);

    return () => {
      window.removeEventListener('userUpdated', handleUserUpdate);
    };
  }, []);

  const login = async (username, password) => {
    const response = await authService.login(username, password);
    const user = response.user;
    // Asegurar que los permisos sean un array
    if (!Array.isArray(user.permisos)) {
      user.permisos = [];
    }
    setUser(user);
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  const hasPermission = (permission) => {
    if (!user) return false;
    
    // Verificar si tiene el permiso MASTER (acceso total)
    const permisos = user.permisos || [];
    if (permisos.includes('MASTER')) return true;
    
    // Verificar si tiene el permiso específico
    return permisos.includes(permission);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        loading,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

