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
  Tabs,
  Tab,
} from '@mui/material';
import { Add, Edit, Delete, Block } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext.jsx';
import { userService } from '../services/userService.js';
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

export const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [groups, setGroups] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [error, setError] = useState('');
  const [tabValue, setTabValue] = useState(0);
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    documento: '',
    correoElectronico: '',
    nombreUsuario: '',
    password: '',
    grupos: [],
    permisos: [],
    estado: true,
  });
  const { hasPermission } = useAuth();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [usersData, groupsData, permissionsData] = await Promise.all([
        userService.getAll(),
        groupService.getAll(),
        permissionService.getAll(),
      ]);
      setUsers(usersData);
      setGroups(groupsData.filter((g) => g.estado));
      setPermissions(permissionsData.filter((p) => p.estado));
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (user) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        nombre: user.nombre,
        apellido: user.apellido,
        documento: user.documento,
        correoElectronico: user.correoElectronico,
        nombreUsuario: user.nombreUsuario,
        password: '',
        grupos: user.grupos || [],
        permisos: user.permisos || [],
        estado: user.estado,
      });
      setTabValue(0);
    } else {
      setEditingUser(null);
      setFormData({
        nombre: '',
        apellido: '',
        documento: '',
        correoElectronico: '',
        nombreUsuario: '',
        password: '',
        grupos: [],
        permisos: [],
        estado: true,
      });
      setTabValue(0);
    }
    setOpenDialog(true);
    setError('');
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingUser(null);
    setError('');
  };

  const handleSubmit = async () => {
    try {
      setError('');
      if (editingUser) {
        const { password, ...userData } = formData;
        await userService.update(
          editingUser._id,
          userData,
          password || undefined
        );
      } else {
        const { password, ...userData } = formData;
        await userService.create(userData, password);
      }
      await loadData();
      handleCloseDialog();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar el usuario');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      try {
        await userService.delete(id);
        await loadData();
      } catch (err) {
        setError(err.response?.data?.error || 'Error al eliminar el usuario');
      }
    }
  };

  const handleInactivate = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas inactivar este usuario?')) {
      try {
        await userService.inactivate(id);
        await loadData();
      } catch (err) {
        setError(err.response?.data?.error || 'Error al inactivar el usuario');
      }
    }
  };

  const getGroupName = (groupId) => {
    const group = groups.find((g) => g._id === groupId);
    return group ? group.nombre : groupId;
  };

  const getPermissionName = (permissionId) => {
    const permission = permissions.find((p) => p._id === permissionId);
    return permission ? permission.nombre : permissionId;
  };

  return (
    <Container maxWidth="lg">
      <Box className="flex justify-between items-center mb-4">
        <Typography variant="h4" component="h1">
          Usuarios
        </Typography>
        {hasPermission('users.create') && (
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => handleOpenDialog()}
          >
            Nuevo Usuario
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
              <TableCell>Nombre Completo</TableCell>
              <TableCell>Usuario</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Documento</TableCell>
              <TableCell>Grupos</TableCell>
              <TableCell align="center">Estado</TableCell>
              <TableCell align="center">Online</TableCell>
              <TableCell align="center">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  Cargando...
                </TableCell>
              </TableRow>
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No hay usuarios registrados
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user._id}>
                  <TableCell>
                    {user.nombre} {user.apellido}
                  </TableCell>
                  <TableCell>{user.nombreUsuario}</TableCell>
                  <TableCell>{user.correoElectronico}</TableCell>
                  <TableCell>{user.documento}</TableCell>
                  <TableCell>
                    {user.grupos && user.grupos.length > 0 ? (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {user.grupos.slice(0, 2).map((groupId) => (
                          <Chip
                            key={groupId}
                            label={getGroupName(groupId)}
                            size="small"
                          />
                        ))}
                        {user.grupos.length > 2 && (
                          <Chip
                            label={`+${user.grupos.length - 2}`}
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
                    <Chip
                      label={user.estado ? 'Activo' : 'Inactivo'}
                      color={user.estado ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={user.isOnline ? 'Sí' : 'No'}
                      color={user.isOnline ? 'success' : 'default'}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell align="center">
                    {hasPermission('users.update') && (
                      <IconButton
                        color="primary"
                        onClick={() => handleOpenDialog(user)}
                      >
                        <Edit />
                      </IconButton>
                    )}
                    {hasPermission('users.inactivate') && user.estado && (
                      <IconButton
                        color="warning"
                        onClick={() => handleInactivate(user._id)}
                      >
                        <Block />
                      </IconButton>
                    )}
                    {hasPermission('users.delete') && (
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(user._id)}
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
          {editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}
        </DialogTitle>
        <DialogContent>
          {error && (
            <Alert severity="error" className="mb-4">
              {error}
            </Alert>
          )}

          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} className="mb-4">
            <Tab label="Información Básica" />
            <Tab label="Grupos y Permisos" />
          </Tabs>

          {tabValue === 0 && (
            <Box>
              <TextField
                fullWidth
                label="Nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Apellido"
                value={formData.apellido}
                onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Documento"
                value={formData.documento}
                onChange={(e) => setFormData({ ...formData, documento: e.target.value })}
                margin="normal"
                required
                disabled={!!editingUser}
              />
              <TextField
                fullWidth
                label="Correo Electrónico"
                type="email"
                value={formData.correoElectronico}
                onChange={(e) => setFormData({ ...formData, correoElectronico: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Nombre de Usuario"
                value={formData.nombreUsuario}
                onChange={(e) => setFormData({ ...formData, nombreUsuario: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label={editingUser ? 'Nueva Contraseña (opcional)' : 'Contraseña'}
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                margin="normal"
                required={!editingUser}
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
            </Box>
          )}

          {tabValue === 1 && (
            <Box>
              <FormControl fullWidth margin="normal">
                <InputLabel>Grupos</InputLabel>
                <Select
                  multiple
                  value={formData.grupos}
                  onChange={(e) => setFormData({ ...formData, grupos: e.target.value })}
                  input={<OutlinedInput label="Grupos" />}
                  renderValue={(selected) =>
                    selected.map((id) => getGroupName(id)).join(', ')
                  }
                  MenuProps={MenuProps}
                >
                  {groups.map((group) => (
                    <MenuItem key={group._id} value={group._id}>
                      <Checkbox checked={formData.grupos.indexOf(group._id) > -1} />
                      <ListItemText primary={group.nombre} />
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth margin="normal">
                <InputLabel>Permisos Directos</InputLabel>
                <Select
                  multiple
                  value={formData.permisos}
                  onChange={(e) => setFormData({ ...formData, permisos: e.target.value })}
                  input={<OutlinedInput label="Permisos Directos" />}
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
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            {editingUser ? 'Actualizar' : 'Crear'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

