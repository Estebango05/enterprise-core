import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  IconButton,
  Avatar,
  Tooltip,
} from '@mui/material';
import {
  Dashboard,
  People,
  Group,
  Security,
  Logout,
  Menu as MenuIcon,
  LightMode,
  DarkMode,
  ChevronLeft,
  ChevronRight,
  HelpOutline,
} from '@mui/icons-material';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const drawerWidth = 240;

const menuGroups = [
  {
    id: 'autenticacion',
    title: 'Autenticación',
    subtitle: 'Gestión de usuarios y permisos',
    items: [
      { text: 'Dashboard', icon: Dashboard, path: '/dashboard' },
      { text: 'Usuarios', icon: People, path: '/users', permission: 'users.read' },
      { text: 'Grupos', icon: Group, path: '/groups', permission: 'groups.read' },
      { text: 'Permisos', icon: Security, path: '/permissions', permission: 'permissions.read' },
    ],
  },
];

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, hasPermission } = useAuth();
  const { darkMode, toggleDarkMode, sidebarOpen, toggleSidebar } = useTheme();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const filterMenuItems = (items) => {
    return items.filter((item) => {
      if (!item.permission) return true;
      return hasPermission(item.permission);
    });
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          transition: (theme) =>
            theme.transitions.create(['width', 'margin'], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
          ...(sidebarOpen && {
            marginLeft: drawerWidth,
            width: `calc(100% - ${drawerWidth}px)`,
            transition: (theme) =>
              theme.transitions.create(['width', 'margin'], {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
          }),
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="toggle drawer"
            onClick={toggleSidebar}
            edge="start"
            sx={{ mr: 2 }}
          >
            {sidebarOpen ? <ChevronLeft /> : <MenuIcon />}
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Tooltip title={darkMode ? 'Modo Claro' : 'Modo Oscuro'}>
              <IconButton color="inherit" onClick={toggleDarkMode}>
                {darkMode ? <LightMode /> : <DarkMode />}
              </IconButton>
            </Tooltip>
            <Tooltip title={`${user?.nombre} ${user?.apellido}`}>
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: 'primary.light',
                  fontWeight: 600,
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  cursor: 'pointer',
                }}
              >
                {user?.nombreUsuario?.[0]?.toUpperCase()}
              </Avatar>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="persistent"
        open={sidebarOpen}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            transition: (theme) =>
              theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        <Toolbar />
        {/* Nombre del sistema en el sidebar */}
        <Box
          sx={{
            px: 3,
            py: 3,
            borderBottom: 1,
            borderColor: 'rgba(255, 255, 255, 0.08)',
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              fontSize: '1.25rem',
              color: 'inherit',
              letterSpacing: '-0.5px',
            }}
          >
            Sistema de Autenticación
          </Typography>
        </Box>

        {/* Menú de navegación */}
        <Box sx={{ overflow: 'auto', flex: 1, px: 2, py: 2 }}>
          {menuGroups.map((group) => {
            const filteredItems = filterMenuItems(group.items);
            if (filteredItems.length === 0) return null;

            return (
              <Box key={group.id} sx={{ mb: 4 }}>
                {/* Título del grupo en azul */}
                <Typography
                  variant="h6"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 700,
                    fontSize: '0.8125rem',
                    mb: 0.5,
                    letterSpacing: '0.15px',
                    textTransform: 'uppercase',
                  }}
                >
                  {group.title}
                </Typography>
                
                {/* Subtítulo del grupo */}
                {group.subtitle && (
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.6875rem',
                      display: 'block',
                      mb: 2,
                      opacity: 0.8,
                    }}
                  >
                    {group.subtitle}
                  </Typography>
                )}

                {/* Items del menú */}
                <List component="nav" disablePadding>
                  {filteredItems.map((item) => {
                    const Icon = item.icon;
                    const isSelected = location.pathname === item.path;
                    return (
                      <ListItem key={item.path} disablePadding>
                        <ListItemButton
                          selected={isSelected}
                          onClick={() => navigate(item.path)}
                          sx={{
                            borderRadius: 1,
                            py: 0.875,
                            px: 1.5,
                            mb: 0.25,
                            minHeight: 40,
                            '&.Mui-selected': {
                              backgroundColor: 'primary.main',
                              color: 'white',
                              '&:hover': {
                                backgroundColor: 'primary.dark',
                              },
                              '& .MuiListItemIcon-root': {
                                color: 'white',
                              },
                              '& .MuiListItemText-primary': {
                                fontWeight: 600,
                              },
                            },
                            '&:hover': {
                              backgroundColor: 'rgba(255, 255, 255, 0.06)',
                            },
                          }}
                        > 
                          <ListItemText
                            primary={item.text}
                            primaryTypographyProps={{
                              fontSize: '0.875rem',
                              color: isSelected ? 'white' : 'text.secondary',
                              fontWeight: isSelected ? 600 : 400,
                            }}
                          />
                        </ListItemButton>
                      </ListItem>
                    );
                  })}
                </List>
              </Box>
            );
          })}
        </Box>

        {/* Información del usuario y cerrar sesión en la parte inferior */}
        <Box
          sx={{
            borderTop: 1,
            borderColor: 'rgba(255, 255, 255, 0.08)',
            p: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: 'primary.light',
                fontWeight: 600,
              }}
            >
              {user?.nombreUsuario?.[0]?.toUpperCase()}
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  color: 'text.primary',
                  fontSize: '0.875rem',
                }}
              >
                {user?.nombre} {user?.apellido}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontSize: '0.75rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: 'block',
                  color: 'text.secondary',
                  opacity: 0.8,
                }}
              >
                {user?.correoElectronico}
              </Typography>
            </Box>
          </Box>
          <ListItem disablePadding>
            <ListItemButton
              onClick={handleLogout}
              sx={{
                borderRadius: 1,
                py: 0.875,
                px: 1.5,
                color: 'error.main',
                minHeight: 40,
                '&:hover': {
                  backgroundColor: 'error.main',
                  color: 'white',
                  '& .MuiListItemIcon-root': {
                    color: 'white',
                  },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: 'inherit',
                  minWidth: 40,
                }}
              >
                <Logout fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary="Cerrar Sesión"
                primaryTypographyProps={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                }}
              />
            </ListItemButton>
          </ListItem>
        </Box>
      </Drawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: 'background.default',
          p: 3,
          minHeight: '100vh',
          transition: (theme) =>
            theme.transitions.create('margin', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
          marginLeft: sidebarOpen ? 0 : `-${drawerWidth}px`,
          ...(sidebarOpen && {
            transition: (theme) =>
              theme.transitions.create('margin', {
                easing: theme.transitions.easing.easeOut,
                duration: theme.transitions.duration.enteringScreen,
              }),
            marginLeft: 0,
          }),
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}

