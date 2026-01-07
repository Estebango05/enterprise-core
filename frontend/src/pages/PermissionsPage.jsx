import { useEffect, useState } from 'react';
import {
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Typography,
  Box,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Switch,
  FormControlLabel,
  Alert,
  Chip,
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext.jsx';
import { permissionService } from '../services/permissionService.js';

export const PermissionsPage = () => {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingPermission, setEditingPermission] = useState(null);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    estado: true,
  });
  const { hasPermission } = useAuth();

  useEffect(() => {
    loadPermissions();
  }, []);

  const loadPermissions = async () => {
    try {
      setLoading(true);
      const data = await permissionService.getAll();
      setPermissions(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar permisos');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (permission) => {
    if (permission) {
      setEditingPermission(permission);
      setFormData({
        nombre: permission.nombre,
        descripcion: permission.descripcion,
        estado: permission.estado,
      });
    } else {
      setEditingPermission(null);
      setFormData({
        nombre: '',
        descripcion: '',
        estado: true,
      });
    }
    setOpenDialog(true);
    setError('');
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingPermission(null);
    setError('');
  };

  const handleSubmit = async () => {
    try {
      setError('');
      if (editingPermission) {
        await permissionService.update(editingPermission._id, formData);
      } else {
        await permissionService.create(formData);
      }
      await loadPermissions();
      handleCloseDialog();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar el permiso');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este permiso?')) {
      try {
        await permissionService.delete(id);
        await loadPermissions();
      } catch (err) {
        setError(err.response?.data?.error || 'Error al eliminar el permiso');
      }
    }
  };

  return (
    <Container maxWidth="lg">
      <Box className="flex justify-between items-center mb-4">
        <Typography variant="h4" component="h1">
          Permisos
        </Typography>
        {hasPermission('permissions.create') && (
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => handleOpenDialog()}
          >
            Nuevo Permiso
          </Button>
        )}
      </Box>

      {error && (
        <Alert severity="error" className="mb-4" onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell>Descripción</TableCell>
              <TableCell align="center">Estado</TableCell>
              <TableCell align="center">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  Cargando...
                </TableCell>
              </TableRow>
            ) : permissions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No hay permisos registrados
                </TableCell>
              </TableRow>
            ) : (
              permissions.map((permission) => (
                <TableRow key={permission._id}>
                  <TableCell>{permission.nombre}</TableCell>
                  <TableCell>{permission.descripcion}</TableCell>
                  <TableCell align="center">
                    <Chip
                      label={permission.estado ? 'Activo' : 'Inactivo'}
                      color={permission.estado ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    {hasPermission('permissions.update') && (
                      <IconButton
                        color="primary"
                        onClick={() => handleOpenDialog(permission)}
                      >
                        <Edit />
                      </IconButton>
                    )}
                    {hasPermission('permissions.delete') && (
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(permission._id)}
                      >
                        <Delete />
                      </IconButton>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingPermission ? 'Editar Permiso' : 'Nuevo Permiso'}
        </DialogTitle>
        <DialogContent>
          {error && (
            <Alert severity="error" className="mb-4">
              {error}
            </Alert>
          )}
          <TextField
            fullWidth
            label="Nombre"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            margin="normal"
            required
            disabled={editingPermission?.nombre === 'MASTER'}
          />
          <TextField
            fullWidth
            label="Descripción"
            value={formData.descripcion}
            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
            margin="normal"
            multiline
            rows={4}
            required
          />
          <FormControlLabel
            control={
              <Switch
                checked={formData.estado}
                onChange={(e) => setFormData({ ...formData, estado: e.target.checked })}
              />
            }
            label="Estado Activo"
            className="mt-4"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            {editingPermission ? 'Actualizar' : 'Crear'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

