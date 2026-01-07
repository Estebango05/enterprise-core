import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Link as MuiLink,
} from '@mui/material';
import { authService } from '../services/authService.js';

export const ResetPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      await authService.resetPassword(email);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al enviar el correo de recuperación');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" className="mt-20">
      <Paper elevation={3} className="p-8">
        <Typography variant="h4" component="h1" gutterBottom className="text-center mb-6">
          Recuperar Contraseña
        </Typography>

        {error && (
          <Alert severity="error" className="mb-4">
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" className="mb-4">
            Se ha enviado un enlace de recuperación a tu correo electrónico
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            margin="normal"
            autoComplete="email"
            helperText="Ingresa tu email para recibir las instrucciones de recuperación"
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            disabled={loading}
            className="mt-4"
          >
            {loading ? 'Enviando...' : 'Enviar Enlace de Recuperación'}
          </Button>
          <Box className="mt-4 text-center">
            <MuiLink component={Link} to="/login">
              Volver al inicio de sesión
            </MuiLink>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

