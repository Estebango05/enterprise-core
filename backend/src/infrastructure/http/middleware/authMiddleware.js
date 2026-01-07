export const authMiddleware = (jwtService) => {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Token no proporcionado' });
      }

      const token = authHeader.substring(7);
      const payload = jwtService.verifyAccessToken(token);

      req.user = {
        userId: payload.userId,
        username: payload.username,
        permissions: payload.permissions,
      };

      next();
    } catch (error) {
      return res.status(401).json({ error: 'Token inválido o expirado' });
    }
  };
};

export const requirePermission = (permission) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'No autenticado' });
    }

    if (req.user.permissions.includes('MASTER')) {
      return next();
    }

    if (!req.user.permissions.includes(permission)) {
      return res.status(403).json({ error: 'Permiso insuficiente' });
    }

    next();
  };
};

