import { useEffect, useState } from 'react';
import { Box, Paper, Typography, Grid, Card, CardContent } from '@mui/material';
import { useAuth } from '../context/AuthContext.jsx';
import { userService } from '../services/userService.js';
import { groupService } from '../services/groupService.js';
import { permissionService } from '../services/permissionService.js';

export const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    users: 0,
    groups: 0,
    permissions: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [users, groups, permissions] = await Promise.all([
          userService.getAll(),
          groupService.getAll(),
          permissionService.getAll(),
        ]);
        setStats({
          users: users.length,
          groups: groups.length,
          permissions: permissions.length,
        });
      } catch (error) {
        console.error('Error loading stats:', error);
      }
    };
    loadStats();
  }, []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Bienvenido, {user?.nombre} {user?.apellido}
      </Typography>

      <Grid container spacing={3} className="mt-4">
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Usuarios
              </Typography>
              <Typography variant="h3">{stats.users}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Grupos
              </Typography>
              <Typography variant="h3">{stats.groups}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Permisos
              </Typography>
              <Typography variant="h3">{stats.permissions}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Paper className="mt-4 p-4">
        <Typography variant="h6" gutterBottom>
          Información del Usuario
        </Typography>
        <Typography><strong>Nombre:</strong> {user?.nombre} {user?.apellido}</Typography>
        <Typography><strong>Usuario:</strong> {user?.nombreUsuario}</Typography>
        <Typography><strong>Email:</strong> {user?.correoElectronico}</Typography>
        <Typography><strong>Estado:</strong> {user?.estado ? 'Activo' : 'Inactivo'}</Typography>
        <Typography><strong>En línea:</strong> {user?.isOnline ? 'Sí' : 'No'}</Typography>
      </Paper>
    </Box>
  );
};

