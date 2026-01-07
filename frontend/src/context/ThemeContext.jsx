import React, { createContext, useContext, useState, useEffect } from 'react';
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';

const ThemeContext = createContext(undefined);

// Colores personalizados según especificación
const colors = {
  // Colores principales
  primary: '#2563EB', // Azul acento
  deepBlue: '#0F172A', // Azul profundo
  
  // Fondos Light Mode
  lightBackground: '#F1F5F9', // Gris claro premium
  white: '#FFFFFF',
  
  // Texto Light Mode
  textPrimary: '#334155', // Gris oscuro
  textSecondary: '#64748B', // Gris medio
  textTertiary: '#94A3B8', // Gris suave
  
  // Bordes
  border: '#E5E7EB', // Gris claro
  borderMedium: '#CBD5E1', // Gris intermedio
  
  // Estados
  success: '#16A34A', // Verde éxito
  warning: '#D97706', // Ámbar advertencia
  error: '#DC2626', // Rojo error
  
  // Dark Mode
  darkBackground: '#020617', // Fondo principal
  darkSurface: '#0F172A', // Superficies / cards
  darkBorder: '#1E293B', // Bordes
  darkTextPrimary: '#E5E7EB', // Texto principal
  darkTextSecondary: '#94A3B8', // Texto secundario
};

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const [sidebarOpen, setSidebarOpen] = useState(() => {
    const saved = localStorage.getItem('sidebarOpen');
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('sidebarOpen', JSON.stringify(sidebarOpen));
  }, [sidebarOpen]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: colors.primary,
        dark: '#1E40AF',
        light: '#3B82F6',
      },
      background: {
        default: darkMode ? colors.darkBackground : colors.lightBackground,
        paper: darkMode ? colors.darkSurface : colors.white,
      },
      text: {
        primary: darkMode ? colors.darkTextPrimary : colors.textPrimary,
        secondary: darkMode ? colors.darkTextSecondary : colors.textSecondary,
        disabled: colors.textTertiary,
      },
      success: {
        main: colors.success,
      },
      warning: {
        main: colors.warning,
      },
      error: {
        main: colors.error,
      },
      divider: darkMode ? colors.darkBorder : colors.border,
    },
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: darkMode ? colors.darkSurface : colors.deepBlue,
            color: darkMode ? colors.darkTextPrimary : colors.white,
            boxShadow: darkMode 
              ? '0px 2px 4px rgba(0, 0, 0, 0.3)' 
              : '0px 2px 4px rgba(15, 23, 42, 0.1)',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: darkMode ? colors.darkSurface : colors.deepBlue,
            color: darkMode ? colors.darkTextPrimary : colors.white,
            borderRight: `1px solid ${darkMode ? colors.darkBorder : 'transparent'}`,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: darkMode ? colors.darkSurface : colors.white,
            border: `1px solid ${darkMode ? colors.darkBorder : colors.border}`,
            boxShadow: darkMode 
              ? '0px 2px 8px rgba(0, 0, 0, 0.2)' 
              : '0px 2px 8px rgba(15, 23, 42, 0.05)',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: darkMode ? colors.darkSurface : colors.white,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          contained: {
            backgroundColor: colors.primary,
            '&:hover': {
              backgroundColor: '#1E40AF',
            },
          },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            '&:hover': {
              backgroundColor: darkMode 
                ? 'rgba(255, 255, 255, 0.05)' 
                : 'rgba(15, 23, 42, 0.02)',
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 500,
          },
        },
      },
    },
    typography: {
      fontFamily: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
      ].join(','),
      h4: {
        fontWeight: 600,
        color: darkMode ? colors.darkTextPrimary : colors.textPrimary,
      },
      h6: {
        fontWeight: 600,
      },
    },
  });

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        sidebarOpen,
        toggleSidebar,
      }}
    >
      <MuiThemeProvider theme={theme}>
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

