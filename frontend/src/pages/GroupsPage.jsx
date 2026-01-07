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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  OutlinedInput,
  Checkbox,
  ListItemText,
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext.jsx';
import { groupService } from '../services/groupService.js';
import { permissionService } from '../services/permissionService.js';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

export const GroupsPage = () => {
  const [groups, setGroups] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    permisos: [],
    estado: true,
    tiempoInactividadPermitido: 30,
  });
  const { hasPermission } = useAuth();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [groupsData, permissionsData] = await Promise.all([
        groupService.getAll(),
        permissionService.getAll(),
      ]);
      setGroups(groupsData);
      setPermissions(permissionsData.filter((p) => p.estado));
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (group) => {
    if (group) {
      setEditingGroup(group);
      setFormData({
        nombre: group.nombre,
        descripcion: group.descripcion,
        permisos: group.permisos || [],
        estado: group.estado,
        tiempoInactividadPermitido: group.tiempoInactividadPermitido || 30,
      });
    } else {
      setEditingGroup(null);
      setFormData({
        nombre: '',
        descripcion: '',
        permisos: [],
        estado: true,
        tiempoInactividadPermitido: 30,
      });
    }
    setOpenDialog(true);
    setError('');
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingGroup(null);
    setError('');
  };

  const handleSubmit = async () => {
    try {
      setError('');
      if (editingGroup) {
        await groupService.update(editingGroup._id, formData);
      } else {
        await groupService.create(formData);
      }
      await loadData();
      handleCloseDialog();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar el grupo');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este grupo?')) {
      try {
        await groupService.delete(id);
        await loadData();
      } catch (err) {
        setError(err.response?.data?.error || 'Error al eliminar el grupo');
      }
    }
  };

  const getPermissionName = (permissionId) => {
    const permission = permissions.find((p) => p._id === permissionId);
    return permission ? permission.nombre : permissionId;
  };

  return (
    <Container maxWidth="lg">
      <Box className="flex justify-between items-center mb-4">
        <Typography variant="h4" component="h1">
          Grupos
        </Typography>
        {hasPermission('groups.create') && (
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => handleOpenDialog()}
          >
            Nuevo Grupo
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
              <TableCell>Permisos</TableCell>
              <TableCell align="center">Tiempo Inactividad (min)</TableCell>
              <TableCell align="center">Estado</TableCell>
              <TableCell align="center">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  Cargando...
                </TableCell>
              </TableRow>
            ) : groups.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No hay grupos registrados
                </TableCell>
              </TableRow>
            ) : (
              groups.map((group) => (
                <TableRow key={group._id}>
                  <TableCell>{group.nombre}</TableCell>
                  <TableCell>{group.descripcion}</TableCell>
                  <TableCell>
                    {group.permisos && group.permisos.length > 0 ? (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {group.permisos.slice(0, 3).map((permId) => (
                          <Chip
                            key={permId}
                            label={getPermissionName(permId)}
                            size="small"
                          />
                        ))}
                        {group.permisos.length > 3 && (
                          <Chip
                            label={`+${group.permisos.length - 3} más`}
                            size="small"
                            variant="outlined"
                          />
                        )}
                      </Box>
                    ) : (
                      '-'
                    )}
                  </TableCell>
                  <TableCell align="center">
                    {group.tiempoInactividadPermitido || 30}
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={group.estado ? 'Activo' : 'Inactivo'}
                      color={group.estado ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    {hasPermission('groups.update') && (
                      <IconButton
                        color="primary"
                        onClick={() => handleOpenDialog(group)}
                      >
                        <Edit />
                      </IconButton>
                    )}
                    {hasPermission('groups.delete') && group.nombre !== 'MASTER' && (
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(group._id)}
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
          {editingGroup ? 'Editar Grupo' : 'Nuevo Grupo'}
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
            disabled={editingGroup?.nombre === 'MASTER'}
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
          <FormControl fullWidth margin="normal">
            <InputLabel>Permisos</InputLabel>
            <Select
              multiple
              value={formData.permisos}
              onChange={(e) => setFormData({ ...formData, permisos: e.target.value })}
              input={<OutlinedInput label="Permisos" />}
              renderValue={(selected) =>
                selected.map((id) => getPermissionName(id)).join(', ')
              }
              MenuProps={MenuProps}
            >
              {permissions.map((permission) => (
                <MenuItem key={permission._id} value={permission._id}>
                  <Checkbox checked={formData.permisos.indexOf(permission._id) > -1} />
                  <ListItemText primary={permission.nombre} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="Tiempo de Inactividad Permitido (minutos)"
            type="number"
            value={formData.tiempoInactividadPermitido}
            onChange={(e) =>
              setFormData({
                ...formData,
                tiempoInactividadPermitido: parseInt(e.target.value) || 30,
              })
            }
            margin="normal"
            inputProps={{ min: 1 }}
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
            {editingGroup ? 'Actualizar' : 'Crear'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

